import {Component, Input} from '@angular/core';
import {AbstractControlDirective, NgControl} from '@angular/forms';
import {ValidationHelper} from '../../../common/validation-helper';

@Component({
  selector: 'app-form-layout',
  template:
     `
    <div class="form-group row mb-1">

      <label *ngIf="!noLabel" for="descrizione" class="col-sm-2 col-form-label text-sm-right text-xs-left">
        {{ label | translate }}
      </label>

      <div [ngClass]="contentClasses()" [ngStyle]="contentStyles()">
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

  @Input() minWidth;

  /*
    Utils.
  */
  isInvalid(): boolean {
    return this.controlDir.control && ValidationHelper.showInvalid(this.controlDir, this.showValidation);
  }

  hasErrors() {
    if (this.controlDir.control === undefined) {
      return;
    }
    return ValidationHelper.getValidationCodes((<AbstractControlDirective>this.controlDir).control);
  }

  contentClasses() {
    if (this.noLabel) {
      return { 'container' : true, 'mr-4' : true};
    }
    return { 'col-sm-10': !this.showValidation, 'container': !this.showValidation, 'mr-2': !this.showValidation};
  }

  contentStyles() {
    if (this.minWidth) {
      return { 'min-width' : this.minWidth };
    }
    return {};
  }
}

