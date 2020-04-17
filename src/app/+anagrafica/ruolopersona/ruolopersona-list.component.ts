
import {map} from 'rxjs/operators';
import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {CommonListComponent} from '../../common/controller/common-list.component';
import {ActivatedRoute} from '@angular/router';
import {FormControl, FormGroup} from '@angular/forms';
import {RuoloPersona} from './ruolopersona.model';
import {RuoloPersonaService} from './ruolopersona.service';
import {Ruolo} from '../../+configurazione/ruolo/ruolo.model';
import {RuoloService} from '../../+configurazione/ruolo/ruolo.service';
import {Select2Template} from '../../common/template/select2-template';
import {EntitaOrganizzativa} from '../entitaorganizzativa/entitaorganizzativa.model';
import {EntitaOrganizzativaService} from '../entitaorganizzativa/entitaorganizzativa.service';
import {JsonBaseBuilder} from '../../common/builder/json-base-builder';
import {NavigationService} from '../../core/navigation.service';
import {Observable, of} from 'rxjs';

@Component({
  selector: 'app-ruolopersona',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template:
  `
    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Title -->
    <app-layout-title [title]="'ruolipersona'"></app-layout-title>

    <app-layout-wait [loaded]="initialized"></app-layout-wait>
    <div *ngIf="initialized">
      <!-- Header : filtro e tasto new -->
      <app-list-header-layout>
        <form *ngIf="filterForm" class="form-inline clearfix" [formGroup]="filterForm">

          <app-control-select-model
            [inline]="true"
            [noLabel]="true"
            [prepend]="'graduation-cap'"
            [items]="ruoli"
            [showValidation]="false"
            [allowClear]="true"
            [placeholder]="'Tutti i ruoli'"
            [ttip]="'ruolo'"
            formControlName="ruolo"
          >
          </app-control-select-model>

          <app-control-select-model
            [path]="entitaOrganizzativaService.getSelect2Mapping()"
            [template]="entitaOrganizzativaSelect2"
            [baseBuilder]="entitaOrganizzativaBuilder"
            [inline]="true"
            [noLabel]="true"
            [prepend]="'cube'"
            [showValidation]="false"
            [allowClear]="true"
            [placeholder]="'Tutte le entità organizzative'"
            [ttip]="'entitaorganizzativa'"
            formControlName="entitaorganizzativa"
          >
          </app-control-select-model>

          <app-control-text formControlName="persona"
                            [inline]="true"
                            [showValidation]="false"
                            [noLabel]="true"
                            [prepend]="'users'"
                            [ttip]="'persone'"
                            [placeholder]="'persone'">
          </app-control-text>

          <app-control-datepicker formControlName="data"
                                  [inline]="true" [noLabel]="true" [showValidation]="false"
                                  [ttip]="'ruolopersona'"></app-control-datepicker>

          <app-button-new [active]="canCreate" class="ml-auto" [route]="'create'"></app-button-new>

        </form>
      </app-list-header-layout>

      <!-- List -->
      <app-list-layout [loading]="loading" [table]="service.getTable(items)" [items]="items" [page]="getPage()"
                       [count]="count" (onChangePage)="onChangePage($event)">
        <li *ngFor="let item of items" [ngClass]="listItemClasses()">
          <app-list-item [item]="item" (onDelete)="onDelete(item.getId())">

            <div class="col-sm">
              {{ item.persona.getLabel() }}
            </div>
            <div class="col-sm">
              {{ item.ruolo.getLabel() }}
            </div>
            <div class="col-sm-6" *ngIf="item.entitaOrganizzativa">
              <app-entitaorganizzativa-label [entity]="item.entitaOrganizzativa"></app-entitaorganizzativa-label>
            </div>

          </app-list-item>
        </li>
      </app-list-layout>
    </div>


  `
})
export class RuoloPersonaListComponent extends CommonListComponent<RuoloPersona> implements OnInit {

  public entitaOrganizzativaBuilder = JsonBaseBuilder.jsonToEntitaOrganizzativa;
  public entitaOrganizzativaSelect2 = Select2Template.entitaOrganizzativa;

  public items: RuoloPersona[] = [];
  public ruoli: Ruolo[];

  public entitaOrganizzativa: EntitaOrganizzativa;
  public entitaOrganizzativaId: number;

  public constructor(public service: RuoloPersonaService,
                     protected ruoloService: RuoloService,
                     protected entitaOrganizzativaService: EntitaOrganizzativaService,
                     protected route: ActivatedRoute,
                     protected changeDetector: ChangeDetectorRef,
                     protected navigationService: NavigationService) {
    super(service, route, changeDetector, navigationService);
    this.ruoloService.getAll().subscribe((items) => {
      this.ruoli = items;
    });
  }

  public beforeOnInit(): Observable<any> {
    this.route.queryParams.subscribe((queryParams) => {
      this.entitaOrganizzativaId = queryParams['entitaOrganizzativaId'];
    });

    if (this.entitaOrganizzativaId) {
        return this.entitaOrganizzativaService.getById(this.entitaOrganizzativaId).pipe(map((entity) => {
          if (this.navigationService.getStatus(this.service.getRoute())) {
            this.navigationService.resetStatus(this.service.getRoute());
          }
          this.entitaOrganizzativa = entity;
        }));
    } else {
      return of(null);
    }
  }

  public setItems(items: RuoloPersona[]) {
    this.items = items;
  }

  public buildFilterForm(): FormGroup {
    return new FormGroup({
      ruolo: new FormControl(null),
      persona: new FormControl(null),
      entitaorganizzativa: new FormControl(this.entitaOrganizzativa),
      data: new FormControl(new Date()),
    });
  }

  filterFormFetchOptions(): Observable<any> {
    return this.ruoloService.getAll().pipe(map((items) => {
      this.ruoli = items;
    }));
  }

}
