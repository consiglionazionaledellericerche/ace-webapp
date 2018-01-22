import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormControl, FormGroup, NgForm, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {RuoloService} from '../ruolo.service';
import {Ruolo} from '../ruolo.model';
import {CRUDCreateComponent} from '../../common/crud-create.component';
import {Observable} from 'rxjs/Observable';
import 'rxjs/add/observable/timer';
import {ValidationHelper} from '../../../shared/validation/validation-helper';

@Component({
  selector: 'app-ruoli-create',
  template: `

      <!-- Title -->
      <app-layout-title [title]="'nuovo.ruolo'"></app-layout-title>

      <!-- Form -->
      <form [formGroup]="form" (ngSubmit)="onSubmit()">

          <app-control-text formControlName="descr"></app-control-text>

          <app-control-datepicker formControlName="data"></app-control-datepicker>

          <app-buttons [backRoute]="'/admin/ruoli'" [disable]="!form.valid"></app-buttons>

      </form>

  `
})
export class RuoloCreateComponent extends CRUDCreateComponent<Ruolo> implements OnInit {

  public form: FormGroup;

  public ngOnInit() {
    this.form = new FormGroup({
      descr: new FormControl('', [Validators.required], [this.descrUnique.bind(this)]),
      data: new FormControl('', [Validators.required])
    });
  }

  public constructor(protected ruoloService: RuoloService,
                     protected router: Router,
                     protected route: ActivatedRoute) {
    super(ruoloService, router, route);
  }

  public buildInstance(): Ruolo {
    return new Ruolo(null, this.form.value.descr);
  }

  public getForm(): FormGroup {
    return this.form;
  }

  public descrUnique(control: FormControl) {
    return Observable.timer(600).switchMap(() => {
      return this.ruoloService.getByDescr(control.value).map(result => {
        return result ? Observable.of(ValidationHelper.getValidator(ValidationHelper.UNIQUE_FIELD)) : null;
      });
    });
  }

}
