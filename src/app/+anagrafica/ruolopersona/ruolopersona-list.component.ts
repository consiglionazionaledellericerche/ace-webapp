import {Component, OnInit} from '@angular/core';
import {CommonListComponent} from '../../common/controller/common-list.component';
import {ActivatedRoute} from '@angular/router';
import {FormControl, FormGroup} from '@angular/forms';
import {RuoloPersona} from './ruolopersona.model';
import {RuoloPersonaService} from './ruolopersona.service';
import {Ruolo} from '../../+configurazione/ruolo/ruolo.model';
import {RuoloService} from '../../+configurazione/ruolo/ruolo.service';
import {Select2Template} from '../../common/template/select2-template';
import {EntitaOrganizzativaService} from '../entitaorganizzativa/entitaorganizzativa.service';
import {JsonBaseBuilder} from '../../common/builder/json-base-builder';

@Component({
  selector: 'app-ruolopersona',
  template:
  `
    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Title -->
    <app-layout-title [title]="'ruolipersona'"></app-layout-title>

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

          <app-control-datepicker formControlName="data"
                                  [inline]="true" [noLabel]="true" [showValidation]="false"
                                  [ttip]="'ruolopersona'"></app-control-datepicker>

          <app-button-new class="ml-auto" [route]="'create'"></app-button-new>

        </form>
    </app-list-header-layout>

    <!-- List -->
    <app-list-layout [table]="service.getTable(items)" [items]="items" [page]="page" [count]="count" (onChangePage)="onChangePage($event)">
      <li *ngFor="let item of items" [ngClass]="listItemClasses()">
        <app-list-item [item]="item" (onDelete)="onDelete(item.getId())">

          <div class="col-sm">
            {{ item.persona.getLabel() }}
          </div>
          <div class="col-sm">
            {{ item.ruolo.getLabel() }}
          </div>
          <div class="col-sm-6">
            <app-entitaorganizzativa-label [entity]="item.entitaOrganizzativa"></app-entitaorganizzativa-label>
          </div>

        </app-list-item>
      </li>
    </app-list-layout>
  `
})
export class RuoloPersonaListComponent extends CommonListComponent<RuoloPersona> implements OnInit {

  public entitaOrganizzativaBuilder = JsonBaseBuilder.jsonToEntitaOrganizzativa;
  public entitaOrganizzativaSelect2 = Select2Template.entitaOrganizzativa;

  public items: RuoloPersona[] = [];
  public ruoli: Ruolo[];

  public constructor(public service: RuoloPersonaService,
                     protected route: ActivatedRoute,
                     protected ruoloService: RuoloService,
                     protected entitaOrganizzativaService: EntitaOrganizzativaService) {
    super(service, route);
    this.ruoloService.getAll().subscribe((items) => {
      this.ruoli = items;
    });
  }

  public setItems(items: RuoloPersona[]) {
    this.items = items;
  }

  public buildFilterForm(): FormGroup {
    const fg = new FormGroup({
      ruolo: new FormControl(null),
      entitaorganizzativa: new FormControl(null),
      data: new FormControl(new Date()),
    });

    // fg.controls['data'].valueChanges.subscribe( () => {
    //     this.tipoService.getAll({'data': fg.controls['data'].value}).subscribe((items) => {
    //       this.tipiassegnazioneruolopersona = items;
    //     });
    //   }
    // );
    return fg;
  }

}
