import {Component, OnInit, TemplateRef} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {EntitaLocaleService} from './entitalocale.service';
import {EntitaLocale} from './entitalocale.model';
import {CommonEditComponent} from '../../common/common-edit.component';
import 'rxjs/add/observable/timer';
import {TipoEntitaLocaleService} from '../../+configurazione/tipoentitalocale/tipoentitalocale.service';
import {TipoEntitaLocale} from '../../+configurazione/tipoentitalocale/tipoentitalocale.model';

declare var $: any;   // not required

@Component({
  selector: 'app-entitalocale-edit',
  template: `
    <!-- Header -->
    <!--<app-edit-header-layout [entity]="entity" [translationPrefix]="'entitalocale'"></app-edit-header-layout>-->

    <alert type="info">
      {{ 'entitalocale.create.info' | translate }} <strong>{{ 'entitalocale' | translate }}</strong>. <br>
      Indirizzo non presente?<button class="btn btn-sm btn-link" (click)="openModal()"><em>Crea nuovo indirizzo</em></button>
    </alert>

    <!-- Form -->
    <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">

      <app-control-select-model
        [label]="'Tipo'"
        [items]="tipi"
        formControlName="tipo"
        [appendText]="'*'" [ttipAppend]="'required' | translate"
      >
      </app-control-select-model>

      <app-control-select-model
        [label]="'indirizzoPrincipale'"
        [path]="'/geo/v1/indirizzo/select2'"
        formControlName="indirizzoPrincipale"
        [allowClear]="true"
        [placeholder]="'Seleziona indirizzo principale'"
      >
      </app-control-select-model>

      <app-control-select-model
        [multiple]="true"
        [label]="'altriIndirizzi'"
        [path]="'/geo/v1/indirizzo/select2'"
        formControlName="altriIndirizzi"
        [allowClear]="true"
        [placeholder]="'Seleziona altro indirizzo secondario'"
      >
      </app-control-select-model>

      <app-control-text formControlName="descr" [focus]="true"></app-control-text>

      <app-control-text formControlName="codiceIstat"
                        [append]="'info'" [ttipAppend]="'codiceIstat.info' | translate"
      ></app-control-text>

      <app-control-datepicker [label]="'iniziovalidita'" formControlName="inizioValidita"></app-control-datepicker>

      <app-control-datepicker [label]="'finevalidita'" formControlName="fineValidita"></app-control-datepicker>

      <app-button-crud [valid]="form.valid" [backRoute]="getBack()" [entity]="entity" (delete)="onDelete()"></app-button-crud>

    </form>

    <!-- Modal -->
    <div id="indirizzoModal" class="modal fade"
         tabindex="-1" role="dialog" aria-labelledby="exampleModalCenterTitle" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered modal-lg" role="document">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="exampleModalLongTitle">Nuovo Indirizzo</h5>
            <button type="button" class="close" data-dismiss="modal" aria-label="Close">
              <span aria-hidden="true">&times;</span>
            </button>
          </div>
          <div class="modal-body">

            <alert type="warning">
              Per inserire un indirizzo non ancora presente su ACE, consultare lo stradario e completarlo con le eventuali
              informazioni mancanti.
            </alert>

            <!-- Form -->
            <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">
              
            <app-control-select-model
              [label]="'Tipo'"
              [items]="tipi"
              formControlName="tipo"
              [appendText]="'*'" [ttipAppend]="'required' | translate"
            >
            </app-control-select-model>
            

          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-dismiss="modal">Close</button>
            <button type="button" class="btn btn-primary">Save changes</button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class EntitaLocaleEditComponent extends CommonEditComponent<EntitaLocale> implements OnInit {

  public entity: EntitaLocale;

  public tipi: TipoEntitaLocale[];

  public constructor(protected service: EntitaLocaleService,
                     protected tipoService: TipoEntitaLocaleService,
                     protected router: Router,
                     protected route: ActivatedRoute) {
    super(service, router, route);
  }

  public setEntity(entity: EntitaLocale) {
    this.entity = entity;
  }

  public buildUpdateForm(id: number, entity: EntitaLocale) {
    this.tipoService.getAll().subscribe( (result) => {
      this.tipi = result;
      this.form = new FormGroup({
        id: new FormControl(id),
        descr: new FormControl(entity.descr),
        tipo: new FormControl(entity.tipo),
        indirizzoPrincipale: new FormControl(entity.getIndirizzoPrincipale()),
        altriIndirizzi: new FormControl(entity.getAltriIndirizzi()),
        codiceIstat: new FormControl(entity.codiceIstat),
        inizioValidita: new FormControl(entity.getInizio()),
        fineValidita: new FormControl(entity.getFine())
      });
    });
  }

  public buildCreateForm() {
    this.tipoService.getAll().subscribe( (result) => {
      this.tipi = result;
      this.form = new FormGroup({
        descr: new FormControl(null),
        tipo: new FormControl(result[0]),
        indirizzoPrincipale: new FormControl(null),
        altriIndirizzi: new FormControl(null),
        codiceIstat: new FormControl(null),
        inizioValidita: new FormControl(null),
        fineValidita: new FormControl(null),
      });
    });
  }

  public buildInstance(): EntitaLocale {
   const entitaLocale = new EntitaLocale(this.form.value.id,
      this.form.value.descr,
      this.form.value.tipo,
      this.form.value.codiceIstat,
      this.form.value.inizioValidita,
      this.form.value.fineValidita,
      null,
      this.form.value.entitaOrganizzative
    );

    entitaLocale['indirizzoPrincipale'] = this.form.value.indirizzoPrincipale;
    entitaLocale['altriIndirizzi'] = this.form.value.altriIndirizzi;
    return entitaLocale;
  }

  openModal() {
    $('#indirizzoModal').modal();
  }


}
