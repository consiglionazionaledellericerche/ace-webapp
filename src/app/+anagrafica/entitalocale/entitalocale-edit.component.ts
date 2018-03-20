import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {EntitaLocaleService} from './entitalocale.service';
import {EntitaLocale} from './entitalocale.model';
import {CommonEditComponent} from '../../common/common-edit.component';
import 'rxjs/add/observable/timer';
import {TipoEntitaLocaleService} from '../../+configurazione/tipoentitalocale/tipoentitalocale.service';
import {TipoEntitaLocale} from '../../+configurazione/tipoentitalocale/tipoentitalocale.model';
import {BsModalRef, BsModalService} from 'ngx-bootstrap';
import {GeoIndirizzoCreateComponent} from '../../+geo/geoindirizzo/geo-indirizzo-create.component';
import {Subject} from 'rxjs/Subject';
import {EntitaOrganizzativaService} from '../entitaorganizzativa/entitaorganizzativa.service';
import {Select2Template} from '../../common/select2-template';
import {JsonBaseBuilder} from '../../common/json-base-builder';

@Component({
  selector: 'app-entitalocale-edit',
  template: `
    <!-- Header -->
    <app-edit-header-layout [entity]="entity" [translationPrefix]="'entitalocale'"></app-edit-header-layout>

    <!-- Form -->
    <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">

      <app-control-select-model
        [label]="'Tipo'"
        [items]="tipi"
        formControlName="tipo"
        [appendText]="'*'" [ttipAppend]="'required' | translate"
      >
      </app-control-select-model>

      <app-control-button-event
      formControlName="indirizzoPrincipale"
      [placeholder]="'Nessun indirizzo principale selezionato'"
      (buttonClick)="selezionaIndirizzoPrincipale()"
      [template]="indirizzoTemplate"
      >
      </app-control-button-event>

      <app-control-button-event
      [multiple]="true"
      formControlName="altriIndirizzi"
      [placeholder]="'Nessun indirizzo secondario selezionato'"
      (buttonClick)="selezionaAltriIndirizzi()"
      [template]="indirizzoTemplate"
      >
      </app-control-button-event>

      <app-control-text formControlName="descr" [focus]="true"></app-control-text>

      <app-control-text formControlName="codiceIstat"
      [append]="'info'" [ttipAppend]="'codiceIstat.info' | translate"
      ></app-control-text>

      <app-control-select-model
        [path]="entitaOrganizzativaService.getSelect2Mapping()"
        [multiple]="true"
        formControlName="entitaOrganizzative"
        [placeholder]="'Nessun entita organizzativa associata'"
        [template]="entitaOrganizzativaTemplate"
        [baseBuilder]="entitaOrganizzativaBuilder"
      >
      </app-control-select-model>

      <app-control-datepicker [label]="'iniziovalidita'" formControlName="inizioValidita"></app-control-datepicker>

      <app-control-datepicker [label]="'finevalidita'" formControlName="fineValidita"></app-control-datepicker>

      <app-button-crud [valid]="form.valid" [backRoute]="getBack()" [entity]="entity" (delete)="onDelete()"></app-button-crud>

    </form>
  `
})
export class EntitaLocaleEditComponent extends CommonEditComponent<EntitaLocale> implements OnInit, OnDestroy {

  public indirizzoTemplate = Select2Template.stradario;
  public entitaOrganizzativaTemplate = Select2Template.entitaOrganizzativa;
  public entitaOrganizzativaBuilder = JsonBaseBuilder.jsonToEntitaOrganizzativa;

  public entity: EntitaLocale;

  public tipi: TipoEntitaLocale[];

  indirizzoModalRef: BsModalRef;

  public onIndirizzoPrincipale = new Subject<any>();

  public onAltriIndirizzi = new Subject<any>();

  public constructor(protected service: EntitaLocaleService,
                     protected tipoService: TipoEntitaLocaleService,
                     protected entitaOrganizzativaService: EntitaOrganizzativaService,
                     protected router: Router,
                     protected route: ActivatedRoute,
                     private modalService: BsModalService
  ) {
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
        entitaOrganizzative: new FormControl(entity.entitaOrganizzative),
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
        altriIndirizzi: new FormControl([]),
        entitaOrganizzative: new FormControl([]),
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

  public selezionaIndirizzoPrincipale() {

    this.openModal(this.onIndirizzoPrincipale);

    this.onIndirizzoPrincipale.subscribe( value => {
      this.form.patchValue({'indirizzoPrincipale': value});
    });
  }

  public selezionaAltriIndirizzi() {

    this.openModal(this.onAltriIndirizzi);

    this.onAltriIndirizzi.subscribe( value => {
      const a = [];
      let present = false;
      this.form.value.altriIndirizzi.forEach(i => {
        a.push(i);
        present = present ? true : i.getId() === value.getId();
      });
      if (!present) {
        a.push(value);
      }
      this.form.patchValue({'altriIndirizzi': a});
    });
  }

  private openModal(subject) {
    const config = {
      ignoreBackdropClick: true,
      class: 'modal-dialog-centered modal-lg'
    };
    this.indirizzoModalRef = this.modalService.show(GeoIndirizzoCreateComponent, config);
    this.indirizzoModalRef.content.subject = subject;
  }

  ngOnDestroy() {
    this.onAltriIndirizzi.unsubscribe();
    this.onIndirizzoPrincipale.unsubscribe();
  }

}
