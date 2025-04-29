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
import {map, switchMap} from 'rxjs/operators';
import { Contesto } from '../contesto/contesto.model';
import { Ruolo } from '../ruolo/ruolo.model';
import { FormTemplateSelectModelComponent } from '../../shared/tags/forms/form-template-select-model.component';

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
                     protected apiMessageService: ApiMessageService) {
    super(service, route, changeDetector, navigationService, apiMessageService);
  }

  public beforeOnInit(): Observable<any> {
    return this.authService.getUsername().pipe(switchMap((username:string) => {
      return this.utenteService.byUsername(username).pipe(switchMap(utente => {
        this.utenteSearch = utente;
             
        return this.contestoService.getAll().pipe(switchMap((result) => {
          this.contestiFilter = result;
          return of(null);
        }));
      }));  
    }));
  }

  public loadItems(): Observable<any> {
    if (this.filterForm)
      this.utenteSearch = this.filterForm.controls.utente.value;
    if (this.utenteSearch) {
      return this.service.getAllRuoliAttivi(this.utenteSearch.getId()).pipe(switchMap(allRuoli => {
        this.setItems(allRuoli.filter( cruscotto => {
          return this.filterForm.controls.contestoFilter.value==undefined || cruscotto.ruolo.contesto.sigla===this.filterForm.controls.contestoFilter.value.sigla;
        }));
        return of(null);
      }));  
    }
    return of(null);
  }

  public setItems(items: Cruscotto[]) {
    this.items = items;
  }

  public getContesti(): Contesto[] {
    var itemMap = this.items.reduce((h, item) => Object.assign(h, { [item.ruolo.contesto.sigla]:( h[item.ruolo.contesto.sigla] || [] ).concat(item) }), {});
    var contestiList: Contesto[] = [];
    Object.keys(itemMap).forEach(siglaContesto=>{
      var result = this.items.find(obj=>{ 
        return obj.ruolo.contesto.sigla===siglaContesto
      });
      if (result)
        contestiList.push(result.ruolo.contesto);
    })
    return contestiList.sort(function(a, b) {
      const nameA = a.descr.toUpperCase(); // ignore upper and lowercase
      const nameB = b.descr.toUpperCase(); // ignore upper and lowercase
      if (nameA < nameB) {
        return -1;
      }
      if (nameA > nameB) {
        return 1;
      }
      // names must be equal
      return 0;
    });
  }

  public getRuoli(contesto: Contesto): Ruolo[] {
    var ruoliContesto = this.items.filter(item=>{
      return item.ruolo.contesto.sigla===contesto.sigla;
    })
    var itemMap = ruoliContesto.reduce((h, item) => Object.assign(h, { [item.ruolo.sigla]:( h[item.ruolo.sigla] || [] ).concat(item) }), {});
    var ruoliList: Ruolo[] = [];
    Object.keys(itemMap).forEach(siglaRuolo=>{
      var result = this.items.find(obj=>{ 
        return obj.ruolo.sigla===siglaRuolo
      });
      if (result)
        ruoliList.push(result.ruolo);
    })
    return ruoliList.sort(function(a, b) {
      const nameA = a.descr.toUpperCase(); // ignore upper and lowercase
      const nameB = b.descr.toUpperCase(); // ignore upper and lowercase
      if (nameA < nameB) {
        return -1;
      }
      if (nameA > nameB) {
        return 1;
      }
      // names must be equal
      return 0;
    });;
  }

  public getRuoliUtente(ruolo: Ruolo): Cruscotto[] {
    return this.items.filter(item=>{
      return item.ruolo.sigla===ruolo.sigla;
    }).sort(function(a, b) {
      const nameA = a.entitaOrganizzativa&&a.entitaOrganizzativa.idnsip?a.entitaOrganizzativa.idnsip.toUpperCase():"0"; // ignore upper and lowercase
      const nameB = b.entitaOrganizzativa&&b.entitaOrganizzativa.idnsip?b.entitaOrganizzativa.idnsip.toUpperCase():"0"; // ignore upper and lowercase
      if (nameA < nameB) {
        return -1;
      }
      if (nameA > nameB) {
        return 1;
      }
      // names must be equal
      return 0;
    });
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

  public hasShow(item: Cruscotto) {
    return false;
  }

  public hasUpdate(item: Cruscotto) {
    return false;
  }

  public navigateShow(item) {
    this.router.navigate(['show/' + item.getId()],
      {
        relativeTo: this.route,
        queryParams: { page: 'prova'}
      });
  }
}
