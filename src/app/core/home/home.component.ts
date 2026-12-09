import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { OidcSecurityService } from 'angular-auth-oidc-client';
import { AuthService } from '../../auth/auth.service';
import { MenuService } from '../header/menu.service';
import { Menu } from '../header/model/menu.model';
import { MenuItem } from '../header/model/menuitem.model';
import { NavbarMenu } from '../header/model/navbar-menu.model';
import { environment } from '../../../environments/environment';

/** Sezione della home: un menu di primo livello con le voci a cui l'utente ha accesso. */
interface HomeSection {
  name: string;
  items: HomeEntry[];
}

/** Voce della home con il sottomenu di provenienza (es. "Ruoli Assegnati" per "Definitivi"). */
interface HomeEntry {
  item: MenuItem;
  group?: string;
}

/**
 * Pagina iniziale: presentazione di ACE e accesso diretto alle funzioni permesse all'utente
 * (stesse voci e stessi permessi del menu, da MenuService).
 */
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  standalone: false
})
export class HomeComponent implements OnInit, OnDestroy {

  /** Breve descrizione di ogni funzione, per chi arriva alla home senza conoscere l'applicazione. */
  static readonly DESCRIPTIONS: { [path: string]: string } = {
    '/anagrafica/persona': 'Dipendenti e collaboratori con dati anagrafici, recapiti e attributi.',
    '/anagrafica/ruolopersona': 'Ruoli assegnati alle persone nei diversi contesti.',
    '/anagrafica/ruolopersona/provv': 'Ruoli provvisori in attesa di conferma.',
    '/anagrafica/entitaorganizzativa': 'Istituti, uffici, sedi e le altre strutture dell\'ente.',
    '/configurazione/fascia': 'Fasce delle entità organizzative.',
    '/anagrafica/fasciaentitaorganizzativa': 'Associazione delle fasce alle strutture.',
    '/anagrafica/entitalocale': 'Locali fisici delle sedi: stanze, laboratori, depositi.',
    '/anagrafica/personaentitaorganizzativa': 'Afferenza delle persone alle strutture.',
    '/anagrafica/gerarchia-tree': 'Albero della gerarchia: sposta, copia e associa le strutture.',
    '/anagrafica/gerarchia': 'Rami della gerarchia con il loro periodo di validità.',
    '/configurazione': 'Tutte le voci di configurazione in un solo elenco.',
    '/configurazione/ruolo': 'Ruoli disponibili e chi può gestirli.',
    '/configurazione/contesto': 'Contesti applicativi in cui valgono i ruoli.',
    '/configurazione/tipoentitaorganizzativa': 'Tipi di struttura e i loro attributi.',
    '/configurazione/categoriatipieo': 'Categorie dei tipi di struttura.',
    '/configurazione/tipoentitalocale': 'Tipi di locale.',
    '/configurazione/tipogerarchia': 'Tipi di gerarchia.',
    '/configurazione/tipogerarchiastruttura': 'Quali tipi di struttura possono stare sotto quali.',
    '/configurazione/utente': 'Utenze di ACE.',
    '/configurazione/ruoloutente': 'Ruoli applicativi assegnati alle utenze.',
    '/configurazione/cruscotto': 'Riepilogo delle attività sulle utenze.'
  };

  public readonly oidcEnable = environment.oidc.enable === 'true';
  public sections: HomeSection[] = [];
  public authenticated = false;
  public evaluated = false;
  public username = '';

  private readonly subscriptions = new Subscription();

  constructor(private menuService: MenuService, private authService: AuthService,
              private oidcSecurityService: OidcSecurityService) {}

  ngOnInit(): void {
    // nessun checkAuth qui: lo fanno la guardia e l'header (un checkAuth in più al ritorno dal login
    // riuserebbe il codice di autorizzazione già scambiato)
    if (this.oidcEnable) {
      this.subscriptions.add(this.oidcSecurityService.isAuthenticated$
        .subscribe(result => this.authenticated = result.isAuthenticated));
    } else {
      this.authenticated = this.authService.getToken() != null;
    }
    if (this.authenticated || this.oidcEnable) {
      this.subscriptions.add(this.authService.getUser().subscribe(user => this.username = user?.username?.trim() || this.username));
    }
    this.subscriptions.add(this.authService.userActivated.subscribe(user => {
      this.authenticated = !!user;
      this.username = user?.username || '';
    }));
    if (this.menuService.navbarMenu) {
      this.build(this.menuService.navbarMenu);
    }
    this.subscriptions.add(this.menuService.navbarEvaluated.subscribe(navbarMenu => this.build(navbarMenu)));
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  description(item: MenuItem): string {
    return HomeComponent.DESCRIPTIONS[item.path] || '';
  }

  private build(navbarMenu: NavbarMenu): void {
    if (!navbarMenu) {
      this.sections = [];
      this.evaluated = false;
      return;
    }
    this.sections = navbarMenu.menus
      .map(menu => ({ name: menu.name, items: this.leaves(menu) }))
      .filter(section => section.items.length);
    this.evaluated = this.menuService.evaluated || this.sections.length > 0;
  }

  /** Permessi verificati e nessuna funzione disponibile: l'utenza non ha ruoli in ACE. */
  get senzaAccesso(): boolean {
    return this.authenticated && this.evaluated && !this.sections.length;
  }

  private leaves(menu: Menu, group?: string): HomeEntry[] {
    const entries: HomeEntry[] = [];
    menu.getChildren().forEach(node => {
      if (node instanceof Menu) {
        entries.push(...this.leaves(node, node.name));
      } else if (node instanceof MenuItem && node.isActive()) {
        entries.push({ item: node, group });
      }
    });
    return entries;
  }
}
