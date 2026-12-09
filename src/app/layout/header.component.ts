import { Component, HostListener, OnDestroy, OnInit, ViewChild, inject } from '@angular/core';
import { BackendStatusService } from '../core/backend-status/backend-status.service';
import { CommonModule } from '@angular/common';
import { NavigationStart, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { ItDropdownModule, ItHeaderComponent, ItIconComponent, ItMegamenuComponent, ItNavBarModule } from 'design-angular-kit';
import { OidcSecurityService } from 'angular-auth-oidc-client';
import { Subscription, combineLatest, distinctUntilChanged, map, of, switchMap } from 'rxjs';
import { NgxCnrUictSsoAppsMenuComponent } from 'ngx-cnr-uict-sso';
import { AuthService } from '../auth/auth.service';
import { User } from '../auth/model/user.model';
import { ApiMessage, ApiMessageService, MessageType } from '../core/api-message.service';
import { MenuService } from '../core/header/menu.service';
import { NavbarMenu } from '../core/header/model/navbar-menu.model';
import { Menu } from '../core/header/model/menu.model';
import { MenuItem } from '../core/header/model/menuitem.model';
import { MenuNodeModel } from '../core/header/model/menu-node.model';
import { UtenteService } from '../+configurazione/utente/utente.service';
import { environment } from '../../environments/environment';
import { NotifyService } from './notify.service';
import { ToastsComponent } from './toasts.component';
import { UserPanelComponent } from './user-panel.component';

/** Gruppo di voci del megamenu: titolo (sottomenu) facoltativo e voci attive. */
export interface MenuGroup {
  title?: string;
  icon?: string;
  items: MenuItem[];
}

/**
 * Intestazione Bootstrap Italia sul modello di Selezioni online: header slim CNR con aiuto e menu utente,
 * brand di ACE e barra di navigazione. Le voci arrivano da MenuService (controllo /v1/pcheck): i menu con
 * sottomenu o con molte voci diventano megamenu, gli altri dropdown.
 */
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, TranslatePipe, ItHeaderComponent, ItNavBarModule,
    ItDropdownModule, ItIconComponent, ItMegamenuComponent, NgxCnrUictSsoAppsMenuComponent, ToastsComponent, UserPanelComponent],
  templateUrl: './header.component.html',
  styles: `
    .brand-logo { height: 48px; width: 48px; margin-right: .75rem; flex-shrink: 0; transition: height .2s, width .2s; }
    /* it-header aggiunge it-small-header solo quando la barra diventa fissa scorrendo */
    :host ::ng-deep .it-header-sticky.is-sticky .brand-logo { height: 36px; width: 36px; }
    /* menu "app CNR": pulsante nella barra slim rossa, elenco delle applicazioni sotto il pulsante */
    .apps-menu { display: flex; align-items: center; align-self: center; }
    :host ::ng-deep .apps-menu button.appsMenuButton { color: rgba(255, 255, 255, .85); }
    :host ::ng-deep .apps-menu button.appsMenuButton:hover,
    :host ::ng-deep .apps-menu button.appsMenuButton:focus-visible { background-color: rgba(255, 255, 255, .2); color: #fff; }
    :host ::ng-deep .apps-menu .ngx-cnr-uict-sso-apps-menu-container iframe {
      top: .5rem; box-shadow: 0 6px 24px rgba(0, 0, 0, .25);
    }
    @media (max-width: 575.98px) {
      /* su smartphone l'elenco (320px) uscirebbe dallo schermo: si ancora ai bordi della finestra */
      :host ::ng-deep .apps-menu .ngx-cnr-uict-sso-apps-menu-container iframe {
        position: fixed !important; top: 3.25rem !important; left: .5rem !important; right: .5rem !important;
        width: auto !important; max-height: calc(100vh - 4rem);
      }
    }
    @media (max-width: 991.98px) {
      .brand-logo { height: 40px; width: 40px; margin-right: .5rem; }
    }
  `,})
export class HeaderComponent implements OnInit, OnDestroy {

  /** Oltre questo numero di voci un menu senza sottomenu diventa megamenu. */
  static readonly MEGAMENU_THRESHOLD = 5;

  @ViewChild(ItHeaderComponent) private readonly header?: ItHeaderComponent;

  private readonly authService = inject(AuthService);
  private readonly oidcSecurityService = inject(OidcSecurityService);
  private readonly utenteService = inject(UtenteService);
  private readonly menuService = inject(MenuService);
  private readonly apiMessageService = inject(ApiMessageService);
  private readonly notify = inject(NotifyService);
  private readonly router = inject(Router);

  public readonly oidcEnable = environment.oidc.enable === 'true';
  public readonly helpUrl = 'https://consiglionazionaledellericerche.github.io/ace-docs/';

  /** Su smartphone la barra superiore mostra "CNR" invece del nome completo. */
  public compactSlim = typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(max-width: 991.98px)').matches : false;

  public user: User = null;
  public authenticated = false;
  /** L'utente è censito in ACE (può aprire segnalazioni all'HelpDesk). */
  public aceUser = false;
  public navbarMenu: NavbarMenu = null;
  public loading = false;
  public panelOpen = false;
  public openMega: string = null;

  private readonly subscriptions = new Subscription();

  ngOnInit(): void {
    this.subscriptions.add(this.authService.userActivated.subscribe((user: User) => {
      this.user = user;
      this.authenticated = !!user;
      if (user) {
        this.menuService.evaluateNavbar();
      }
    }));
    if (this.oidcEnable) {
      // Stato dell'autenticazione: si ascolta isAuthenticated$, che si aggiorna dopo qualunque checkAuth.
      // Utente: quando si è autenticati e ogni volta che arrivano i dati utente (dopo il login o il rinnovo),
      // una sola volta per nome utente.
      this.subscriptions.add(combineLatest([this.oidcSecurityService.isAuthenticated$, this.oidcSecurityService.userData$])
        .pipe(
          map(([auth]) => auth.isAuthenticated),
          switchMap(isAuthenticated => isAuthenticated ? this.authService.getUser() : of(null as User)),
          distinctUntilChanged((a, b) => (a?.username || '') === (b?.username || '')))
        .subscribe((user: User) => {
          const valid = !!user && !!user.username?.trim();
          this.authenticated = valid;
          if (valid) {
            this.authService.userActivated.next(user);
            this.utenteService.isUtenteAce(user.username).subscribe(aceUser => this.aceUser = aceUser);
          }
        }));
      // Al ritorno dal login (?code=...) lo scambio del codice lo fa già AutoLoginAllRoutesGuard: un secondo
      // checkAuth in parallelo riusa lo stesso codice, Keycloak risponde 400 e la libreria naviga verso
      // '/unauthorized' (NG04002). Negli altri casi checkAuth serve a ripristinare la sessione salvata.
      if (!HeaderComponent.isAuthCallback()) {
        this.oidcSecurityService.checkAuth().subscribe();
      }
    } else {
      this.authService.getUser().subscribe((user: User) => {
        if (user) {
          this.authService.userActivated.next(user);
        }
      });
    }

    this.subscriptions.add(this.menuService.navbarEvaluated.subscribe(navbarMenu => this.navbarMenu = navbarMenu));
    this.subscriptions.add(this.apiMessageService.onApiMessage.subscribe((message: ApiMessage) => this.showMessage(message)));
    this.subscriptions.add(this.apiMessageService.onLoad.subscribe(value => this.loading = value));
    this.subscriptions.add(this.router.events.subscribe(event => {
      if (event instanceof NavigationStart) {
        this.openMega = null;
      }
    }));
    if (typeof window !== 'undefined' && window.matchMedia) {
      window.matchMedia('(max-width: 991.98px)').addEventListener('change', event => this.compactSlim = event.matches);
    }
  }

  /** L'indirizzo è il ritorno dal server di autenticazione (contiene il codice da scambiare). */
  static isAuthCallback(): boolean {
    const params = new URLSearchParams(window.location.search);
    return params.has('code') && params.has('state');
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  /** Iniziali di nome e cognome, mostrate su smartphone nel pulsante dell'utente. */
  initials(): string {
    return ((this.user?.firstName || '').trim().charAt(0) + (this.user?.lastName || '').trim().charAt(0)).toUpperCase() || 'U';
  }

  // ------------------------------------------------------------------ menu

  /** Menu di primo livello visibili (almeno una voce permessa). */
  menus(): Menu[] {
    return this.navbarMenu ? this.navbarMenu.menus.filter(menu => menu.isActive()) : [];
  }

  /** Voci attive raggruppate: le voci dirette in un gruppo senza titolo, ogni sottomenu nel proprio gruppo. */
  groups(menu: Menu): MenuGroup[] {
    const direct: MenuItem[] = [];
    const groups: MenuGroup[] = [];
    menu.getChildren().forEach((node: MenuNodeModel) => {
      if (node instanceof Menu) {
        const items = node.getChildren().filter(child => child instanceof MenuItem && child.isActive()) as MenuItem[];
        if (items.length) {
          groups.push({ title: node.name, icon: node.icon, items });
        }
      } else if (node instanceof MenuItem && node.isActive()) {
        direct.push(node);
      }
    });
    return direct.length ? [{ items: direct }, ...groups] : groups;
  }

  /** Voci attive di un menu, sottomenu compresi. */
  leaves(menu: Menu): MenuItem[] {
    return this.groups(menu).reduce((all, group) => all.concat(group.items), [] as MenuItem[]);
  }

  isMegamenu(menu: Menu): boolean {
    return menu.getChildren().some(node => node instanceof Menu)
      || this.leaves(menu).length > HeaderComponent.MEGAMENU_THRESHOLD;
  }

  /** Colonne del megamenu: i gruppi distribuiti su al massimo tre colonne. */
  columns(menu: Menu): MenuGroup[][] {
    const groups = this.groups(menu);
    if (groups.length === 1 && groups[0].items.length > HeaderComponent.MEGAMENU_THRESHOLD) {
      const items = groups[0].items;
      const size = Math.ceil(items.length / 2);
      return [[{ items: items.slice(0, size) }], [{ items: items.slice(size) }]];
    }
    const columns: MenuGroup[][] = [[], [], []];
    groups.forEach((group, index) => columns[index % 3].push(group));
    return columns.filter(column => column.length);
  }

  toggleMega(name: string, event: Event): void {
    event.stopPropagation();
    this.openMega = this.openMega === name ? null : name;
  }

  closeMega(): void {
    this.openMega = null;
    this.closeMenu();
  }

  /** Chiude il menu laterale su smartphone dopo la scelta di una voce. */
  closeMenu(): void {
    if (window.matchMedia('(max-width: 991.98px)').matches) {
      this.header?.closeNavBar();
    }
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (this.openMega && !(event.target as HTMLElement)?.closest('.megamenu')) {
      this.openMega = null;
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.openMega = null;
  }

  // ------------------------------------------------------------------ utente

  logout(): void {
    this.panelOpen = false;
    this.authService.logout();
    this.menuService.destroyNavbar();
    this.authenticated = false;
    this.aceUser = false;
    this.notify.success('Sei uscito da ACE.', ' ');
  }

  private readonly backendStatus = inject(BackendStatusService);

  private showMessage(message: ApiMessage): void {
    // con il backend non raggiungibile la pagina di cortesia spiega già il problema: niente notifiche di errore
    if (message.type === MessageType.ERROR && this.backendStatus.unavailable()) {
      return;
    }
    if (message.type === MessageType.SUCCESS) {
      this.notify.success(message.message, ' ');
    } else if (message.type === MessageType.ERROR) {
      this.notify.error(message.message);
    } else if (message.type === MessageType.WARNING) {
      this.notify.warning(message.message);
    }
  }
}
