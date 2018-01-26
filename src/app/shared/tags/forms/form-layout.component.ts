import {Component, Input} from '@angular/core';
import {AbstractControlDirective, NgControl} from '@angular/forms';
import {ValidationHelper} from '../../validation/validation-helper';

@Component({
  selector: 'app-form-layout',
  template:
     `
    <div class="form-group row mb-1">

      <label *ngIf="!noLabel" for="descrizione" class="col-sm-2 col-form-label text-sm-right text-xs-left">
        {{ label | translate }}
      </label>

      <div [ngClass]="{ 'col-sm-10': showValidation, 'container': !showValidation, 'mr-2': !showValidation}">
        <div class="input-group input-group">

          <div *ngIf="prepend" class="input-group-prepend">
            <div class="input-group-text"><i class="fa fa-{{ prepend }}" aria-hidden="true"></i></div>
          </div>

          <ng-content></ng-content>
        </div>

        <!-- validation -->
        <div *ngIf="showValidation">
          <div *ngIf=isInvalid()>
            <div *ngFor="let error of hasErrors()" class="text-danger"><small>{{ error | translate }}</small></div>
          </div>
          <div *ngIf=!isInvalid()>
        &nbsp; </div>
        </div>
      </div>
    </div>

    `,
})
export class FormLayoutComponent {

  @Input() label = '';

  @Input() noLabel = false;

  @Input() prepend = null;

  @Input() controlDir: NgControl = null;

  @Input() showValidation = true;

  /*
    Utils. TODO: static
  */
  isInvalid(): boolean {
    return this.showValidation
      && this.controlDir
      && !this.controlDir.pristine
      && !this.controlDir.pending
      // && (this.controlDir.control.dirty || this.controlDir.control.touched)
      && !this.controlDir.control.valid;
  }

  hasErrors() {
    return ValidationHelper.getValidationCodes((<AbstractControlDirective>this.controlDir).control);
  }
}

