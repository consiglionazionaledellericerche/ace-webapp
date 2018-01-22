import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-form-layout',
  template:
     `
    <div class="form-group row">
      <label for="descrizione" class="col-sm-2 col-form-label text-right"> {{ label | translate }} </label>
      <div class="col-sm-10">
        <div class="input-group input-group mb-2">
          <div class="input-group-prepend">
            <div class="input-group-text"><i class="fa fa-university" aria-hidden="true"></i></div>
          </div>

          <ng-content></ng-content>

        </div>
        <!--<div *ngIf=isInvalid() >-->
          <!--<div *ngFor="let error of errors()" class="text-danger">-->
            <!--<small>{{ error | translate }}</small>-->
          <!--</div>-->
        <!--</div>-->
      </div>
    </div>
    `,
})
export class FormLayoutComponent {

  @Input() label;
}

