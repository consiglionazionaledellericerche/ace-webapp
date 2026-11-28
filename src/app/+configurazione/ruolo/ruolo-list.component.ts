import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {Ruolo} from './ruolo.model';
import {RuoloService} from './ruolo.service';
import {ContestoService} from '../../+configurazione/contesto/contesto.service';
import {TipoEntitaOrganizzativaService} from '../../+configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.service';
import {CommonListComponent} from '../../common/controller/common-list.component';
import {ActivatedRoute} from '@angular/router';
import {FormControl, FormGroup} from '@angular/forms';
import {NavigationService} from '../../core/navigation.service';
import {Observable, of} from 'rxjs';
import {Contesto} from '../../+configurazione/contesto/contesto.model';
import {TipoEntitaOrganizzativa} from '../../+configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.model';
import {switchMap} from 'rxjs/operators';
import {TipoRuolo} from './tipo-ruolo.enum';
import { ApiMessageService } from '../../core/api-message.service';

@Component({
    selector: 'app-ruolo',
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Title -->
    <app-layout-title [title]="'ruolo.list'"></app-layout-title>

    <!-- Header : filtro e tasto new -->
    <app-list-header-layout>
        <form *ngIf="filterForm" class="form-inline" [formGroup]="filterForm">
          <app-control-text formControlName="descr" [inline]="true"
                            [noLabel]="true" [prepend]="'search'" [placeholder]="'descr'" [showValidation]="false">
          </app-control-text>

          <app-control-select-model
            [inline]="true"
            [noLabel]="true"
            [prepend]="'object-group'"
            [items]="contesti"
            [showValidation]="false"
            [allowClear]="true"
            [placeholder]="'Tutti i contesti'"
            [ttip]="'contesto'"
            formControlName="contestoId">
          </app-control-select-model>

          <app-control-select-model
            [allowClear]="true"
            [inline]="true"
            [noLabel]="true"
            [prepend]="'cubes'"
            [items]="tipientitaorganizzativa"
            [placeholder]="'Tutti i tipi entità organizzativa'"
            [showValidation]="false"
            [ttip]="'tipoentitaorganizzativa'"
            formControlName="tipoEntitaOrganizzativaId">
          </app-control-select-model>

          <app-control-select-model 
            [allowClear]="true"
            [inline]="true"
            [noLabel]="true"
            [prepend]="'briefcase'"
            [enums]="tipiRuolo"
            [placeholder]="'Tutti i tipi ruolo'"
            [showValidation]="false"
            [ttip]="'tipoRuolo'"
            formControlName="tipoRuolo">
          </app-control-select-model>
          
          <app-button-new [active]="canCreate" class="ms-auto" [route]="'create'"></app-button-new>
        </form>
    </app-list-header-layout>

    <!-- List -->
    <app-list-layout [loading]="loading" [table]="service.getTable(items)" [items]="items" [page]="getPage()"
                     [count]="count" (onChangePage)="onChangePage($event)">
      <li *ngFor="let item of items" [ngClass]="listItemClasses()">
        <app-list-item [item]="item" (onDelete)="onDelete(item.getId())">
          <div class="col">{{ item.getLabel() }}</div>
        </app-list-item>
      </li>
    </app-list-layout>
  `,
    standalone: false
})
export class RuoloListComponent extends CommonListComponent<Ruolo> implements OnInit {

  public items: Ruolo[] = [];

  public contesti: Contesto[];
  public tipientitaorganizzativa: TipoEntitaOrganizzativa[];
  public tipiRuolo = TipoRuolo.values();

  public constructor(public service: RuoloService,
                     protected route: ActivatedRoute,
                     protected changeDetector: ChangeDetectorRef,
                     protected contestoService: ContestoService,
                     private tipoEntitaOrganizzativaService: TipoEntitaOrganizzativaService,
                     protected navigationService: NavigationService,
                     protected apiMessageService: ApiMessageService) {
    super(service, route, changeDetector, navigationService, apiMessageService);
  }

  public beforeOnInit(): Observable<any> {
    return this.contestoService.getAll().pipe(switchMap((result) => {
      this.contesti = result;
      return this.tipoEntitaOrganizzativaService.getAll().pipe(switchMap((result2) => {
        this.tipientitaorganizzativa = result2;
        return of(null);
      }));
    }));
  }

  public setItems(items: Ruolo[]) {
    this.items = items;
  }

  public getItems(): Ruolo[] {
    return this.items;
  }

  public buildFilterForm(): FormGroup {
    return new FormGroup({
      contestoId: new FormControl(null),
      tipoEntitaOrganizzativaId: new FormControl(null),
      tipoRuolo: new FormControl(''),
      descr: new FormControl('')
    });
  }

}
