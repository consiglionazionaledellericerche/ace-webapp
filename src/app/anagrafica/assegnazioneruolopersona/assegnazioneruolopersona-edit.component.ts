import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {AssegnazioneRuoloPersonaService} from './assegnazioneruolopersona.service';
import {AssegnazioneRuoloPersona} from './assegnazioneruolopersona.model';
import {CommonEditComponent} from '../../common/common-edit.component';
import 'rxjs/add/observable/timer';
import {EntitaOrganizzativa} from '../entitaorganizzativa/entitaorganizzativa.model';
import {EntitaOrganizzativaService} from '../entitaorganizzativa/entitaorganizzativa.service';
import {PersonaService} from '../persona/persona.service';
import {RuoloService} from '../../configurazione/ruolo/ruolo.service';
import {Ruolo} from '../../configurazione/ruolo/ruolo.model';
import {Persona} from '../persona/persona.model';

@Component({
  selector: 'app-assegnazioneruolopersona-edit',
  template: `
    <!-- Header -->
    <app-edit-header-layout [entity]="entity" [translationPrefix]="'assegnazioneruolopersona'"></app-edit-header-layout>

    <!-- Form -->
    <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">

      <app-control-select-model
        [items]="persone"
        [minWidth]="'314px'"
        [appendText]="'*'"
        [ttipAppend]="'required' | translate"
        formControlName="persona"
      >
      </app-control-select-model>

        <app-control-select-model
                [items]="ruoli"
                [minWidth]="'314px'"
                [appendText]="'*'"
                [ttipAppend]="'required' | translate"
                formControlName="ruolo"
        >
        </app-control-select-model>

        <app-control-select-model
                [items]="entitaorganizzative"
                [minWidth]="'314px'"
                [appendText]="'*'"
                [allowClear]="true"
                [placeholder]="'Tutte le entita'"
                [ttipAppend]="'required' | translate"
                formControlName="entitaorganizzativa"
        >
        </app-control-select-model>

      <app-control-text formControlName="provvedimento"></app-control-text>

      <app-control-text formControlName="note"></app-control-text>

      <app-control-datepicker [label]="'iniziovalidita'" formControlName="iniziovalidita"></app-control-datepicker>

      <app-control-datepicker [label]="'finevalidita'" formControlName="finevalidita"></app-control-datepicker>

      <app-control-checkbox formControlName="admin" [label]="'admin'"></app-control-checkbox>

      <app-button-crud [valid]="form.valid" [backRoute]="getBack()" [entity]="entity" (delete)="onDelete()"></app-button-crud>

    </form>
  `
})
export class AssegnazioneRuoloPersonaEditComponent extends CommonEditComponent<AssegnazioneRuoloPersona> implements OnInit {

  public entity: AssegnazioneRuoloPersona;

  public entitaorganizzative: EntitaOrganizzativa[];

  public ruoli: Ruolo[];

  public persone: Persona[];

  public constructor(protected service: AssegnazioneRuoloPersonaService,
                     protected personaService: PersonaService,
                     protected ruoloService: RuoloService,
                     protected entitaOrganizzativaService: EntitaOrganizzativaService,
                     protected router: Router,
                     protected route: ActivatedRoute) {
    super(service, router, route);
  }

  public setEntity(entity: AssegnazioneRuoloPersona) {
    this.entity = entity;
  }

  public buildUpdateForm(id: number, entity: AssegnazioneRuoloPersona) {
    this.entitaOrganizzativaService.getAll().subscribe( (result) => {
      this.entitaorganizzative = result;
      this.ruoloService.getAll().subscribe( (result2) => {
        this.ruoli = result2;
        this.personaService.getAll().subscribe( (result3) => {
          this.persone = result3;
          this.form = new FormGroup({
            id: new FormControl(id),
            persona: new FormControl(entity.persona),
            ruolo: new FormControl(entity.ruolo),
            entitaorganizzativa: new FormControl(entity.entitaOrganizzativa),
            note: new FormControl(entity.note),
            provvedimento: new FormControl(entity.provvedimento),
            admin: new FormControl(entity.admin),
            iniziovalidita: new FormControl(entity.getInizio()),
            finevalidita: new FormControl(entity.getFine()),
          });
        });
      });
    });
  }

  public buildCreateForm() {
    this.entitaOrganizzativaService.getAll().subscribe( (result) => {
      this.entitaorganizzative = result;
      this.ruoloService.getAll().subscribe( (result2) => {
        this.ruoli = result2;
        this.personaService.getAll().subscribe( (result3) => {
          this.persone = result3;
          this.form = new FormGroup({
            id: new FormControl(''),
            persona: new FormControl(this.persone[0]),
            ruolo: new FormControl(this.ruoli[0]),
            entitaorganizzativa: new FormControl(this.entitaorganizzative[0]),
            note: new FormControl(''),
            provvedimento: new FormControl(''),
            admin: new FormControl(false),
            iniziovalidita: new FormControl(''),
            finevalidita: new FormControl('')
          });
        });
      });
    });
  }

  public buildInstance(): AssegnazioneRuoloPersona {
    return new AssegnazioneRuoloPersona(this.form.value.id,
      this.form.value.persona,
      this.form.value.ruolo,
      this.form.value.entitaorganizzativa,
      this.form.value.note,
      this.form.value.provvedimento,
      this.form.value.admin,
      this.form.value.iniziovalidita,
      this.form.value.finevalidita
    );
  }

}
