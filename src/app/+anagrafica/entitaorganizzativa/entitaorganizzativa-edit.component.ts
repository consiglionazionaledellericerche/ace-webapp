import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {EntitaOrganizzativaService} from './entitaorganizzativa.service';
import {EntitaOrganizzativa} from './entitaorganizzativa.model';
import {CommonEditComponent} from '../../common/controller/common-edit.component';
import 'rxjs/add/observable/timer';
import {TipoEntitaOrganizzativaService} from '../../+configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.service';
import {TipoEntitaOrganizzativa} from '../../+configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.model';

@Component({
  selector: 'app-entitaorganizzativa-edit',
  template: `

    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Header -->
    <app-edit-header-layout [form]="form" [entity]="entity" [translationPrefix]="'entitaorganizzativa'"></app-edit-header-layout>

    <!-- Form -->
    <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">

      <app-control-text formControlName="denominazione" [focus]="true"
                        [appendText]="'*'"
                        [ttipAppend]="'required' | translate"
      ></app-control-text>

      <app-control-text formControlName="denominazioneBreve"></app-control-text>

      <app-control-select-model
        [label]="'Tipo'"
        [items]="tipi"
        [appendText]="'*'"
        [ttipAppend]="'required' | translate"
        formControlName="tipo"
      >
      </app-control-select-model>

      <app-control-text formControlName="sigla"></app-control-text>

      <app-control-text formControlName="idnsip" [nullIfEmpty]="true"
                        [append]="'info'" [ttipAppend]="'nsip.info' | translate"
      ></app-control-text>

      <app-control-text formControlName="cdsuo" [nullIfEmpty]="true"
                        [append]="'info'" [ttipAppend]="'cdsuo.info' | translate"
      ></app-control-text>

      <app-control-text formControlName="carattere"></app-control-text>

      <div *ngIf="isCreate()">

        <app-control-datepicker [label]="'inizioValidita'" formControlName="inizioValidita"
                                [appendText]="'*'"
                                [ttipAppend]="'required' | translate"></app-control-datepicker>

        <app-control-datepicker [label]="'fineValidita'" formControlName="fineValidita"></app-control-datepicker>

      </div>

      <app-button-crud [valid]="form.valid" [fragment]="editBackFragment()"
                       [backRoute]="getBack()" [entity]="entity" (delete)="onDelete()">
      </app-button-crud>

    </form>

    <alert>
      <i class="fa fa-calendar"></i> Puoi modificare la validità dell'entità organizzativa attraverso questa apposita
      procedura
      <a href="#"> <em>Modifica Validità</em></a>
    </alert>

  `
})
export class EntitaOrganizzativaEditComponent extends CommonEditComponent<EntitaOrganizzativa> implements OnInit {

  public dataRif;

  public entity: EntitaOrganizzativa;

  public tipi: TipoEntitaOrganizzativa[];

  public back;

  public constructor(protected service: EntitaOrganizzativaService,
                     protected tipoService: TipoEntitaOrganizzativaService,
                     protected router: Router,
                     protected route: ActivatedRoute) {
    super(service, router, route);
  }

  public setEntity(entity: EntitaOrganizzativa) {
    this.entity = entity;
  }

  public buildUpdateForm(id: number, entity: EntitaOrganizzativa) {
    this.tipoService.getAll({'data': this.dataRif}).subscribe((result) => {
      this.tipi = result;
      this.form = new FormGroup({
        id: new FormControl(id),
        denominazione: new FormControl(entity.denominazione, [Validators.required]),
        denominazioneBreve: new FormControl(entity.denominazioneBreve),
        sigla: new FormControl(entity.sigla),
        idnsip: new FormControl(entity.idnsip, [Validators.minLength(6), Validators.maxLength(6)]),
        cdsuo: new FormControl(entity.cdsuo, [Validators.minLength(6), Validators.maxLength(6)]),
        // inizioValidita: new FormControl(entity.getInizio()),
        // fineValidita: new FormControl(entity.getFine()),
        carattere: new FormControl(entity.carattere),
        tipo: new FormControl(entity.tipo)
      });
    });
  }

  public buildCreateForm() {
    this.tipoService.getAll({'data': this.dataRif}).subscribe((result) => {
      this.tipi = result;
      this.form = new FormGroup({
        denominazione: new FormControl(null, [Validators.required]),
        denominazioneBreve: new FormControl(null),
        sigla: new FormControl(null),
        idnsip: new FormControl(null, [Validators.minLength(6), Validators.maxLength(6)]),
        cdsuo: new FormControl(null, [Validators.minLength(6), Validators.maxLength(6)]),
        inizioValidita: new FormControl(null, [Validators.required]),
        fineValidita: new FormControl(null),
        carattere: new FormControl(null),
        tipo: new FormControl(this.tipi[0])
      });
    });
  }

  public buildInstance(): EntitaOrganizzativa {
    return new EntitaOrganizzativa(this.form.value.id,
      this.form.value.denominazione,
      this.form.value.denominazioneBreve,
      this.form.value.sigla,
      this.form.value.idnsip,
      this.form.value.cdsuo,
      this.isCreate() ? this.form.value.inizioValidita : this.entity.inizioValidita,
      this.isCreate() ? this.form.value.fineValidita : this.entity.fineValidita,
      this.form.value.carattere,
      this.form.value.tipo,
      null
    );
  }

  public parseQueryParams(params) {
    this.dataRif = params['dataRif'];
    this.back = params['back'];
  }

  public editBackRoute() {
    if (+this.back === 1) {
      // in caso di back1 sono in /anagrafica/entitaorganizzativa/edit/1 e voglio andare in
      // /anagrafica/gerarchia-tree
      return '../../../gerarchia-tree';
    }
    return null;
  }

  public editBackFragment() {
    if (+this.back === 1) {
      // in caso di back1 voglio ritornare anche il fragment
      return '' + this.entity.getId();
    }
    return null;
  }
}
