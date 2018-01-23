import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {RuoloService} from './ruolo.service';
import {Ruolo} from './ruolo.model';
import {CRUDEditComponent} from '../common/crud-edit.component';
import {Observable} from 'rxjs/Observable';
import 'rxjs/add/observable/timer';
import {ValidationHelper} from '../../shared/validation/validation-helper';

@Component({
  selector: 'app-ruoli-edit',
  template: `

    <!-- Title -->
    <app-layout-title *ngIf="!entity" [title]="'nuovo.ruolo'"></app-layout-title>

    <app-layout-title *ngIf="entity" [title]="'edit.ruolo'" [subTitle]="entity.getLabel()"></app-layout-title>

    <!-- Form -->
    <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">

      <app-control-text formControlName="descr"></app-control-text>

      <!--<app-control-datepicker formControlName="data"></app-control-datepicker>-->

      <app-buttons-layout>
        <app-button-cancel [route]="back"></app-button-cancel>
        <app-button-save *ngIf="!entity" [disable]="!form.valid"></app-button-save>
        <app-button-save *ngIf="entity" [disable]="!form.valid"></app-button-save>
        <button *ngIf="entity" class="btn btn-sm btn-danger" (click)="onDelete()">Elimina</button>
      </app-buttons-layout>

    </form>

  `
})
export class RuoloEditComponent extends CRUDEditComponent<Ruolo> implements OnInit {

  public form: FormGroup;

  public entity: Ruolo;

  public back = '..';

  public ngOnInit() {

    this.route.params.subscribe((params) => {
      const id = params['id'];
      console.log(id);
      if (id) {
        this.ruoloService.getById(id).subscribe(
          (entity: Ruolo) => {
            this.entity = entity;
            this.back = '../..';
            this.form = new FormGroup({
              id: new FormControl(id),
              descr: new FormControl(entity.descr, [Validators.required], [this.descrUnique.bind(this)])
            });
          }
        );
      } else {
        this.form = new FormGroup({
          descr: new FormControl('', [Validators.required], [this.descrUnique.bind(this)]),
        });
      }
    });
  }

  public constructor(protected ruoloService: RuoloService,
                     protected router: Router,
                     protected route: ActivatedRoute) {
    super(ruoloService, router, route);
  }

  public buildInstance(): Ruolo {
    return new Ruolo(this.form.value.id, this.form.value.descr);
  }

  public getForm(): FormGroup {
    return this.form;
  }

  public descrUnique(control: FormControl) {
    return Observable.timer(600).switchMap(() => {
      const id = this.entity ? this.entity.id : null;
      return this.ruoloService.getByDescr(control.value, id).map(result => {
        return result ? Observable.of(ValidationHelper.getValidator(ValidationHelper.UNIQUE_FIELD)) : null;
      });
    });
  }

}
