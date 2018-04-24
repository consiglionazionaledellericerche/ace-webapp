import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {CommonListComponent} from '../../common/controller/common-list.component';
import {ActivatedRoute} from '@angular/router';
import {FormControl, FormGroup} from '@angular/forms';
import {PersonaEntitaOrganizzativa} from './personaentitaorganizzativa.model';
import {PersonaEntitaOrganizzativaService} from './personaentitaorganizzativa.service';
import {Select2Template} from '../../common/template/select2-template';
import {PersonaService} from '../persona/persona.service';
import {EntitaOrganizzativaService} from '../entitaorganizzativa/entitaorganizzativa.service';
import {JsonBaseBuilder} from '../../common/builder/json-base-builder';
import {NavigationService} from '../../core/navigation.service';

@Component({
  selector: 'app-personaentitaorganizzativa',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template:
  `
    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Title -->
    <app-layout-title [title]="'personaentitaorganizzativa.list'"></app-layout-title>

    <!-- Header : filtro e tasto new -->
    <app-list-header-layout>
        <form *ngIf="filterForm" class="form-inline clearfix" [formGroup]="filterForm">

          <app-control-select-model
            [inline]="true"
            [noLabel]="true"
            [prepend]="'user'"
            [path]="personaService.getSelect2Mapping()"
            [template]="personaSelect2"
            [baseBuilder]="personaBuilder"
            [showValidation]="false"
            [allowClear]="true"
            [placeholder]="'Tutte le persone'"
            [ttip]="'persona'"
            formControlName="persona"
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
                                  [ttip]="'personaentitaorganizzativa.validita'"></app-control-datepicker>

          <app-button-new class="ml-auto" [route]="'create'"></app-button-new>

        </form>
    </app-list-header-layout>

    <!-- List -->
    <app-list-layout [table]="service.getTable(items)" [items]="items" [page]="getPage()"
                     [count]="count" (onChangePage)="onChangePage($event)">
      <li *ngFor="let item of items" [ngClass]="listItemClasses()">
        <app-list-item [item]="item" (onDelete)="onDelete(item.getId())">

          <div class="col-sm">
            {{ item.persona.getLabel() }}
          </div>
          <div class="col-sm-6">
            <app-entitaorganizzativa-label [entity]="item.entitaOrganizzativa"></app-entitaorganizzativa-label>
          </div>

        </app-list-item>
      </li>
    </app-list-layout>
  `
})
export class PersonaEntitaOrganizzativaListComponent extends CommonListComponent<PersonaEntitaOrganizzativa> implements OnInit {

  public items: PersonaEntitaOrganizzativa[] = [];

  public entitaOrganizzativaSelect2 = Select2Template.entitaOrganizzativa;
  public entitaOrganizzativaBuilder = JsonBaseBuilder.jsonToEntitaOrganizzativa;
  public personaSelect2 = Select2Template.persona;
  public personaBuilder = JsonBaseBuilder.jsonToPersona;

  public constructor(public service: PersonaEntitaOrganizzativaService,
                     protected personaService: PersonaService,
                     protected entitaOrganizzativaService: EntitaOrganizzativaService,
                     protected route: ActivatedRoute,
                     protected changeDetector: ChangeDetectorRef,
                     protected navigationService: NavigationService) {
    super(service, route, changeDetector, navigationService);
  }

  public setItems(items: PersonaEntitaOrganizzativa[]) {
    this.items = items;
  }

  public buildFilterForm(): FormGroup {
    return new FormGroup({
      persona: new FormControl(null),
      entitaorganizzativa: new FormControl(null),
      data: new FormControl(new Date()),
    });
  }

}
