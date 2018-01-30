import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {EntitaOrganizzativaService} from './entitaorganizzativa.service';
import {EntitaOrganizzativa} from './entitaorganizzativa.model';
import {CommonEditComponent} from '../../common/common-edit.component';
import 'rxjs/add/observable/timer';

@Component({
  selector: 'app-entitaorganizzativa-edit',
  template: `
    <!-- Header -->
    <app-edit-header-layout [entity]="entity" [translationPrefix]="'entitaorganizzativa'"></app-edit-header-layout>

    <!-- Form -->
    <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">

      <app-control-text formControlName="denominazione" [focus]="true"></app-control-text>

      <app-button-crud [valid]="form.valid" [backRoute]="getBack()" [entity]="entity" (delete)="onDelete()"></app-button-crud>

    </form>

  `
})
export class EntitaOrganizzativaEditComponent extends CommonEditComponent<EntitaOrganizzativa> implements OnInit {

  public entity: EntitaOrganizzativa;

  public constructor(protected service: EntitaOrganizzativaService,
                     protected router: Router,
                     protected route: ActivatedRoute) {
    super(service, router, route);
  }

  public setEntity(entity: EntitaOrganizzativa) {
    this.entity = entity;
  }

  public buildUpdateForm(id: number, entity: EntitaOrganizzativa) {
    this.form = new FormGroup({
      id: new FormControl(id),
      denominazione: new FormControl(entity.denominazione, [Validators.required]),
      denominazionebreve: new FormControl(entity.denominazionebreve),
      sigla: new FormControl(entity.sigla),
      idnsip: new FormControl(entity.idnsip),
      cdsuo: new FormControl(entity.cdsuo),
      iniziovalidita: new FormControl(entity.iniziovalidita),
      finevalidita: new FormControl(entity.finevalidita),
      carattere: new FormControl(entity.carattere),
      tipoid: new FormControl(entity.tipo.getId())
    });
  }

  public buildCreateForm() {
    this.form = new FormGroup({
      denominazione: new FormControl('', [Validators.required]),
      denominazionebreve: new FormControl(''),
      sigla: new FormControl(''),
      idnsip: new FormControl(''),
      cdsuo: new FormControl(''),
      iniziovalidita: new FormControl(''),
      finevalidita: new FormControl(''),
      carattere: new FormControl(''),
      tipoid: new FormControl('')
    });
  }

  public buildInstance(): EntitaOrganizzativa {
    return new EntitaOrganizzativa(this.form.value.id,
      this.form.value.denominazione,
      this.form.value.denominazionebreve,
      this.form.value.sigla,
      this.form.value.idnsip,
      this.form.value.cdsuo,
      this.form.value.iniziovalidita,
      this.form.value.finevalidita,
      this.form.value.carattere,
      this.form.value.tipoid
    );
  }

}
