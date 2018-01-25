import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {RuoloService} from './ruolo.service';
import {Ruolo} from './ruolo.model';
import {CommonEditComponent} from '../common/common-edit.component';
import {Observable} from 'rxjs/Observable';
import 'rxjs/add/observable/timer';
import {ValidationHelper} from '../../shared/validation/validation-helper';

@Component({
  selector: 'app-ruoli-edit',
  template: `

    <div *ngIf="!entity">
      <app-layout-title [title]="'nuovo.ruolo'"></app-layout-title>
      <alert type="info">Creazione di un nuovo <strong>Ruolo</strong>.</alert>
    </div>
    <div *ngIf="entity">
      <app-layout-title [title]="'edit.ruolo'" [subTitle]="entity.getLabel()"></app-layout-title>
      <alert type="info">Modifica ruolo <strong>{{ entity.getLabel() }}</strong>.</alert>
    </div>

    <!-- Form -->
    <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">

      <app-control-text formControlName="descr"></app-control-text>

      <!--<app-control-datepicker formControlName="data"></app-control-datepicker>-->

      <app-button-crud
        [valid]="form.valid"
        [backRoute]="getBack()"
        [entity]="entity"
        (delete)="onDelete()"
      ></app-button-crud>

    </form>

  `
})
export class RuoloEditComponent extends CommonEditComponent<Ruolo> implements OnInit {

  public form: FormGroup;

  public entity: Ruolo;

  public ngOnInit() {

    this.route.params.subscribe((params) => {
      const id = params['id'];
      console.log(id);
      if (id) {
        this.ruoloService.getById(id).subscribe(
          (entity: Ruolo) => {
            this.entity = entity;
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
      return this.ruoloService.existing(control.value, id).map(result => {
        return result ? Observable.of(ValidationHelper.getValidator(ValidationHelper.UNIQUE_FIELD)) : null;
      });
    });
  }

}
