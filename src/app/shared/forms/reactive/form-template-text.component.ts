import {Component, ElementRef, Input, OnInit, Self, ViewChild} from '@angular/core';
import {ControlValueAccessor, NgControl, Validators} from '@angular/forms';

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
        <div *ngIf="controlDir.pending" class="mt-1">
            <i class="fa fa-circle-o-notch fa-spin fa-fw text-success"></i>
        </div>
        <div class="invalid-feedback">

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
    this.errors();
    return this.controlDir && !this.controlDir.pending && (this.controlDir.control.dirty || this.controlDir.control.touched)
      && this.controlDir.control.valid;
  }
  errors() {
    let errors: string[] = [];
    for (let error of this.controlDir.errors) {
      console.log(error);
    }
  }

}

