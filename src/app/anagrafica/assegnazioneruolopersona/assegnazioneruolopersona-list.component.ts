import {Component, OnInit} from '@angular/core';
import {CommonListComponent} from '../../common/common-list.component';
import {ActivatedRoute} from '@angular/router';
import {FormControl, FormGroup} from '@angular/forms';
import {AssegnazioneRuoloPersona} from './assegnazioneruolopersona.model';
import {AssegnazioneRuoloPersonaService} from './assegnazioneruolopersona.service';
import {Ruolo} from '../../configurazione/ruolo/ruolo.model';
import {EntitaOrganizzativa} from '../entitaorganizzativa/entitaorganizzativa.model';
import {RuoloService} from '../../configurazione/ruolo/ruolo.service';
import {EntitaOrganizzativaService} from '../entitaorganizzativa/entitaorganizzativa.service';

@Component({
  selector: 'app-assegnazioneruolopersona',
  template:
  `
    <!-- Title -->
    <app-layout-title [title]="'assegnazioneruolopersona.list'"></app-layout-title>

    <!-- Header : filtro e tasto new -->
    <app-list-header-layout>
        <form *ngIf="filterForm" class="form-inline clearfix" [formGroup]="filterForm">

          <app-control-select-model
            [inline]="true"
            [noLabel]="true"
            [prepend]="'graduation-cap'"
            [items]="ruoli"
            [showValidation]="false"
            [minWidth]="'314px'"
            [allowClear]="true"
            [placeholder]="'Tutte i ruoli'"
            [ttip]="'entitaorganizzativa'"
            [ttip]="'ruolo'"
            formControlName="ruolo"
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
                                  [ttip]="'assegnazioneruolopersona.validita'"></app-control-datepicker>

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
export class AssegnazioneRuoloPersonaListComponent extends CommonListComponent<AssegnazioneRuoloPersona> implements OnInit {

  public items: AssegnazioneRuoloPersona[] = [];

  public ruoli: Ruolo[];

  public entitaorganizzative: EntitaOrganizzativa[];

  public constructor(protected service: AssegnazioneRuoloPersonaService, protected route: ActivatedRoute,
                     protected ruoloService: RuoloService,
                     protected entitaOrganizzativaService: EntitaOrganizzativaService) {
    super(service, route);
    this.ruoloService.getAll().subscribe((items) => {
      this.ruoli = items;
      this.entitaOrganizzativaService.getAll().subscribe( (items2) => {
        this.entitaorganizzative = items2;
      });
    });
  }

  public setItems(items: AssegnazioneRuoloPersona[]) {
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
