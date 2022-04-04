import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {CommonListComponent} from '../../common/controller/common-list.component';
import {ActivatedRoute, Router} from '@angular/router';
import {FormControl, FormGroup} from '@angular/forms';
import {Cruscotto} from './cruscotto.model';
import {CruscottoService} from './cruscotto.service';
import {Ruolo} from '../ruolo/ruolo.model';
import {RuoloService} from '../ruolo/ruolo.service';
import {Select2Template} from '../../common/template/select2-template';
import {JsonBaseBuilder} from '../../common/builder/json-base-builder';
import {NavigationService} from '../../core/navigation.service';
import {Observable} from 'rxjs';
import { map } from 'rxjs/operators';
import {Permission} from '../../common/model/permission.enum';
import {ApiMessageService} from '../../core/api-message.service';

@Component({
  selector: 'app-ruoloutente',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './cruscotto-list.component.html'
})
export class CruscottoListComponent extends CommonListComponent<Cruscotto> implements OnInit {

  public entitaOrganizzativaBuilder = JsonBaseBuilder.jsonToEntitaOrganizzativa;
  public entitaOrganizzativaSelect2 = Select2Template.entitaOrganizzativa;

  public items: Cruscotto[] = [];
  public itemMap: {} = {};
  public isSuperUtente: boolean = false;
  public includiSottostrutture: boolean = true;

  public constructor(public service: CruscottoService,
                     protected ruoloService: RuoloService,
                     private router: Router,
                     protected route: ActivatedRoute,
                     protected changeDetector: ChangeDetectorRef,
                     protected navigationService: NavigationService,
                     protected apiMessageService: ApiMessageService) {
    super(service, route, changeDetector, navigationService, apiMessageService);
    this.ruoloService.isSuperUtente().subscribe((isSuperUtente) => {
      this.isSuperUtente = isSuperUtente;
    });
  }

  public returnZero() {
    // funzione helper per non ordinare le chiavi di itemMap
    return 0;
  }

  public setItems(items: Cruscotto[]) {
    var itemMap = {};
    // Creo lo scheletro dei ruoli
    itemMap["Ruoli Istituzionali"] = {};
    itemMap["Ruoli Istituzionali non in Albo"] = {};
    itemMap["Ruoli Istituzionali non in Albo"]["RESPONSABILE DI SEGRETERIA"] = [];
    itemMap["Missioni"] = {};
    itemMap["Missioni"]["Firma Missioni"] = [];
    itemMap["Missioni"]["Firma Missioni Estere"] = [];
    items.forEach(function(item) {
      let contesto = item.ruolo.contesto.descr;
      let nomeRuolo = item.ruolo.descr;
      if (itemMap[contesto] == undefined) itemMap[contesto] = {}
      if (itemMap[contesto][nomeRuolo] == undefined) itemMap[contesto][nomeRuolo] = []
      itemMap[contesto][nomeRuolo].push(item);
    });
    this.itemMap = itemMap;
    this.items = items;
  }

  public getItems(): Cruscotto[] { 
    return this.items;
  }

  public buildFilterForm(): FormGroup {
    return new FormGroup({
      persona: new FormControl(null),
      includiSottostrutture: new FormControl(true),
    });
  }

  filterFormFetchOptions(): Observable<any> {
    return this.service.getAll().pipe(map((items) => {
      this.items = items;
    }));
  }

  public hasShow(item: Cruscotto) {
    return item.hasPermission(Permission.SHOW);
  }

  public hasUpdate(item: Cruscotto) {
    return item.hasPermission(Permission.UPDATE);
  }

  public navigateShow(item) {
    this.router.navigate(['show/' + item.getId()],
      {
        relativeTo: this.route,
        queryParams: { page: 'prova'}
      });
  }
}
