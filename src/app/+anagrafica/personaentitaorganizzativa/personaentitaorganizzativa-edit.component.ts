import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {PersonaEntitaOrganizzativaService} from './personaentitaorganizzativa.service';
import {PersonaEntitaOrganizzativa} from './personaentitaorganizzativa.model';
import {CommonEditComponent} from '../../common/controller/common-edit.component';

import {Select2Template} from '../../common/template/select2-template';
import {TipoAppartenenza} from './tiporelazione.enum';
import {PersonaService} from '../persona/persona.service';
import {EntitaOrganizzativaService} from '../entitaorganizzativa/entitaorganizzativa.service';
import {JsonBaseBuilder} from '../../common/builder/json-base-builder';

@Component({
    selector: 'app-personaentitaorganizzativa-edit',
    template: `

    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs *ngIf="!isModal" [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <app-layout-wait [loaded]="isLoaded()"></app-layout-wait>
    <div *ngIf="isLoaded()">

      <!-- Header -->
      <app-edit-header-layout [isModal]="isModal" [form]="form" [entity]="entity" [translationPrefix]="'personaentitaorganizzativa'"></app-edit-header-layout>
      <app-body-layout [isModal]="isModal">

        <!-- Form -->
        <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">

          <app-control-select-model
            [path]="personaService.getSelect2Mapping()"
            [baseBuilder]="personaBuilder"
            [template]="personaTemplate"
            [placeholder]="'Seleziona persona'"
            [appendText]="'*'"
            [ttipAppend]="'required' | translate"
            formControlName="persona"
          >
          </app-control-select-model>

          <app-control-select-model
            [path]="entitaOrganizzativaService.getSelect2Mapping()"
            [template]="entitaOrganizzativaTemplate"
            [baseBuilder]="entitaOrganizzativaBuilder"
            [appendText]="'*'"
            [ttipAppend]="'required' | translate"
            [placeholder]="'Seleziona entita organizzativa'"
            formControlName="entitaorganizzativa"
          >
          </app-control-select-model>

          <app-control-select-model formControlName="tipoAppartenenza"
                                    [allowClear]="true"
                                    [placeholder]="'Seleziona tipo relazione'"
                                    [enums]="tipiAppartenenza"
          ></app-control-select-model>

          <app-control-text formControlName="provvedimento"></app-control-text>

          <app-control-text formControlName="note"></app-control-text>

          <app-control-datepicker formControlName="inizioValidita"
                                  [appendText]="'*'"
                                  [ttipAppend]="'required' | translate"
          ></app-control-datepicker>

          <app-control-datepicker formControlName="fineValidita"></app-control-datepicker>

        </form>
      </app-body-layout>
      <app-footer-layout [isModal]="isModal">
        <app-button-crud 
          [valid]="form.valid" 
          [backRoute]="getBack()" 
          [queryParams]="crudBackFragment()" 
          [entity]="entity" 
          [isModal]="isModal" 
          (delete)="onDelete()" 
          (save)="onSave($event)">
        </app-button-crud>
      </app-footer-layout>
    </div>

  `,
    standalone: false
})
export class PersonaEntitaOrganizzativaEditComponent extends CommonEditComponent<PersonaEntitaOrganizzativa> implements OnInit {

  public entity: PersonaEntitaOrganizzativa;

  public entitaOrganizzativaTemplate = Select2Template.entitaOrganizzativa;
  public entitaOrganizzativaBuilder = JsonBaseBuilder.jsonToEntitaOrganizzativa;
  public personaBuilder = JsonBaseBuilder.jsonToPersona;
  public personaTemplate = Select2Template.persona;

  public tipiAppartenenza = TipoAppartenenza.values();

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
          this.form = new FormGroup({
            id: new FormControl(id),
            persona: new FormControl(entity.persona),
            entitaorganizzativa: new FormControl(entity.entitaOrganizzativa),
            note: new FormControl(entity.note),
            provvedimento: new FormControl(entity.provvedimento),
            tipoAppartenenza: new FormControl(entity.tipoAppartenenza),
            inizioValidita: new FormControl(entity.getInizio(), [Validators.required]),
            fineValidita: new FormControl(entity.getFine()),
    });
  }

  public buildCreateForm() {
          this.form = new FormGroup({
            id: new FormControl(''),
            persona: new FormControl(null),
            entitaorganizzativa: new FormControl(null),
            note: new FormControl(''),
            provvedimento: new FormControl(''),
            tipoAppartenenza: new FormControl(null),
            inizioValidita: new FormControl(null, [Validators.required]),
            fineValidita: new FormControl('')
    });
  }

  public buildInstance(): PersonaEntitaOrganizzativa {
    return new PersonaEntitaOrganizzativa(this.form.value.id,
      this.form.value.persona,
      this.form.value.entitaorganizzativa,
      this.form.value.note,
      this.form.value.provvedimento,
      this.form.value.tipoAppartenenza,
      this.form.value.inizioValidita,
      this.form.value.fineValidita
    );
  }

}
