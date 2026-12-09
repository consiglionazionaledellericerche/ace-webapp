import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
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
import { FormTemplateSelectModelComponent } from '../../shared/tags/forms/form-template-select-model.component';

/** Ruoli attivi dell'utente in un contesto. */
export interface CruscottoGroup {
  contesto: Contesto;
  items: Cruscotto[];
}

@Component({
    selector: 'app-cruscotto',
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
                     private menuService: MenuService) {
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
        return this.menuService.isPermitted(this.utenteService.getApiPath() + '/select2');
      }), switchMap(canSearch => {
        this.canSearchUtenti = canSearch;

        return this.contestoService.getAll().pipe(switchMap((result) => {
          this.contestiFilter = result;
          return of(null);
        }));
      }));  
    }));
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
      contestoFilter: new FormControl(null)
    });
  }

}
