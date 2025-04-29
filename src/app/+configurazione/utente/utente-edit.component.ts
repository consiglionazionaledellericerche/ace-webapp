import {Component, Injector, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {UtenteService} from './utente.service';
import {Utente} from './utente.model';
import {CommonEditComponent} from '../../common/controller/common-edit.component';

import {UniqueFieldValidator} from '../../common/validation/uniquefield-validator.model';
import {Select2Template} from '../../common/template/select2-template';
import {JsonBaseBuilder} from '../../common/builder/json-base-builder';
import {PersonaService} from '../../+anagrafica/persona/persona.service';

@Component({
    selector: 'app-utente-edit',
    template: `

    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Header -->
    <app-edit-header-layout [form]="form" [entity]="entity" [translationPrefix]="'utente'"></app-edit-header-layout>

    <!-- Form -->
    <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">

      <app-control-text formControlName="username" [focus]="true"></app-control-text>

      <app-control-text formControlName="email"></app-control-text>

      <app-control-datepicker [label]="'scadAccount'" formControlName="scadAccount"></app-control-datepicker>

      <app-control-checkbox formControlName="inattivo"
                            [label]="'inattivo'"></app-control-checkbox>

      <app-control-select-model
        [label]="'persona'"
        [path]="personaService.getSelect2Mapping()"
        [baseBuilder]="personaBuilder"
        [template]="personaSelect2"
        formControlName="persona"
        [allowClear]="true"
        [placeholder]="'Nessuna persona associata'"
      >
      </app-control-select-model>

      <app-button-crud [valid]="form.valid" [backRoute]="getBack()" [entity]="entity" (delete)="onDelete()"></app-button-crud>

    </form>

  `,
    standalone: false
})
export class UtenteEditComponent extends CommonEditComponent<Utente> implements OnInit {

  public personaSelect2 = Select2Template.persona;
  public personaBuilder = JsonBaseBuilder.jsonToPersona;

  public entity: Utente;

  public constructor(protected service: UtenteService,
                     protected router: Router,
                     protected route: ActivatedRoute,
                     public personaService: PersonaService,
                     private injector: Injector) {
    super(service, router, route);
  }

  public setEntity(entity: Utente) {
    this.entity = entity;
  }

  public buildUpdateForm(id: number, entity: Utente) {

    const usernameUnique = new UniqueFieldValidator(this.injector, this.entity, UtenteService, 'existingUsername');
    const emailUnique = new UniqueFieldValidator(this.injector, this.entity, UtenteService, 'existingEmail');

    this.form = new FormGroup({
      id: new FormControl(id),
      username: new FormControl(entity.username, [Validators.required], [usernameUnique.validator.bind(usernameUnique)]),
      email: new FormControl(entity.email, [], [emailUnique.validator.bind(emailUnique)]),
      scadAccount: new FormControl(entity.scadAccount),
      inattivo: new FormControl(entity.inattivo),
      persona: new FormControl(entity.persona)
    });
  }

  public buildCreateForm() {

    const usernameUnique = new UniqueFieldValidator(this.injector, this.entity, UtenteService, 'existingUsername');
    const emailUnique = new UniqueFieldValidator(this.injector, this.entity, UtenteService, 'existingEmail');

    this.form = new FormGroup({
      username: new FormControl(null, [Validators.required], [usernameUnique.validator.bind(usernameUnique)]),
      email: new FormControl(null, [], [emailUnique.validator.bind(emailUnique)]),
      scadAccount: new FormControl(null),
      inattivo: new FormControl(false),
      persona: new FormControl(null)
    });
  }

  public buildInstance(): Utente {
    return new Utente(this.form.value.id,
      this.form.value.username,
      this.form.value.email,
      this.form.value.scadAccount,
      this.form.value.ultimoAccesso,
      this.form.value.indirizzoUltimoAccesso,
      this.form.value.inattivo,
      this.form.value.persona);
  }

}
