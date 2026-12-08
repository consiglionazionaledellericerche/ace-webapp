
import {of as observableOf, Observable, of} from 'rxjs';
import {telefonoValidator} from '../../common/validation/telefono.validator';

import {map, switchMap} from 'rxjs/operators';
import {Component, Injector, OnInit, Input, ViewChild} from '@angular/core';
import {FormControl, FormGroup, Validator, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {EntitaOrganizzativaService} from './entitaorganizzativa.service';
import {EntitaOrganizzativa} from './entitaorganizzativa.model';
import {CommonEditComponent} from '../../common/controller/common-edit.component';

import {TipoEntitaOrganizzativaService} from '../../+configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.service';
import {TipoEntitaOrganizzativa} from '../../+configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.model';
import {JsonBaseBuilder} from '../../common/builder/json-base-builder';
import {Select2Template} from '../../common/template/select2-template';
import {EntitaLocaleService} from '../entitalocale/entitalocale.service';
import {EntitaLocale} from '../entitalocale/entitalocale.model';
import {TreeView} from '../gerarchia-tree/tree-view/model/tree-view-default.model';
import {GerarchiaTreeService} from '../gerarchia-tree/gerarchia-tree.service';
import {UniqueFieldValidator} from '../../common/validation/uniquefield-validator.model';
import {GerarchiaTreeComponent} from '../gerarchia-tree/gerarchia-tree.component';
import {Carattere} from './carattere.enum';
import { AttributoService } from '../../+configurazione/attributo/attributo.service';
import { AttributoEntity } from '../../common/model/attributoentity.model';
import { FormTemplateValoreAttributiComponent } from '../../shared/tags/forms/form-template-valore-attributi.component';
import { ValoreAttributo } from '../../common/model/valoreattributo.model';
import { ApiMessageService, MessageType } from '../../../app/core/api-message.service';

@Component({
    selector: 'app-entitaorganizzativa-edit',
    template: `

    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs *ngIf="!fromCopia" [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <app-layout-wait [loaded]="isLoaded()"></app-layout-wait>
    <div *ngIf="isLoaded()">

      <!-- Header -->
      <app-edit-header-layout *ngIf="!fromCopia" [form]="form" [entity]="entity"
                              [translationPrefix]="'entitaorganizzativa'"></app-edit-header-layout>

      <!-- Form -->
      <form [formGroup]="form" (ngSubmit)="onSubmit()">

          <div *ngIf="isCreate()">

              <div class="wr-label"><strong>Validità</strong></div>

              <app-control-datepicker [label]="'inizioValidita'" formControlName="inizioValidita"
                                      [appendText]="'*'"
                                      [ttipAppend]="'required' | translate"></app-control-datepicker>

              <app-control-datepicker [label]="'fineValidita'" formControlName="fineValidita"></app-control-datepicker>

          </div>


        <div class="wr-label"><strong>Dati Entità Organizzativa</strong></div>

        <app-control-text formControlName="denominazione" [focus]="true"
                          [appendText]="'*'"
                          [ttipAppend]="'required' | translate"
        ></app-control-text>

        <app-control-text 
          [validator]="validatorMax35" 
          formControlName="denominazioneBreve">
        </app-control-text>

        <app-control-select-model
          [label]="'Tipo'"
          [items]="tipi"
          [appendText]="'*'"
          [ttipAppend]="'required' | translate"
          (onChangeEvent)="onChangeTipo($event)"
          formControlName="tipo"
        >
        </app-control-select-model>

        <app-control-text formControlName="sigla"></app-control-text>

        <app-control-text formControlName="idnsip" [nullIfEmpty]="true"
                          [append]="'info'" [ttipAppend]="'nsip.info' | translate"
        ></app-control-text>

        <app-control-text formControlName="cdsuo" [nullIfEmpty]="true"
                          [append]="'info'" [ttipAppend]="'cdsuo.info' | translate"
                          (onChangeEvent)="onChangeCdsUO($event)"
        ></app-control-text>
       
        @if (entity?.cdsuo) {
          <app-control-checkbox formControlName="sedeRiferimento"
            [toggle]="true"
            [errorMessage]="'Esiste già una sede di riferimento per questo CdsUO'"
            [label]="'Sede di riferimento'"></app-control-checkbox>
        }

        <app-control-select-model formControlName="carattere"
                                  [allowClear]="true"
                                  [placeholder]="'Seleziona carattere'"
                                  [enums]="caratteri"
        ></app-control-select-model>

        <div class="wr-label"><strong>Dati Geografici</strong></div>

          <app-entitalocale-create-modal (onCreate)="onEntitaLocaleCreate($event)"></app-entitalocale-create-modal>

          <app-control-select-model
                  [path]="entitaLocaleService.getSelect2Mapping()"
                  [placeholder]="'Nessuna entita locale selezionata'"
                  [baseBuilder]="entitaLocaleBuilder"
                  [template]="entitaLocaleTemplate"
                  formControlName="entitaLocale"
                  [showAsList]="true"
          >
          </app-control-select-model>


        <div class="wr-label"><strong>Contatti</strong></div>

          <app-control-text 
            [prepend]="'envelope-o'" 
            [ttipAppend]="'Aggiungi un nuovo indirizzo EMail'" 
            [append]="'plus text-primary btn btn-sm btn-link'" 
            (onAppendClick)="addEmailItem($event)" 
            formControlName="email">
          </app-control-text>
          <app-form-layout-valore-attributi #attributiEMail 
            [attributiForm]="form"
            [validator]="validatorEmail" 
            [formAttributiName]="'emails'"
            [prepend]="'envelope-o'" 
            [filter]="'emailufficiale'" 
            [valoreattributi]="entity ? entity.valoreAttributoWebDtos : []">
          </app-form-layout-valore-attributi>
          
          <app-control-text [prepend]="'envelope'" formControlName="pec"></app-control-text>
          <app-control-text [prepend]="'globe'" formControlName="sitoweb"></app-control-text>
          <app-control-text [prepend]="'fax'" formControlName="fax"></app-control-text>
          <app-control-text 
            [prepend]="'phone'" 
            formControlName="telefono">
          </app-control-text>  
          <app-control-text formControlName="telefono2"></app-control-text>
          <app-control-text formControlName="telefono3"></app-control-text>


        <app-button-crud *ngIf="!fromCopia" [valid]="form.valid" [queryParams]="{ 'ref': editBackFragment()}"
                         [backRoute]="getBack()" [entity]="entity" (delete)="onDelete()">
        </app-button-crud>

      </form>

      <div class="card mt-2" *ngIf="trees">
        <div class="card-body">
          <h5 class="card-title"><i class="fa fa-info-circle" aria-hidden="true"></i> Info</h5>
          <app-entitaorganizzativa-show-trees [trees]="trees"></app-entitaorganizzativa-show-trees>
        </div>
      </div>

    </div>

  `,
    standalone: false
})
export class EntitaOrganizzativaEditComponent extends CommonEditComponent<EntitaOrganizzativa> implements OnInit {

  public entitaLocaleBuilder = JsonBaseBuilder.jsonToEntitaLocale;
  public entitaLocaleTemplate = Select2Template.entitaLocale;
  public entitaLocale: EntitaLocale;

  public caratteri = Carattere.values();

  public dataRif;

  public entity: EntitaOrganizzativa;

  @Input() public fromCopia = false;

  public tipi: TipoEntitaOrganizzativa[];

  public back: number;

  public trees: TreeView[];

  public attributoEMail: AttributoEntity;

  public attributoTelefono: AttributoEntity;

  public validatorEmail = Validators.email;

  public validatorMax35 = Validators.maxLength(35);

  @ViewChild('attributiEMail') attributiEMail: FormTemplateValoreAttributiComponent;

  public constructor(protected service: EntitaOrganizzativaService,
                     protected tipoService: TipoEntitaOrganizzativaService,
                     protected entitaLocaleService: EntitaLocaleService,
                     protected gerarchiaTreeService: GerarchiaTreeService,
                     protected attributoService: AttributoService,
                     protected apiMessageService: ApiMessageService,
                     protected router: Router,
                     protected route: ActivatedRoute,
                     private injector: Injector) {
    super(service, router, route);
  }

  public setEntity(entity: EntitaOrganizzativa) {
    this.entity = entity;
  }

  public isLoaded() {
    return (this.form && this.isCreate()) || (this.trees && super.isLoaded());
  }

  public completeEntityFetch(): Observable<any> {
    if (this.entity) {
      this.gerarchiaTreeService.treesByEntitaOrganizzativa(this.entity, new Date(), null).subscribe(trees => {
        this.trees = trees;
      });
    }
    if (this.entity.entitaLocaleId) {
      return this.entitaLocaleService.getById(this.entity.entitaLocaleId).pipe(map((entitaLocale) => {
        this.entitaLocale = entitaLocale;
        return entitaLocale;
      }));
    } else {
      return observableOf(null);
    }
  }

  public saveCall(entity: EntitaOrganizzativa): Observable<any> {
    if (entity.sedeRiferimento) {
      return this.service.existingSederif(true, entity).pipe(switchMap((exists) => {
        if (exists) {
          this.apiMessageService.sendMessage(MessageType.ERROR, 'Esiste un altra sede di riferimento associata allo stesso CdsUO!');
          throw new Error();
        }
        return this.service.save(entity);  
      }));
    } else {
      return this.service.save(entity);
    }
  }
  
  public buildUpdateForm(id: number, entity: EntitaOrganizzativa) {

    const idnsipUnique = new UniqueFieldValidator(this.injector, this.entity, EntitaOrganizzativaService, 'existingIdnsip');
    const sederifUnique = new UniqueFieldValidator(this.injector, this.entity, EntitaOrganizzativaService, 'existingSederif');

    this.tipoService.forSelect({'data': this.dataRif}).subscribe((result) => {
      this.tipi = result;
      this.form = new FormGroup({
        id: new FormControl(id),
        denominazione: new FormControl(entity.denominazione, [Validators.required]),
        denominazioneBreve: new FormControl(entity.denominazioneBreve, [Validators.maxLength(35)]),
        sigla: new FormControl(entity.sigla),
        idnsip: new FormControl(entity.idnsip, [Validators.minLength(6), Validators.maxLength(6)],
          [idnsipUnique.validator.bind(idnsipUnique)]),
        cdsuo: new FormControl(entity.cdsuo, [Validators.minLength(6), Validators.maxLength(6)]),
        carattere: new FormControl(entity.carattere),
        tipo: new FormControl(entity.tipo),
        entitaLocale: new FormControl(this.entitaLocale),
        email: new FormControl(entity.email, [Validators.email]),
        pec: new FormControl(entity.pec, [Validators.email]),
        sitoweb: new FormControl(entity.sitoweb),
        telefono: new FormControl(entity.telefono, [telefonoValidator]),
        telefono2: new FormControl(entity.telefono2, [telefonoValidator]),
        telefono3: new FormControl(entity.telefono3, [telefonoValidator]),
        fax: new FormControl(entity.fax, [telefonoValidator]),
        sedeRiferimento: new FormControl(entity.sedeRiferimento || false, [], [sederifUnique.validator.bind(sederifUnique)]),
      });
    });
  }

  public buildCreateForm() {

    const idnsipUnique = new UniqueFieldValidator(this.injector, this.entity, EntitaOrganizzativaService, 'existingIdnsip');

    this.tipoService.forSelect({'data': this.dataRif}).subscribe((result) => {
      this.tipi = result;
      this.form = new FormGroup({
        denominazione: new FormControl(null, [Validators.required]),
        denominazioneBreve: new FormControl(null, [Validators.maxLength(35)]),
        sigla: new FormControl(null),
        idnsip: new FormControl(null, [Validators.minLength(6), Validators.maxLength(6)],
          [idnsipUnique.validator.bind(idnsipUnique)]),
        cdsuo: new FormControl(null, [Validators.minLength(6), Validators.maxLength(6)]),
        inizioValidita: new FormControl(null, [Validators.required]),
        fineValidita: new FormControl(null),
        carattere: new FormControl(null),
        tipo: new FormControl(this.tipi[0]),
        entitaLocale: new FormControl(null),
        email: new FormControl(null, [Validators.email]),
        pec: new FormControl(null, [Validators.email]),
        sitoweb: new FormControl(null),
        telefono: new FormControl(null, [telefonoValidator]),
        telefono2: new FormControl(null, [telefonoValidator]),
        telefono3: new FormControl(null, [telefonoValidator]),
        fax: new FormControl(null, [telefonoValidator])
      });
      if (!this.entity) {
        this.entity = this.buildInstance();
      }
      const sederifUnique = new UniqueFieldValidator(this.injector, this.entity, EntitaOrganizzativaService, 'existingSederif');
      this.form.addControl('sedeRiferimento', new FormControl(false, [], [sederifUnique.validator.bind(sederifUnique)]));  
    });
  }

  public onEntitaLocaleCreate(entitaLocale: EntitaLocale) {
    this.entitaLocale = entitaLocale;
    this.form.patchValue({'entitaLocale': entitaLocale});
  }

  public buildInstance(): EntitaOrganizzativa {
    const instance = new EntitaOrganizzativa(this.form.value.id,
      this.form.value.denominazione,
      this.form.value.denominazioneBreve,
      this.form.value.sigla,
      this.form.value.idnsip,
      this.form.value.cdsuo,
      this.isCreate() || this.fromCopia ? this.form.value.inizioValidita : this.entity.inizioValidita,
      this.isCreate() ? this.form.value.fineValidita : this.entity.fineValidita,
      this.form.value.carattere,
      this.form.value.tipo,
      null,
      null,
      this.form.value.email,
      this.form.value.pec,
      this.form.value.sitoweb,
      this.form.value.telefono,
      this.form.value.telefono2,
      this.form.value.telefono3,
      this.form.value.fax,
      this.form.value.sedeRiferimento
    );
    instance['entitaLocale'] = this.form.value.entitaLocale;
    const valoreAttributos: ValoreAttributo[] = [];
    this.form.value['emails']?.forEach(value => {
      valoreAttributos.push(new ValoreAttributo(
          undefined,
          this.attributoEMail,
          value
        )
      );
    });
    instance['valoreAttributoWebDtos'] = valoreAttributos;
    return instance;
  }

  public parseQueryParams(params) {
    this.dataRif = params['dataRif'];
    this.back = +params['back'];
  }

  public editBackRoute() {
    return GerarchiaTreeComponent.handleBackRoute(this.back);
  }

  public editBackFragment() {
    return GerarchiaTreeComponent.handleBackFragment(this.back, this.entity);
  }

  public beforeFormCreation(): Observable<any> {
    return this.attributoService.get('emailufficiale', 'entita_organizzativa').pipe(switchMap(
      (attributo) => {
        this.attributoEMail = attributo;
        return observableOf(null);
      }));
  }

  public addEmailItem(event) {
    let valoreAttributo = new ValoreAttributo(
      undefined,
      this.attributoEMail,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined
    );
    this.attributiEMail.addItem(valoreAttributo);
  }

  public onChangeCdsUO(cdsUO: string) {
    this.entity.cdsuo = cdsUO;
    this.form.controls.sedeRiferimento.updateValueAndValidity();
  }

  public onChangeTipo(tipo: TipoEntitaOrganizzativa) {
    this.entity.tipo = tipo;
    this.form.controls.sedeRiferimento.updateValueAndValidity();
  }

}
