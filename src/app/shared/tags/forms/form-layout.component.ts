import {Component, Input} from '@angular/core';
import {AbstractControlDirective, NgControl} from '@angular/forms';
import {ValidationHelper} from '../../../common/validation-helper';

@Component({
  selector: 'app-form-layout',
  template:
     `
    <div class="form-group mb-1" [ngClass]="{ 'row': !inline}" >

      <label *ngIf="!noLabel" for="descrizione" [ngClass]="labelClasses()">
        {{ label | translate }}
      </label>

      <div [ngClass]="contentClasses()" [ngStyle]="contentStyles()">
        <div class="input-group input-group">

          <div *ngIf="prepend" class="input-group-prepend" tooltip="{{ ttip }}">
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

  @Input() inline = false;

  @Input() label = '';

  @Input() noLabel = false;

  @Input() prepend = null;

  @Input() controlDir: NgControl = null;

  @Input() showValidation = true;

  @Input() ttip;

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

  labelClasses() {
    return {
      'col-sm-2': true,
      'col-form-label': true,
      'text-sm-right': true,
      'text-xs-left': true
    };
  }

  contentClasses() {
    if (this.noLabel) {
      return {
        'mr-2' : true
      };
    }
    return {
      'col-sm-10': true
    };
  }

  contentStyles() {
    if (this.minWidth) {
      return { 'min-width' : this.minWidth };
    }
    return {};
  }
}

