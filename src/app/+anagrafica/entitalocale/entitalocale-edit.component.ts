import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {EntitaLocaleService} from './entitalocale.service';
import {EntitaLocale} from './entitalocale.model';
import {CommonEditComponent} from '../../common/controller/common-edit.component';

import {TipoEntitaLocaleService} from '../../+configurazione/tipoentitalocale/tipoentitalocale.service';
import {TipoEntitaLocale} from '../../+configurazione/tipoentitalocale/tipoentitalocale.model';
import {EntitaOrganizzativaService} from '../entitaorganizzativa/entitaorganizzativa.service';

@Component({
    selector: 'app-entitalocale-edit',
    template: `

    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <app-layout-wait [loaded]="isLoaded()"></app-layout-wait>
    <div *ngIf="isLoaded()">

      <!-- Header -->
      <app-edit-header-layout [form]="form"  [entity]="entity" [translationPrefix]="'entitalocale'"></app-edit-header-layout>

      <app-entitalocale-edit-form *ngIf="form" [form]="form" [tipi]="tipi" (onSubmit)="onSubmit()">

        <app-button-crud [valid]="form.valid" [backRoute]="getBack()" [entity]="entity" (delete)="onDelete()"></app-button-crud>

      </app-entitalocale-edit-form>


    </div>


  `,
    standalone: false
})
export class EntitaLocaleEditComponent extends CommonEditComponent<EntitaLocale> implements OnInit {

  public entity: EntitaLocale;

  public tipi: TipoEntitaLocale[];

  public constructor(protected service: EntitaLocaleService,
                     protected tipoService: TipoEntitaLocaleService,
                     protected entitaOrganizzativaService: EntitaOrganizzativaService,
                     protected router: Router,
                     protected route: ActivatedRoute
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
        sedeDisagiata: new FormControl(entity.sedeDisagiata || false),
        indirizzoPrincipale: new FormControl(entity.getIndirizzoPrincipale(), [Validators.required]),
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
        sedeDisagiata: new FormControl(false),
        indirizzoPrincipale: new FormControl(null, [Validators.required]),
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
      this.form.value.sedeDisagiata,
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

}
