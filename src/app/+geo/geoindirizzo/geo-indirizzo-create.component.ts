import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {CommonEditComponent} from '../../common/common-edit.component';
import 'rxjs/add/observable/timer';
import {GeoIndirizzo} from './geo-indirizzo.model';
import {GeoIndirizzoService} from './geo-indirizzo.service';
import {BsModalRef} from 'ngx-bootstrap';
import {GeoComuneService} from '../geocomune/geo-comune.service';
import {GeoCapService} from '../geocap/geo-cap.service';
import {GeoCap} from '../geocap/geo-cap.model';
import {GeoComune} from '../geocomune/geo-comune.model';
import {Subject} from 'rxjs/Subject';
import {JsonBaseBuilder} from '../../common/json-base-builder';
import {Select2Template} from '../../common/select2-template';

declare var $: any;   // not required

@Component({
  selector: 'app-geo-indirizzo-create',
  template: `
    <!--<div class="modal-header bg-success">-->
      <!--<h6 class="modal-title pull-left"> <i class="fa fa-map-marker"></i> Selezione indirizzo </h6>-->
      <!--<button type="button" class="close pull-right" aria-label="Close" (click)="indirizzoModalRef.hide()">-->
        <!--<span aria-hidden="true">&times;</span>-->
      <!--</button>-->
    <!--</div>-->
    <div class="modal-body">
      <alert type="info">
        Cerca l'indirizzo attraverso lo stradario.
      </alert>

      <form *ngIf="form" [formGroup]="stradarioForm" (ngSubmit)="onSubmit()">

        <app-control-select-model
          [label]="'Stradario'"
          [path]="'/geo/v1/indirizzo/select2'"
          formControlName="stradario"
          [placeholder]="'Consulta lo stradario'"
        >
        </app-control-select-model>

      </form>

      <alert type="info">
        Per crare un nuovo indirizzo fornire i campi richiesti obbligatori.
      </alert>

      <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">
        <app-control-text formControlName="denominazione"
                        [label]="'denominazione'"
                        [appendText]="'*'" [ttipAppend]="'required' | translate"
        ></app-control-text>

        <app-control-text formControlName="civico"
                          [label]="'civico'"
                          [appendText]="'*'" [ttipAppend]="'required' | translate"
        ></app-control-text>

        <app-control-text formControlName="localita"
                          [label]="'localita'"
        ></app-control-text>

        <app-control-select-model
          [label]="'comune'"
          [path]="comuneService.getSelect2Mapping()"
          formControlName="comune"
          [placeholder]="comune"
          [appendText]="'*'" [ttipAppend]="'required' | translate"
        >
        </app-control-select-model>

        <div *ngIf="caps">
          <app-control-select-model
            [label]="'cap'"
            [items]="caps"
            formControlName="cap"
            [appendText]="'*'" [ttipAppend]="'required' | translate"
          >
          </app-control-select-model>
        </div>

        <app-buttons-layout>

          <app-button-cancel (click)="indirizzoModalRef.hide()"></app-button-cancel>
          <app-button-save [disable]="!form.valid"></app-button-save>
        </app-buttons-layout>
      </form>

      <div *ngIf="geoIndirizzo">
        <div class="card text-darkgreen">
          <div class="card-body">
            <i class="fa fa-map"></i> {{ geoIndirizzo.dug }} {{ geoIndirizzo.denominazione }}<br>
            {{ geoIndirizzo.comune }} {{ geoIndirizzo.provincia }} <br>
            {{ geoIndirizzo.localita }}
          </div>
        </div>
      </div>

    </div>
    <!--<div class="modal-footer">-->
      <!--<button type="button" class="btn btn-default" (click)="indirizzoModalRef.hide()"> Close </button>-->
    <!--</div>-->


  `
})
export class GeoIndirizzoCreateComponent extends CommonEditComponent<GeoIndirizzo> implements OnInit {

  public entity: GeoIndirizzo;

  public stradarioForm;

  public comune: GeoComune;

  public caps: GeoCap[];

  public subject: Subject<any>;

  public geoIndirizzo;

  // public stradarioTemplate = Select2Template.stradario;

  public constructor(protected service: GeoIndirizzoService,
                     protected router: Router,
                     protected route: ActivatedRoute,
                     protected comuneService: GeoComuneService,
                     protected capService: GeoCapService,
                     private ref: ChangeDetectorRef,
                     public indirizzoModalRef: BsModalRef
  ) {
    super(service, router, route);
  }

  public setEntity(entity: GeoIndirizzo) {
    this.entity = entity;
  }

  public buildUpdateForm(id: number, entity: GeoIndirizzo) {}

  public buildCreateForm() {

    this.stradarioForm = new FormGroup({
      stradario: new FormControl(null)
    });

    this.form = new FormGroup({
      denominazione: new FormControl(null, [Validators.required]),
      civico: new FormControl(null, [Validators.required]),
      localita: new FormControl(null),
      comune: new FormControl(null, [Validators.required]),
      cap: new FormControl(null, [Validators.required])
    });

    this.patchForms();

  }

  /**
   * Quando cambia lo stradario devo popolare opportunamente i campi dell'indirizzo.
   * Quando cambia il comune devo aggiornare i cap */
  private patchForms() {
    this.stradarioForm.valueChanges.subscribe(val => {


      if (val.stradario && val.stradario.entity) {

        // se seleziono un indirizzo già esistente ritorno quello
        // TODO: il campo via sarebbe denominazione in ace, unico notNull nel geoindirizzo...
        // potenziale il dto della select2 per discriminare meglio.
        if (val.stradario.entity.via) {

          const geoIndirizzo = JsonBaseBuilder.jsonToGeoIndirizzo(val.stradario.entity);
          this.subject.next(geoIndirizzo);
          this.indirizzoModalRef.hide();
          return;
        }

        debugger;
        this.geoIndirizzo = val.stradario.entity;

        this.form.patchValue({
          denominazione: val.stradario.entity.dug + ' ' + val.stradario.entity.denominazione
        });

        // prelevo il comune e i suoi cap
       const codiceIstat = val.stradario.entity.codiceComune;
        this.comuneService.byCodiceIstat(codiceIstat).subscribe( c => {
          this.capService.getAll({codiceIstat: codiceIstat}).subscribe( items => {
            this.comune = c;
            console.log(this.comune);
            this.caps = items;
            console.log(this.caps);
            this.form.patchValue({comune: this.comune});
            this.form.patchValue({cap: this.caps[0]});
          });
        });
      }

    });

    this.form.valueChanges.subscribe(val => {

      if (val.comune && val.comune.entity) {
        if (!this.comune || this.comune.getId() !== val.comune.entity.getId()) {
          this.comune = val.comune.entity;
          this.capService.getAll({codiceIstat: this.comune.codiceIstat}).subscribe( items => {
            console.log(this.comune);
            this.caps = items;
            console.log(this.caps);
            // this.form.patchValue({comune: this.comune});
            this.form.patchValue({cap: this.caps[0]});
          });
        }
      }
    });
  }

  public buildInstance(): GeoIndirizzo {
    return new GeoIndirizzo(this.form.value.id,
      this.form.value.denominazione,
      this.form.value.civico,
      this.form.value.localita,
      this.form.value.comune,
      this.form.value.cap);
  }

  public onSuccess(value) {
    this.subject.next(value);
    this.indirizzoModalRef.hide();
    return null;
  }



}
