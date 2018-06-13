import {Component, EventEmitter, OnInit, Output} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {EntitaOrganizzativaService} from '../entitaorganizzativa/entitaorganizzativa.service';
import {EntitaOrganizzativa} from '../entitaorganizzativa/entitaorganizzativa.model';
import {CommonEditComponent} from '../../common/controller/common-edit.component';
import 'rxjs/add/observable/timer';
import {TipoEntitaOrganizzativaService} from '../../+configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.service';
import {TipoEntitaOrganizzativa} from '../../+configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.model';
import {JsonBaseBuilder} from '../../common/builder/json-base-builder';
import {Select2Template} from '../../common/template/select2-template';
import {EntitaLocaleService} from './entitalocale.service';
import {Observable} from 'rxjs/Observable';
import {EntitaLocale} from './entitalocale.model';
import {EntitaLocaleEditFormComponent} from './entitalocale-edit-form.component';
import {SpringError} from '../../common/model/spring-error.model';
import {BsModalRef, BsModalService} from 'ngx-bootstrap';
import {Subject} from 'rxjs/Subject';
import {TipoEntitaLocaleService} from '../../+configurazione/tipoentitalocale/tipoentitalocale.service';
import {TipoEntitaLocale} from '../../+configurazione/tipoentitalocale/tipoentitalocale.model';

@Component({
  selector: 'app-entitalocale-create-modal',
  template: `
    <!-- Form -->
      <div class="btn btn-sm btn-light float-right mb-2 mr-4"
              (click)="creaEntitaLocale()">Nuova entita locale</div>
  `
})
export class EntitaLocaleCreateModalComponent {

  public formEntitaLocaleCreate: FormGroup;        // form creazione entità locale
  public entitaLocaleCreateModalRef: BsModalRef;
  public onCreateEntitaLocale = new Subject<any>();
  public onCancelEntitaLocale = new Subject<any>();
  public tipiEntitaLocale: TipoEntitaLocale[];
  public entitaLocale: EntitaLocale;

  @Output() onCreate = new EventEmitter<EntitaLocale>();

  public constructor(protected service: EntitaOrganizzativaService,
                     protected tipoEntitaLocaleService: TipoEntitaLocaleService,
                     protected entitaLocaleService: EntitaLocaleService,
                     protected router: Router,
                     protected route: ActivatedRoute,
                     private modalService: BsModalService) {
  }

  public creaEntitaLocale() {

    this.openModal();

    this.onCreateEntitaLocale.subscribe( () => {

      const entitaLocale = new EntitaLocale(
        null,
        this.formEntitaLocaleCreate.value.descr,
        this.formEntitaLocaleCreate.value.tipo,
        this.formEntitaLocaleCreate.value.codiceIstat,
        this.formEntitaLocaleCreate.value.inizioValidita,
        this.formEntitaLocaleCreate.value.fineValidita,
        null,
        this.formEntitaLocaleCreate.value.entitaOrganizzative
      );
      entitaLocale['indirizzoPrincipale'] = this.formEntitaLocaleCreate.value.indirizzoPrincipale;
      entitaLocale['altriIndirizzi'] = this.formEntitaLocaleCreate.value.altriIndirizzi;

      this.entitaLocaleService.save(entitaLocale).subscribe(
        (entity) => {
          this.onCreate.next(entity);
        },
        (springError: SpringError) => {
          console.log('ERRORE');
          console.log(springError);           // messaggio di errore in notifica
        });
    });

  }

  private openModal() {

    this.tipoEntitaLocaleService.getAll().subscribe( (result) => {
      this.tipiEntitaLocale = result;

      const config = {
        ignoreBackdropClick: true,
        keyboard: false,
        class: 'modal-dialog-centered modal-lg'
      };
      this.entitaLocaleCreateModalRef = this.modalService.show(EntitaLocaleEditFormComponent, config);
      this.entitaLocaleCreateModalRef.content.onCreateEntitaLocale = this.onCreateEntitaLocale;
      this.entitaLocaleCreateModalRef.content.onCancelEntitaLocale = this.onCancelEntitaLocale;

      this.formEntitaLocaleCreate = new FormGroup({
        descr: new FormControl(null),
        tipo: new FormControl(result[0]),
        entitaOrganizzative: new FormControl([]),
        indirizzoPrincipale: new FormControl(null),
        altriIndirizzi: new FormControl([]),
        codiceIstat: new FormControl(null),
        inizioValidita: new FormControl(null),
        fineValidita: new FormControl(null),
      });
      this.entitaLocaleCreateModalRef.content.form = this.formEntitaLocaleCreate;
      this.entitaLocaleCreateModalRef.content.tipi = this.tipiEntitaLocale;
      this.entitaLocaleCreateModalRef.content.noEntitaOrganizzative = true;
      this.entitaLocaleCreateModalRef.content.asModal = true;
    });
  }










}
