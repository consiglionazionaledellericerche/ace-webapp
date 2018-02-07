import {Component, OnInit} from '@angular/core';
import {CommonListComponent} from '../../common/common-list.component';
import {ActivatedRoute} from '@angular/router';
import {FormControl, FormGroup} from '@angular/forms';
import {PersonaEntitaOrganizzativa} from './personaentitaorganizzativa.model';
import {PersonaEntitaOrganizzativaService} from './personaentitaorganizzativa.service';
import {Ruolo} from '../../configurazione/ruolo/ruolo.model';
import {EntitaOrganizzativa} from '../entitaorganizzativa/entitaorganizzativa.model';
import {RuoloService} from '../../configurazione/ruolo/ruolo.service';
import {EntitaOrganizzativaService} from '../entitaorganizzativa/entitaorganizzativa.service';
import {Persona} from '../persona/persona.model';
import {PersonaService} from '../persona/persona.service';

@Component({
  selector: 'app-personaentitaorganizzativa',
  template:
  `
    <!-- Title -->
    <app-layout-title [title]="'personaentitaorganizzativa.list'"></app-layout-title>

    <!-- Header : filtro e tasto new -->
    <app-list-header-layout>
        <form *ngIf="filterForm" class="form-inline clearfix" [formGroup]="filterForm">

          <app-control-select-model
            [inline]="true"
            [noLabel]="true"
            [prepend]="'user'"
            [items]="persone"
            [showValidation]="false"
            [minWidth]="'314px'"
            [allowClear]="true"
            [placeholder]="'Tutte le persone'"
            [ttip]="'persona'"
            formControlName="persona"
          >
          </app-control-select-model>

          <app-control-select-model
                  [inline]="true"
                  [noLabel]="true"
                  [prepend]="'cube'"
                  [items]="entitaorganizzative"
                  [showValidation]="false"
                  [minWidth]="'314px'"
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
    <app-list-layout [items]="items" [page]="page" [count]="count" (onChangePage)="onChangePage($event)">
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

  public persone: Persona[];

  public entitaorganizzative: EntitaOrganizzativa[];

  public constructor(protected service: PersonaEntitaOrganizzativaService, protected route: ActivatedRoute,
                     protected personaService: PersonaService,
                     protected entitaOrganizzativaService: EntitaOrganizzativaService) {
    super(service, route);
    this.personaService.getAll().subscribe((items) => {
      this.persone = items;
      this.entitaOrganizzativaService.getAll().subscribe( (items2) => {
        this.entitaorganizzative = items2;
      });
    });
  }

  public setItems(items: PersonaEntitaOrganizzativa[]) {
    this.items = items;
  }

  public buildFilterForm(): FormGroup {
    const fg = new FormGroup({
      persona: new FormControl(null),
      entitaorganizzativa: new FormControl(null),
      data: new FormControl(new Date()),
    });

    // fg.controls['data'].valueChanges.subscribe( () => {
    //     this.tipoService.getAll({'data': fg.controls['data'].value}).subscribe((items) => {
    //       this.tipipersonaentitaorganizzativa = items;
    //     });
    //   }
    // );
    return fg;
  }

}
