import {Component, ElementRef, Input, OnInit, Self, ViewChild} from '@angular/core';
import {
  AbstractControl, AbstractControlDirective, ControlValueAccessor, NgControl, ValidationErrors,
  Validators
} from '@angular/forms';
import {ValidationHelper} from '../../validation/validation-helper';

@Component({
  selector: 'app-control-text',
  template:
     `
   <div class="form-group row">
      <label for="descrizione" class="col-sm-2 col-form-label-sm text-right"> Descrizione </label>
      <div class="col-sm-10">

        <input class="form-control form-control-sm"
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

  @ViewChild('input') input: ElementRef;

  /**
   * Self permette di poter innestare form controls... ci assicuriamo
   * che sia esattamente quello fornito dal parent.
   * @param {NgControl} controlDir
   */
  constructor(@Self() public controlDir: NgControl) {
    controlDir.valueAccessor = this;
  }

  ngOnInit() {
    const control = this.controlDir.control;
    const validators = control.validator
      ? [control.validator, Validators.required]
      : Validators.required;
    control.setValidators(validators);
    control.updateValueAndValidity();
  }

  onChange = (value: string) => {};

  onTouched = () => {};

  writeValue(value: any): void {
    this.input.nativeElement.value = value;
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState?(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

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

