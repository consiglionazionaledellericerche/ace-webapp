import {
  ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, Input, OnInit, Optional, Self,
  ViewChild
} from '@angular/core';
import {
  AbstractControl,
  AbstractControlDirective, ControlValueAccessor, FormGroup, NgControl, Validators
} from '@angular/forms';
import {ValidationHelper} from '../../validation/validation-helper';

/**
 * Form field text.
 *
 * @Input() disabled disabilita il field
 *
 * Features:
 * 1) Rotellina in caso di field pending (in attesa di una validazione asincrona).
 * 2) Messaggi di validazione in caso di errore.
 *
 */
@Component({
  selector: 'app-control-text',
  template:
     `
   <div class="form-group row">
      <label for="descrizione" class="col-sm-2 col-form-label text-right"> {{ label | translate }} </label>
      <div class="col-sm-10">

        <input class="form-control"
             #input
             (input)="onChange($event.target.value)"
             (blur)="onTouched()"
             [disabled]="disabled"
             [ngClass]="{'is-valid': isValid(), 'is-invalid': isInvalid()}"
        >

          <div *ngIf="controlDir.pending" [ngStyle]="{'position': 'absolute', 'top': '5px', 'right': '17px'}">
            <i class="fa fa-circle-o-notch fa-spin fa-fw text-secondary"></i>
          </div>

        <div *ngIf=isInvalid() >
          <div *ngFor="let error of errors()" class="text-danger">
            <small>{{ error | translate }}</small>
          </div>
        </div>
        <!--<div class="valid-feedback">-->
          <!--<i class="fa fa-check" aria-hidden="true"></i>-->
        <!--</div>-->
      </div>
    </div>
    `,
})
export class FormTemplateTextComponent implements ControlValueAccessor, OnInit {

  @Input() disabled = false;

  @Input() label = null;

  @ViewChild('input') input: ElementRef;

  /**
   * Self permette di poter innestare form controls... ci assicuriamo
   * che sia esattamente quello fornito dal parent.
   * @param {NgControl} controlDir
   */
  constructor(@Optional() @Self() public controlDir: NgControl) {
    controlDir.valueAccessor = this;
  }

  ngOnInit() {
    const control = this.controlDir.control;

    if (this.label == null) {
      const abstractControl = (<AbstractControlDirective>this.controlDir).control;
      const formGroup = abstractControl.parent.controls;
      this.label = Object.keys(formGroup).find(name => abstractControl === formGroup[name]) || null;
    }

    // se volessi aggiungere dei validatori di default al tag, nell'esempio required.
    // const validators = control.validator ? [control.validator, Validators.required] : Validators.required;
    const validators = control.validator;
    control.setValidators(validators);
    control.updateValueAndValidity();
  }

  /*
  Call back da chiamare all'interno del controller se voglio forzare gli eventi di change e touched.
   */

  onChange = (value: string) => {};

  onTouched = () => {};

  /*
  ControlValueAccess Impl.
   */

  writeValue(value: any): void {
    this.input.nativeElement.value = value;
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  /*
  Utils.
   */
  isInvalid(): boolean {
    return this.controlDir && !this.controlDir.pending && (this.controlDir.control.dirty || this.controlDir.control.touched)
      && !this.controlDir.control.valid;
  }

  isValid(): boolean  {
    return this.controlDir && !this.controlDir.pending && (this.controlDir.control.dirty || this.controlDir.control.touched)
      && this.controlDir.control.valid;
  }

  errors() {
    return ValidationHelper.getValidationCodes((<AbstractControlDirective>this.controlDir).control);
  }

}

