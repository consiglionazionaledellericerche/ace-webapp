import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {CommonListComponent} from '../../common/controller/common-list.component';
import {ActivatedRoute} from '@angular/router';
import {FormControl, FormGroup} from '@angular/forms';
import {RuoloUtente} from './ruoloutente.model';
import {RuoloUtenteService} from './ruoloutente.service';
import {Ruolo} from '../ruolo/ruolo.model';
import {RuoloService} from '../ruolo/ruolo.service';
import {Select2Template} from '../../common/template/select2-template';
import {EntitaOrganizzativaService} from '../../+anagrafica/entitaorganizzativa/entitaorganizzativa.service';
import {JsonBaseBuilder} from '../../common/builder/json-base-builder';
import {NavigationService} from '../../core/navigation.service';
import {Observable} from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-ruoloutente',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template:
  `
    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Title -->
    <app-layout-title [title]="'ruoliutente'"></app-layout-title>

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
                            [ttip]="'utenti'"
                            [placeholder]="'utenti'">
          </app-control-text>

          <app-control-datepicker formControlName="data"
                                  [inline]="true" [noLabel]="true" [showValidation]="false"
                                  [ttip]="'ruoloutente'"></app-control-datepicker>

          <app-button-new [active]="canCreate" class="ml-auto" [route]="'create'"></app-button-new>

        </form>
    </app-list-header-layout>

    <!-- List -->
    <app-list-layout [loading]="loading" [table]="service.getTable(items)" [items]="items" [page]="getPage()"
                     [count]="count" (onChangePage)="onChangePage($event)" (delete)="onDelete($event)">

      <li *ngFor="let item of items" [ngClass]="listItemClasses()">
        <app-list-item [item]="item" (onDelete)="onDelete(item.getId())">

          <div class="col-sm">
            {{ item.utente.getLabel() }}
          </div>
          <div class="col-sm">
            {{ item.ruolo.getLabel() }}
          </div>
          <div *ngIf="item.entitaOrganizzativa" class="col-sm-6">
            {{ item.entitaOrganizzativa.getLabel() }}
          </div>

        </app-list-item>
      </li>

    </app-list-layout>
  `
})
export class RuoloUtenteListComponent extends CommonListComponent<RuoloUtente> implements OnInit {

  public entitaOrganizzativaBuilder = JsonBaseBuilder.jsonToEntitaOrganizzativa;
  public entitaOrganizzativaSelect2 = Select2Template.entitaOrganizzativa;

  public items: RuoloUtente[] = [];
  public ruoli: Ruolo[];

  public constructor(public service: RuoloUtenteService,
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

  public setItems(items: RuoloUtente[]) {
    this.items = items;
  }

  public buildFilterForm(): FormGroup {
    return new FormGroup({
      ruolo: new FormControl(null),
      persona: new FormControl(null),
      entitaorganizzativa: new FormControl(null),
      data: new FormControl(new Date()),
    });
  }

  filterFormFetchOptions(): Observable<any> {
    return this.ruoloService.getAll().pipe(map((items) => {
      this.ruoli = items;
    }));
  }

}
