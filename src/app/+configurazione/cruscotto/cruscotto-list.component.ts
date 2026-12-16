import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild, Injector, createNgModule } from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {FormControl, FormGroup} from '@angular/forms';
import {Cruscotto} from './cruscotto.model';
import {CruscottoService} from './cruscotto.service';
import {UtenteService} from '../utente/utente.service';
import {RuoloService} from '../ruolo/ruolo.service';
import {Select2Template} from '../../common/template/select2-template';
import {JsonBaseBuilder} from '../../common/builder/json-base-builder';
import {NavigationService} from '../../core/navigation.service';
import {ContestoService} from '../../+configurazione/contesto/contesto.service';
import {ApiMessageService} from '../../core/api-message.service';
import { AuthService } from '../../auth/auth.service';
import { Utente } from '../utente/utente.model';
import { PrincipalListComponent } from '../../common/controller/principal-list-component';
import {Observable, of} from 'rxjs';
import {catchError, switchMap} from 'rxjs/operators';
import { Contesto } from '../contesto/contesto.model';
import { Ruolo } from '../ruolo/ruolo.model';
import { MenuService } from '../../core/header/menu.service';
import { EntitaOrganizzativaService } from '../../+anagrafica/entitaorganizzativa/entitaorganizzativa.service';
import { RuoloUtenteService } from '../ruoloutente/ruoloutente.service';
import { RuoloPersonaService } from '../../+anagrafica/ruolopersona/ruolopersona.service';
import { RuoloPersonaEditComponent } from '../../+anagrafica/ruolopersona/ruolopersona-edit.component';
import { PersonaService } from '../../+anagrafica/persona/persona.service';
import { SiperRecapitoService } from '../../+siper/siperrecapito/siper-recapito.service';
import { BsModalService } from 'ngx-bootstrap/modal';
import { FormTemplateSelectModelComponent } from '../../shared/tags/forms/form-template-select-model.component';

/** Ruoli attivi dell'utente in un contesto. */
export interface CruscottoGroup {
  contesto: Contesto;
  items: Cruscotto[];
}

/**
 * Posizione verticale del cruscotto al momento del click su un link, per ritrovarla tornando con "Indietro".
 * In memoria (vale finché l'app resta aperta) e legata all'indirizzo di ritorno.
 */
let posizioneRitorno: { url: string, y: number } = null;

@Component({
    selector: 'app-cruscotto',
    // RuoloPersonaService è fornito dal modulo Anagrafica (caricato a richiesta): qui serve un'istanza propria
    providers: [RuoloPersonaService],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './cruscotto-list.component.html',
    standalone: false
})
export class CruscottoListComponent extends PrincipalListComponent<Cruscotto> implements OnInit {

  public utenteBuilder = JsonBaseBuilder.jsonToUtente;
  public utenteSelect2 = Select2Template.utente;
  public contestiFilter: Contesto[];

  @ViewChild('selectUtente') selectUtente: FormTemplateSelectModelComponent;

  public utenteSearch: Utente;
  public items: Cruscotto[] = [];
  public itemMap: {} = {};
  public isSuperUtente: boolean = false;
  public includiSottostrutture: boolean = true;

  public constructor(public service: CruscottoService,
                     protected utenteService: UtenteService,
                     protected authService: AuthService,
                     protected ruoloService: RuoloService,
                     protected contestoService: ContestoService,
                     private router: Router,
                     protected route: ActivatedRoute,
                     protected changeDetector: ChangeDetectorRef,
                     protected navigationService: NavigationService,
                     protected apiMessageService: ApiMessageService,
                     private menuService: MenuService,
                     private ruoloPersonaService: RuoloPersonaService,
                     private modalService: BsModalService,
                     private injector: Injector) {
    super(service, route, changeDetector, navigationService, apiMessageService);
  }

  /**
   * L'utente può cercare le altre utenze (permesso sulla ricerca /v1/utente/select2). Se no, il cruscotto
   * mostra solo i ruoli dell'utente corrente, senza la scelta dell'utente.
   */
  public canSearchUtenti = false;

  public beforeOnInit(): Observable<any> {
    return this.authService.getUsername().pipe(switchMap((username:string) => {
      return this.utenteService.byUsername(username).pipe(switchMap(utente => {
        this.utenteSearch = utente;
        this.idUtenteCorrente = utente?.getId();
        return this.menuService.isPermitted(this.utenteService.getApiPath() + '/select2');
      }), switchMap(canSearch => {
        this.canSearchUtenti = canSearch;
        // ritorno da un link del cruscotto: si riapre l'utenza che si stava guardando
        const idUtente = +this.route.snapshot.queryParamMap.get('utente');
        if (canSearch && idUtente && idUtente !== this.utenteSearch?.getId()) {
          return this.utenteService.getById(idUtente).pipe(
            catchError(() => of(null)),
            switchMap(utente => {
              if (utente) {
                this.utenteSearch = utente;
              }
              return of(true);
            }));
        }
        return of(canSearch);
      }), switchMap(() => {
        return this.menuService.permittedPaths(Object.values(CruscottoListComponent.LINK_PATHS));
      }), switchMap(permessi => {
        Object.keys(CruscottoListComponent.LINK_PATHS).forEach(chiave =>
          this.linkAttivi[chiave] = permessi.indexOf(CruscottoListComponent.LINK_PATHS[chiave]) !== -1);

        return this.contestoService.getAll().pipe(switchMap((result) => {
          this.contestiFilter = result;
          const sigla = this.route.snapshot.queryParamMap.get('contesto');
          this.contestoIniziale = sigla ? (result || []).find(contesto => contesto.sigla === sigla) || null : null;
          return of(null);
        }));
      }));  
    }));
  }

  /** Permessi di dettaglio che rendono attivi i link del cruscotto (verificati una volta all'apertura). */
  private static readonly LINK_PATHS = {
    ruolo: '/v1/' + RuoloService.ROUTE + '/{id}',
    contesto: '/v1/' + ContestoService.ROUTE + '/{id}',
    entita: '/v1/' + EntitaOrganizzativaService.ROUTE + '/{id}',
    assegnazione: '/v1/' + RuoloUtenteService.ROUTE + '/{id}',
  };

  /** link attivi: senza il permesso il testo resta semplice testo */
  public linkAttivi: { [chiave: string]: boolean } = { ruolo: false, contesto: false, entita: false, assegnazione: false };

  private contestoIniziale: Contesto = null;
  private idUtenteCorrente: number = null;

  /** i propri ruoli non si modificano né si cancellano (la stessa regola è applicata dal backend) */
  public ruoliPropri(): boolean {
    return !!this.idUtenteCorrente && this.utenteSearch?.getId() === this.idUtenteCorrente;
  }

  /**
   * Parametri dei link verso le risorse: returnUrl riporta al cruscotto con la stessa utenza e lo stesso
   * contesto selezionati (usato dal pulsante "Indietro" delle pagine di dettaglio).
   */
  /** cancellazione di un'assegnazione diretta dalla riga, poi ricarica il cruscotto */
  public elimina(ruoloutente: Cruscotto): void {
    // stessa operazione della pagina "Assegnazioni ruolo a persona": DELETE /v1/ruolopersona/delete/{id}
    this.ruoloPersonaService.delete(ruoloutente.getId()).pipe(
      switchMap(() => this.loadItems())
    ).subscribe({
      next: () => this.changeDetector.markForCheck(),
      error: () => this.changeDetector.markForCheck()
    });
  }

  /**
   * Modifica dell'assegnazione nella stessa modale della pagina "Assegnazioni ruolo a persona".
   * I servizi del modulo Anagrafica (caricato a richiesta) sono passati alla modale come provider.
   * Dopo un salvataggio o un'eliminazione il cruscotto si ricarica.
   */
  public modifica(ruoloutente: Cruscotto): void {
    // il componente di modifica appartiene al modulo Anagrafica, caricato a richiesta: lo si carica qui
    // (così il componente ha i suoi tag e servizi, anche con il server di sviluppo) e la modale usa il suo injector
    import('../../+anagrafica/anagrafica.module').then(m => {
      const anagrafica = createNgModule(m.AnagraficaModule, this.injector).injector;
      const ruoloPersonaService = anagrafica.get(RuoloPersonaService);
      ruoloPersonaService.getById(ruoloutente.getId()).subscribe(entity => {
        const servizi: any[] = [RuoloPersonaService, PersonaService, EntitaOrganizzativaService, SiperRecapitoService,
          RuoloService, ContestoService];
        const modalRef = this.modalService.show(RuoloPersonaEditComponent, {
          class: 'modal-dialog-centered modal-lg',
          backdrop: 'static',
          initialState: { entity, isModal: true, id: entity.getId() } as any,
          providers: servizi.map(servizio => ({ provide: servizio, useValue: anagrafica.get(servizio) }))
        });
        const chiusura = this.modalService.onHide.subscribe(() => {
          chiusura.unsubscribe();
          const esito = (modalRef.content as any)?.operazioneSuccess;
          if (esito === 'EDIT' || esito === 'DELETE') {
            this.loadItems().subscribe(() => this.changeDetector.markForCheck());
          }
        });
      });
    });
  }

  /** al click su un link: ricorda dove si trovava la pagina */
  public ricordaPosizione(): void {
    posizioneRitorno = { url: this.ritorno().returnUrl, y: window.scrollY };
  }

  /** dopo il caricamento: se si torna allo stesso cruscotto, riporta la pagina alla posizione salvata */
  private ripristinaPosizione(): void {
    if (!posizioneRitorno || posizioneRitorno.url !== this.ritorno().returnUrl) {
      return;
    }
    const y = posizioneRitorno.y;
    posizioneRitorno = null;
    // dopo il disegno delle righe (la lista viene ridisegnata in un setTimeout)
    setTimeout(() => requestAnimationFrame(() => window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior })), 50);
  }

  public ritorno(): { returnUrl: string } {
    const params = new URLSearchParams();
    if (this.utenteSearch?.getId()) {
      params.set('utente', String(this.utenteSearch.getId()));
    }
    const contesto = this.filterForm?.controls.contestoFilter.value;
    if (contesto?.sigla) {
      params.set('contesto', contesto.sigla);
    }
    const query = params.toString();
    return { returnUrl: '/configurazione/cruscotto' + (query ? '?' + query : '') };
  }

  /** Ruoli raggruppati per contesto, calcolati una volta a ogni caricamento (non a ogni ciclo di rendering). */
  public groups: CruscottoGroup[] = [];
  /** l'utente corrente non ha le abilitazioni per vedere i ruoli dell'utenza scelta */
  public nonAbilitato = false;
  public loading = false;

  public loadItems(): Observable<any> {
    if (this.filterForm) {
      this.utenteSearch = this.filterForm.controls.utente.value;
    }
    if (!this.utenteSearch) {
      this.setItems([]);
      return of(null);
    }
    this.loading = true;
    this.nonAbilitato = false;
    return this.service.getRuoliAttiviCruscotto(this.utenteSearch.getId()).pipe(
      switchMap(risposta => {
        this.nonAbilitato = risposta.nonAbilitato;
        const allRuoli = risposta.ruoli;
        const contesto = this.filterForm ? this.filterForm.controls.contestoFilter.value : null;
        this.setItems(allRuoli.filter(cruscotto => !contesto || cruscotto.ruolo.contesto.sigla === contesto.sigla));
        this.loading = false;
        this.ripristinaPosizione();
        return of(null);
      }));
  }

  public setItems(items: Cruscotto[]) {
    this.items = items || [];
    const byContesto = new Map<string, CruscottoGroup>();
    this.items.forEach(item => {
      const sigla = item.ruolo.contesto.sigla;
      if (!byContesto.has(sigla)) {
        byContesto.set(sigla, { contesto: item.ruolo.contesto, items: [] });
      }
      byContesto.get(sigla).items.push(item);
    });
    const text = (value: string) => (value || '').toUpperCase();
    this.groups = Array.from(byContesto.values())
      .sort((a, b) => text(a.contesto.descr).localeCompare(text(b.contesto.descr)))
      .map(group => ({
        contesto: group.contesto,
        // per ruolo, poi i ruoli globali prima di quelli su una sede, poi per codice della sede
        items: group.items.sort((a, b) =>
          text(a.ruolo.descr).localeCompare(text(b.ruolo.descr))
          || text(a.entitaOrganizzativa?.idnsip || '0').localeCompare(text(b.entitaOrganizzativa?.idnsip || '0')))
      }));
  }

  /** Numero di ruoli diversi (lo stesso ruolo può essere assegnato su più sedi). */
  public ruoliCount(): number {
    return new Set(this.items.map(item => item.ruolo.sigla)).size;
  }

  public globaliCount(): number {
    return this.items.filter(item => !item.entitaOrganizzativa).length;
  }

  public inScadenzaCount(): number {
    return this.items.filter(item => this.inScadenza(item)).length;
  }

  /** Scade entro 30 giorni. */
  public inScadenza(item: Cruscotto): boolean {
    const fine = item.getFine();
    if (!fine) {
      return false;
    }
    const days = (fine.getTime() - new Date().setHours(0, 0, 0, 0)) / 86400000;
    return days >= 0 && days <= 30;
  }

  /** Non ancora in vigore (inizio nel futuro). */
  public futuro(item: Cruscotto): boolean {
    const inizio = item.getInizio();
    return !!inizio && inizio.getTime() > new Date().setHours(0, 0, 0, 0);
  }

  public trackItem(index: number, item: Cruscotto) {
    return item.getId();
  }

  public trackGroup(index: number, group: CruscottoGroup) {
    return group.contesto.sigla;
  }

  public getItems(): Cruscotto[] { 
    return this.items;
  }

  public buildFilterForm(): FormGroup {
    return new FormGroup({
      utente: new FormControl(this.utenteSearch),
      contestoFilter: new FormControl(this.contestoIniziale)
    });
  }

}
