import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {PersonaEntitaOrganizzativaService} from './personaentitaorganizzativa.service';
import {PersonaEntitaOrganizzativa} from './personaentitaorganizzativa.model';
import {CommonEditComponent} from '../../common/common-edit.component';
import 'rxjs/add/observable/timer';
import {EntitaOrganizzativa} from '../entitaorganizzativa/entitaorganizzativa.model';
import {EntitaOrganizzativaService} from '../entitaorganizzativa/entitaorganizzativa.service';
import {PersonaService} from '../persona/persona.service';
import {Persona} from '../persona/persona.model';

@Component({
  selector: 'app-personaentitaorganizzativa-edit',
  template: `
    <!-- Header -->
    <app-edit-header-layout [entity]="entity" [translationPrefix]="'personaentitaorganizzativa'"></app-edit-header-layout>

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
                [items]="entitaorganizzative"
                [minWidth]="'314px'"
                [appendText]="'*'"
                [ttipAppend]="'required' | translate"
                formControlName="entitaorganizzativa"
        >
        </app-control-select-model>

      <app-control-text formControlName="provvedimento"></app-control-text>

      <app-control-text formControlName="note"></app-control-text>

      <app-control-datepicker [label]="'iniziovalidita'" formControlName="iniziovalidita"
                              [appendText]="'*'"
                              [ttipAppend]="'required' | translate"
      ></app-control-datepicker>

      <app-control-datepicker [label]="'finevalidita'" formControlName="finevalidita"></app-control-datepicker>

      <app-button-crud [valid]="form.valid" [backRoute]="getBack()" [entity]="entity" (delete)="onDelete()"></app-button-crud>

    </form>
  `
})
export class PersonaEntitaOrganizzativaEditComponent extends CommonEditComponent<PersonaEntitaOrganizzativa> implements OnInit {

  public entity: PersonaEntitaOrganizzativa;

  public entitaorganizzative: EntitaOrganizzativa[];

  public persone: Persona[];

  public constructor(protected service: PersonaEntitaOrganizzativaService,
                     protected personaService: PersonaService,
                     protected entitaOrganizzativaService: EntitaOrganizzativaService,
                     protected router: Router,
                     protected route: ActivatedRoute) {
    super(service, router, route);
  }

  public setEntity(entity: PersonaEntitaOrganizzativa) {
    this.entity = entity;
  }

  public buildUpdateForm(id: number, entity: PersonaEntitaOrganizzativa) {
    this.entitaOrganizzativaService.getAll().subscribe( (result) => {
      this.entitaorganizzative = result;
      this.personaService.getAll().subscribe( (result3) => {
          this.persone = result3;
          this.form = new FormGroup({
            id: new FormControl(id),
            persona: new FormControl(entity.persona),
            entitaorganizzativa: new FormControl(entity.entitaOrganizzativa),
            note: new FormControl(entity.note),
            provvedimento: new FormControl(entity.provvedimento),
            tiporelazione: new FormControl(entity.tipoRelazione),
            iniziovalidita: new FormControl(entity.getInizio(), [Validators.required]),
            finevalidita: new FormControl(entity.getFine()),
          });
        });
    });
  }

  public buildCreateForm() {
    this.entitaOrganizzativaService.getAll().subscribe( (result) => {
      this.entitaorganizzative = result;
      this.personaService.getAll().subscribe( (result3) => {
          this.persone = result3;
          this.form = new FormGroup({
            id: new FormControl(''),
            persona: new FormControl(this.persone[0]),
            entitaorganizzativa: new FormControl(this.entitaorganizzative[0]),
            note: new FormControl(''),
            provvedimento: new FormControl(''),
            tipoRelazione: new FormControl(null),
            iniziovalidita: new FormControl(null, [Validators.required]),
            finevalidita: new FormControl('')
          });
        });
    });
  }

  public buildInstance(): PersonaEntitaOrganizzativa {
    return new PersonaEntitaOrganizzativa(this.form.value.id,
      this.form.value.persona,
      this.form.value.entitaorganizzativa,
      this.form.value.note,
      this.form.value.provvedimento,
      this.form.value.tipoRelazione,
      this.form.value.iniziovalidita,
      this.form.value.finevalidita
    );
  }

}
