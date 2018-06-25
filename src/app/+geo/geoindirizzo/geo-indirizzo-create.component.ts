import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {CommonEditComponent} from '../../common/controller/common-edit.component';
import 'rxjs/add/observable/timer';
import {GeoIndirizzo} from './geo-indirizzo.model';
import {GeoIndirizzoService} from './geo-indirizzo.service';
import {BsModalRef} from 'ngx-bootstrap';
import {GeoComuneService} from '../geocomune/geo-comune.service';
import {GeoCapService} from '../geocap/geo-cap.service';
import {GeoCap} from '../geocap/geo-cap.model';
import {GeoComune} from '../geocomune/geo-comune.model';
import {Subject} from 'rxjs/Subject';
import {JsonBaseBuilder} from '../../common/builder/json-base-builder';
import {Select2Template} from '../../common/template/select2-template';
import {Observable} from 'rxjs/Observable';
import {GeoNazioneService} from '../geonazione/geo-nazione.service';

declare var $: any;   // not required

@Component({
  selector: 'app-geo-indirizzo-create',
  template: `

    <div class="modal-body">

      <ul class="nav nav-tabs mb-2">
        <li class="nav-item">
          <div class="nav-link" [ngClass]="classItaliano()" (click)="switchItalianoEstero()"> Italiano </div>
        </li>
        <li class="nav-item">
          <div class="nav-link" [ngClass]="classEstero()" (click)="switchItalianoEstero()"> Estero </div>
        </li>
      </ul>

      <!-- Indirizzo Italiano -->
      <div *ngIf="isItaliano()">
        <alert type="info">
          <i class="fa fa-search"></i> Cerca l'indirizzo attraverso lo stradario.
        </alert>

        <form *ngIf="form" [formGroup]="stradarioForm" (ngSubmit)="onSubmit()">

          <app-control-select-model
            [label]="'Cerca'"
            [path]="'/geo/v1/indirizzo/select2'"
            [baseBuilder]="stradarioBuilder"
            formControlName="stradario"
            [placeholder]="'Consulta lo stradario'"
            [template]="stradarioTemplate"
          >
          </app-control-select-model>

        </form>

        <alert type="info">
          Per creare un nuovo indirizzo fornire i campi richiesti obbligatori.
        </alert>

        <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">
          <app-control-text formControlName="denominazione"
                            [label]="'via'"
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
            [placeholder]="'Seleziona il comune'"
            [appendText]="'*'" [ttipAppend]="'required' | translate"
            [baseBuilder]="comuneBuilder"
            (onChangeEvent)="onChangeComune()"
          >
          </app-control-select-model>

          <div *ngIf="caps">
            <app-control-select-model
              [label]="'cap'"
              [items]="caps"
              formControlName="cap"
              [placeholder]="'Seleziona il cap'"
              [appendText]="'*'" [ttipAppend]="'required' | translate"
              (onChangeEvent)="onChangeCap()"
            >
            </app-control-select-model>
          </div>
          <div *ngIf="!caps">
            <app-control-select-model
              [label]="'cap'"
              [path]="capService.getSelect2Mapping()"
              formControlName="cap"
              [placeholder]="'Seleziona il cap'"
              [appendText]="'*'" [ttipAppend]="'required' | translate"
              [baseBuilder]="capBuilder"
              (onChangeEvent)="onChangeCap()"
            >
            </app-control-select-model>
          </div>

          <app-buttons-layout>

            <app-button-cancel (click)="onCancel()"></app-button-cancel>
            <app-button-save [disable]="!form.valid"></app-button-save>
          </app-buttons-layout>
        </form>

      </div>

      <!-- Indirizzo Estero -->
      <div *ngIf="isEstero()">
        <alert type="info">
          <i class="fa fa-search"></i> Cerca l'indirizzo estero attraverso quelli già esistenti.
        </alert>

        <form *ngIf="form" [formGroup]="stradarioForm" (ngSubmit)="onSubmit()">

          <app-control-select-model
            [label]="'Cerca'"
            [path]="'/geo/v1/indirizzo/select2'"
            [baseBuilder]="stradarioBuilder"
            formControlName="stradario"
            [pathParams]="esteroSelect2PathParams"
            [placeholder]="'Consulta gli indirizzi esteri'"
            [template]="stradarioTemplate"
          >
          </app-control-select-model>

        </form>

        <alert type="info">
          Per creare un nuovo indirizzo estero fornire i campi richiesti obbligatori.
        </alert>

        <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">
          <app-control-text formControlName="denominazione"
                            [label]="'via'"
                            [appendText]="'*'" [ttipAppend]="'required' | translate"
          ></app-control-text>

          <app-control-text formControlName="civico"
                            [label]="'civico'"
          ></app-control-text>

          <app-control-select-model
            [label]="'comuneestero'"
            [path]="comuneService.getSelect2Mapping()"
            formControlName="comune"
            [placeholder]="'Seleziona il comune estero'"
            [pathParams]="esteroSelect2PathParams"
            [appendText]="'*'" [ttipAppend]="'required' | translate"
            [baseBuilder]="comuneBuilder"
            (onChangeEvent)="onChangeComuneEstero()"
          >
          </app-control-select-model>

          <app-control-select-model
            [path]="nazioneService.getSelect2Mapping()"
            formControlName="nazione"
            [placeholder]="'Seleziona la nazione'"
            [appendText]="'*'" [ttipAppend]="'required' | translate"
            [baseBuilder]="nazioneBuilder"
          >
          </app-control-select-model>

          <app-buttons-layout>

            <app-button-cancel (click)="onCancel()"></app-button-cancel>
            <app-button-save [disable]="!form.valid"></app-button-save>
          </app-buttons-layout>
        </form>

      </div>

    </div>

  `
})
export class GeoIndirizzoCreateComponent extends CommonEditComponent<GeoIndirizzo> implements OnInit {

  public comuneBuilder = JsonBaseBuilder.jsonToGeoComune;
  public nazioneBuilder = JsonBaseBuilder.jsonToGeoNazione;
  public capBuilder = JsonBaseBuilder.jsonToGeoCap;
  public stradarioBuilder = JsonBaseBuilder.jsonToStradario;
  public stradarioTemplate = Select2Template.stradario;

  public estero = false;
  public esteroSelect2PathParams = {'estero' : true};

  public entity: GeoIndirizzo;

  public stradarioForm;

  public comune: GeoComune;
  public cap: GeoCap;

  public caps: GeoCap[];

  public subject: Subject<any>;
  public cancel: Subject<any>;

  public constructor(protected service: GeoIndirizzoService,
                     protected router: Router,
                     protected route: ActivatedRoute,
                     protected comuneService: GeoComuneService,
                     protected capService: GeoCapService,
                     protected nazioneService: GeoNazioneService,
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

    if (this.isItaliano()) {

      this.form = new FormGroup({
        denominazione: new FormControl(null, [Validators.required]),
        civico: new FormControl(null, [Validators.required]),
        localita: new FormControl(null),
        comune: new FormControl(null, [Validators.required]),
        cap: new FormControl(null, [Validators.required])
      });

    }

    if (this.isEstero()) {
      this.form = new FormGroup({
        denominazione: new FormControl(null, [Validators.required]),
        civico: new FormControl(null),
        comune: new FormControl(null, [Validators.required]),
        nazione: new FormControl(null, [Validators.required]),
      });
    }

    this.patchForms();

  }

  public isItaliano() {
    return !this.estero;
  }

  public isEstero() {
    return this.estero;
  }

  public switchItalianoEstero() {
    this.estero = !this.estero;
    this.caps = null;
    this.comune = null;
    this.cap = null;
    this.buildCreateForm();
  }

  public classItaliano() {
    return this.isItaliano() ? {'active': true} : {};
  }

  public classEstero() {
    return this.isEstero() ? {'active': true} : {};
  }


  public buildInstance(): GeoIndirizzo {
    if (this.isItaliano()) {
      return new GeoIndirizzo(null,
        this.form.value.denominazione,
        this.form.value.civico,
        this.form.value.localita,
        this.form.value.comune,
        this.form.value.cap);
    }

    if (this.isEstero()) {
      const indirizzoEstero = new GeoIndirizzo(
        null,
        this.form.value.denominazione,
        this.form.value.civico,
        null,
        null,
        null);
      indirizzoEstero['nazione'] = this.form.value.nazione;
      if (this.form.value.comune instanceof GeoComune) {
        indirizzoEstero['comune'] = this.form.value.comune.denominazione;
      } else {
        indirizzoEstero['comune'] = this.form.value.comune;
      }

      return indirizzoEstero;
    }
  }

  /**
   * Utile quando voglio chiamare un metodo particolare per effettuare save.
   * @returns {Observable<any>}
   */
  public saveCall(entity): Observable<any> {
    if (this.isItaliano()) {
      return this.service.save(entity);
    } else {
      return this.service.postEntity('creaindirizzoestero', entity);
    }
  }

  public onSuccess(value) {
    this.subject.next(value);
    this.indirizzoModalRef.hide();
    return null;
  }

  public onCancel() {
    this.cancel.next();
    this.indirizzoModalRef.hide();
    return null;
  }


  /**
   * Quando cambia lo stradario devo popolare opportunamente i campi dell'indirizzo.
   * Quando cambia il comune devo aggiornare i cap */
  private patchForms() {
    this.stradarioForm.valueChanges.subscribe(val => {

      if (val.stradario) {

        if (val.stradario instanceof GeoIndirizzo) {
          this.subject.next(val.stradario);
          this.indirizzoModalRef.hide();
          return;
        }

        this.form.patchValue({
          denominazione: val.stradario.dug + ' ' + val.stradario.denominazione
        });

        // prelevo il comune e i suoi cap
        const codiceIstat = val.stradario.codiceComune;
        this.comuneService.byCodiceIstat(codiceIstat).subscribe( c => {
          this.capService.getAll({codiceIstat: codiceIstat}).subscribe( items => {
            this.comune = c;
            this.caps = items;
            this.form.patchValue({comune: this.comune});
            this.form.patchValue({cap: this.caps[0]});
          });
        });
      }

    });

  }

  public onChangeComuneEstero() {
    if (this.form.value.comune && this.form.value.comune instanceof GeoComune) {
      if (this.form.value.comune.nazione && this.form.value.comune.nazione !== this.form.value.nazione) {
        this.form.patchValue( {nazione: this.form.value.comune.nazione});
      }
    }
  }

  public onChangeComune() {
    if (!this.comune || this.comune.getId() !== this.form.value.comune.getId()) {
      this.comune = this.form.value.comune;
      this.capService.getAll({codiceIstat: this.comune.codiceIstat}).subscribe(items => {
        this.caps = items;
        this.form.patchValue({cap: this.caps[0]});
      });
    }
  }

  public onChangeCap() {
    if (!this.cap || this.cap.getId() !== this.form.value.cap.getId()) {
      this.cap = this.form.value.cap;
      this.form.patchValue({comune: this.cap.comune});
    }
  }

}
