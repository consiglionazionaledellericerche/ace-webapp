import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {RuoloUtenteService} from './ruoloutente.service';
import {RuoloUtente} from './ruoloutente.model';
import {CommonEditComponent} from '../../common/controller/common-edit.component';
import 'rxjs/add/observable/timer';
import {EntitaOrganizzativaService} from '../../+anagrafica/entitaorganizzativa/entitaorganizzativa.service';
import {PersonaService} from '../../+anagrafica/persona/persona.service';
import {RuoloService} from '../ruolo/ruolo.service';
import {Ruolo} from '../ruolo/ruolo.model';
import {Select2Template} from '../../common/template/select2-template';
import {JsonBaseBuilder} from '../../common/builder/json-base-builder';
import {UtenteService} from '../utente/utente.service';

@Component({
  selector: 'app-ruoloutente-edit',
  template: `

    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Header -->
    <app-edit-header-layout [entity]="entity" [translationPrefix]="'ruoloutente'"></app-edit-header-layout>

    <app-form-validation-error-layout [form]="form"></app-form-validation-error-layout>

    <!-- Form -->
    <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">

      <app-control-select-model
        [path]="utenteService.getSelect2Mapping()"
        [baseBuilder]="utenteBuilder"
        [template]="utenteSelect2"
        [appendText]="'*'"
        [placeholder]="'Seleziona un utente'"
        [ttipAppend]="'required' | translate"
        formControlName="utente"
      >
      </app-control-select-model>

      <app-control-select-model
                [items]="ruoli"
                [appendText]="'*'"
                [ttipAppend]="'required' | translate"
                formControlName="ruolo"
      >
      </app-control-select-model>

      <app-control-select-model
                [path]="entitaOrganizzativaService.getSelect2Mapping()"
                [template]="entitaOrganizzativaSelect2"
                [baseBuilder]="entitaOrganizzativaBuilder"
                [appendText]="'*'"
                [placeholder]="'Seleziona entita organizzativa'"
                [ttipAppend]="'required' | translate"
                formControlName="entitaorganizzativa"
      >
      </app-control-select-model>

      <app-control-text formControlName="provvedimento"></app-control-text>

      <app-control-text formControlName="note"></app-control-text>

      <app-control-datepicker [label]="'inizioValidita'" formControlName="inizioValidita"></app-control-datepicker>

      <app-control-datepicker formControlName="fineValidita"></app-control-datepicker>

      <app-control-checkbox formControlName="admin" [label]="'admin'"></app-control-checkbox>

      <app-button-crud [valid]="form.valid" [backRoute]="getBack()" [entity]="entity" (delete)="onDelete()"></app-button-crud>

    </form>
  `
})
export class RuoloUtenteEditComponent extends CommonEditComponent<RuoloUtente> implements OnInit {

  public utenteBuilder = JsonBaseBuilder.jsonToUtente;
  public utenteSelect2 = Select2Template.utente;
  public entitaOrganizzativaBuilder = JsonBaseBuilder.jsonToEntitaOrganizzativa;
  public entitaOrganizzativaSelect2 = Select2Template.entitaOrganizzativa;

  public entity: RuoloUtente;

  public ruoli: Ruolo[];

  public constructor(protected service: RuoloUtenteService,
                     protected ruoloService: RuoloService,
                     protected utenteService: UtenteService,
                     protected entitaOrganizzativaService: EntitaOrganizzativaService,
                     protected router: Router,
                     protected route: ActivatedRoute) {
    super(service, router, route);
  }

  public setEntity(entity: RuoloUtente) {
    this.entity = entity;
  }

  public buildUpdateForm(id: number, entity: RuoloUtente) {
      this.ruoloService.getAll().subscribe( (result2) => {
        this.ruoli = result2;
          this.form = new FormGroup({
            id: new FormControl(id),
            utente: new FormControl(entity.utente),
            ruolo: new FormControl(entity.ruolo),
            entitaorganizzativa: new FormControl(entity.entitaOrganizzativa),
            note: new FormControl(entity.note),
            provvedimento: new FormControl(entity.provvedimento),
            admin: new FormControl(entity.admin),
            inizioValidita: new FormControl(entity.getInizio()),
            fineValidita: new FormControl(entity.getFine()),
      });
    });
  }

  public buildCreateForm() {
      this.ruoloService.getAll().subscribe( (result2) => {
        this.ruoli = result2;
          this.form = new FormGroup({
            utente: new FormControl(null),
            ruolo: new FormControl(this.ruoli[0]),
            entitaorganizzativa: new FormControl(null),
            note: new FormControl(''),
            provvedimento: new FormControl(''),
            admin: new FormControl(false),
            inizioValidita: new FormControl(''),
            fineValidita: new FormControl('')
      });
    });
  }

  public buildInstance(): RuoloUtente {
    return new RuoloUtente(this.form.value.id,
      this.form.value.utente,
      this.form.value.ruolo,
      this.form.value.entitaorganizzativa,
      this.form.value.note,
      this.form.value.provvedimento,
      this.form.value.admin,
      this.form.value.inizioValidita,
      this.form.value.fineValidita
    );
  }

}
