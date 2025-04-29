import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {FasciaEntitaOrganizzativaService} from './fasciaentitaorganizzativa.service';
import {FasciaEntitaOrganizzativa} from './fasciaentitaorganizzativa.model';
import {CommonEditComponent} from '../../common/controller/common-edit.component';

import {Select2Template} from '../../common/template/select2-template';
import {Fascia} from '../../+configurazione/fascia/fascia.model';
import {FasciaService} from '../../+configurazione/fascia/fascia.service';
import {EntitaOrganizzativaService} from '../entitaorganizzativa/entitaorganizzativa.service';
import {JsonBaseBuilder} from '../../common/builder/json-base-builder';

@Component({
    selector: 'app-fasciaentitaorganizzativa-edit',
    template: `

    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <app-layout-wait [loaded]="isLoaded()"></app-layout-wait>
    <div *ngIf="isLoaded()">

      <!-- Header -->
      <app-edit-header-layout [form]="form" [entity]="entity" [translationPrefix]="'fasciaentitaorganizzativa'"></app-edit-header-layout>

      <!-- Form -->
      <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">

        <app-control-select-model
          [label]="'Fascia'"
          [items]="fasce"
          [allowClear]="true"
          [appendText]="'*'"
          [ttipAppend]="'required' | translate"
          [placeholder]="'Seleziona fascia di appartenenza'"
          formControlName="fascia"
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

        <app-control-datepicker formControlName="inizioValidita"
                                [appendText]="'*'"
                                [ttipAppend]="'required' | translate"
        ></app-control-datepicker>

        <app-control-datepicker formControlName="fineValidita"></app-control-datepicker>

        <app-button-crud [valid]="form.valid" [backRoute]="getBack()" [entity]="entity" (delete)="onDelete()"></app-button-crud>

      </form>

    </div>

  `,
    standalone: false
})
export class FasciaEntitaOrganizzativaEditComponent extends CommonEditComponent<FasciaEntitaOrganizzativa> implements OnInit {

  public entity: FasciaEntitaOrganizzativa;
  public fasce: Fascia[];

  public entitaOrganizzativaTemplate = Select2Template.entitaOrganizzativa;
  public entitaOrganizzativaBuilder = JsonBaseBuilder.jsonToEntitaOrganizzativa;
  public fasciaBuilder = JsonBaseBuilder.jsonToFascia;
  public fasciaTemplate = Select2Template.persona;

  public constructor(protected service: FasciaEntitaOrganizzativaService,
                     protected entitaOrganizzativaService: EntitaOrganizzativaService,
                     protected fasciaService: FasciaService,
                     protected router: Router,
                     protected route: ActivatedRoute) {
    super(service, router, route);
  }

  public setEntity(entity: FasciaEntitaOrganizzativa) {
    this.entity = entity;
  }

  public buildUpdateForm(id: number, entity: FasciaEntitaOrganizzativa) {
    this.fasciaService.getAll().subscribe((result) => {
      this.fasce = result;
      this.form = new FormGroup({
            id: new FormControl(id),
            fascia: new FormControl(entity.fascia, [Validators.required]),
            entitaorganizzativa: new FormControl(entity.entitaOrganizzativa, [Validators.required]),
            inizioValidita: new FormControl(entity.getInizio(), [Validators.required]),
            fineValidita: new FormControl(entity.getFine()),
      });
    });
  }

  public buildCreateForm() {
    this.fasciaService.getAll().subscribe((result) => {
      this.fasce = result;
      this.form = new FormGroup({
            id: new FormControl(''),
            fascia: new FormControl(null, [Validators.required]),
            entitaorganizzativa: new FormControl(null, [Validators.required]),
            inizioValidita: new FormControl(null, [Validators.required]),
            fineValidita: new FormControl('')
      });
    });
  }

  public buildInstance(): FasciaEntitaOrganizzativa {
    return new FasciaEntitaOrganizzativa(this.form.value.id,
      this.form.value.fascia,
      this.form.value.entitaorganizzativa,
      this.form.value.inizioValidita,
      this.form.value.fineValidita
    );
  }

}
