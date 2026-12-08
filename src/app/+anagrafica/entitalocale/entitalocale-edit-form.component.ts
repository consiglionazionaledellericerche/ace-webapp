import {Component, EventEmitter, Input, OnDestroy, Optional, Output} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {EntitaLocaleService} from './entitalocale.service';

import {TipoEntitaLocale} from '../../+configurazione/tipoentitalocale/tipoentitalocale.model';
import {BsModalRef, BsModalService} from 'ngx-bootstrap/modal';
import {GeoIndirizzoCreateComponent} from '../../+geo/geoindirizzo/geo-indirizzo-create.component';
import {Subject} from 'rxjs';
import {EntitaOrganizzativaService} from '../entitaorganizzativa/entitaorganizzativa.service';
import {Select2Template} from '../../common/template/select2-template';
import {JsonBaseBuilder} from '../../common/builder/json-base-builder';

@Component({
    selector: 'app-entitalocale-edit-form',
    template: `

    <div class="container" [ngClass]="displayClasses()">

      <div *ngIf="asModal">
        <app-layout-title [title]="'entitalocale.create'"></app-layout-title>

        <alert type="info">
          Inserisci i dati della nuova entita locale.
        </alert>
      </div>

      <!-- Form -->
      <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit.emit()">

        <app-control-select-model
          [label]="'Tipo'"
          [items]="tipi"
          formControlName="tipo"
          [appendText]="'*'" [ttipAppend]="'required' | translate"
        >
        </app-control-select-model>

        <app-control-checkbox formControlName="sedeDisagiata"
          [label]="'Sede disagiata'"></app-control-checkbox>

        <app-control-button-event
        formControlName="indirizzoPrincipale"
        [placeholder]="'Nessun indirizzo principale selezionato (obbligatorio)'"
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

        <app-control-text [label]="'presso'" formControlName="descr" [focus]="true"></app-control-text>

        <app-control-text formControlName="codiceIstat"
        [append]="'info'" [ttipAppend]="'codiceIstat.info' | translate"
        ></app-control-text>

        <app-control-select-model *ngIf="!noEntitaOrganizzative"
          [path]="entitaOrganizzativaService.getSelect2Mapping()"
          [multiple]="true"
          formControlName="entitaOrganizzative"
          [placeholder]="'Nessun entita organizzativa associata'"
          [template]="entitaOrganizzativaTemplate"
          [baseBuilder]="entitaOrganizzativaBuilder"
        >
        </app-control-select-model>

        <app-control-datepicker *ngIf="!asModal" formControlName="inizioValidita"></app-control-datepicker>

        <app-control-datepicker *ngIf="!asModal" formControlName="fineValidita"></app-control-datepicker>

        <ng-content></ng-content>

        <app-buttons-layout *ngIf="asModal">
          <button class="btn btn-outline-secondary" (click)="onModalCancel()">Annulla</button>
          <button class="btn btn-primary" [disabled]="!form.valid" (click)="onModalCreate()">Salva</button>
        </app-buttons-layout>

      </form>
    </div>
  `,
    standalone: false
})
export class EntitaLocaleEditFormComponent implements OnDestroy {

  @Input() form;
  @Input() tipi: TipoEntitaLocale[];
  @Input() noEntitaOrganizzative = false;
  @Input() asModal = false;

  @Output() onSubmit = new EventEmitter();

  public indirizzoTemplate = Select2Template.stradario;
  public entitaOrganizzativaTemplate = Select2Template.entitaOrganizzativa;
  public entitaOrganizzativaBuilder = JsonBaseBuilder.jsonToEntitaOrganizzativa;

  public indirizzoModalRef: BsModalRef;
  public onIndirizzoPrincipale = new Subject<any>();
  public onAltriIndirizzi = new Subject<any>();
  public onIndirizzoAnnulla = new Subject<any>();
  public selectingIndirizzo = false;
  public onCreateEntitaLocale;
  public onCancelEntitaLocale;

  /**
   * FIXME: questo campo viene utilizzato per forzare l'emit dell'evento di creazione tramite modal una sola volta.
   * Indagare come mai alcune volte l'evento viene emesso più di una volta.
   */
  private alreadyModalCreated = false;


  public constructor(protected service: EntitaLocaleService,
                     protected entitaOrganizzativaService: EntitaOrganizzativaService,
                     protected router: Router,
                     protected route: ActivatedRoute,
                     @Optional() public entitaLocaleModalRef: BsModalRef,
                     private modalService: BsModalService
  ) {
    this.onIndirizzoAnnulla.subscribe( () => {
      this.selectingIndirizzo = false;
    });
  }

  public selezionaIndirizzoPrincipale() {

    this.openModal(this.onIndirizzoPrincipale);

    this.onIndirizzoPrincipale.subscribe( value => {
      this.selectingIndirizzo = false;
      this.form.patchValue({'indirizzoPrincipale': value});
    });
  }

  public selezionaAltriIndirizzi() {

    this.openModal(this.onAltriIndirizzi);

    this.onAltriIndirizzi.subscribe( value => {
      this.selectingIndirizzo = false;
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
    if (this.asModal) {
      this.selectingIndirizzo = true;
    }
    const config = {
      ignoreBackdropClick: true,
      keyboard: false,
      class: 'modal-dialog-centered modal-lg'
    };
    this.indirizzoModalRef = this.modalService.show(GeoIndirizzoCreateComponent, config);
    this.indirizzoModalRef.content.subject = subject;
    this.indirizzoModalRef.content.cancel = this.onIndirizzoAnnulla;
  }

  onModalCreate() {
    if (this.alreadyModalCreated) {
      return;
    }
    this.alreadyModalCreated = true;
    this.onCreateEntitaLocale.next();
    this.entitaLocaleModalRef.hide();
  }

  onModalCancel() {
    this.onCancelEntitaLocale.next();
    this.entitaLocaleModalRef.hide();
  }

  ngOnDestroy() {
    this.onAltriIndirizzi.unsubscribe();
    this.onIndirizzoPrincipale.unsubscribe();
    this.onIndirizzoAnnulla.unsubscribe();
  }

  displayClasses() {
    return {
      'd-none': this.selectingIndirizzo
    };
  }

}
