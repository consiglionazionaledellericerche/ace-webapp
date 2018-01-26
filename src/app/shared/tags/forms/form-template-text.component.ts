import {
  Component, ElementRef, Input, OnInit, Optional, Self, ViewChild
} from '@angular/core';
import {
  AbstractControlDirective, ControlValueAccessor, NgControl
} from '@angular/forms';

@Component({
  selector: 'app-control-text',
  template:
     `
      <app-form-layout
              [controlDir]="controlDir"
              [label]="label"
              [prepend]="prepend"
              [noLabel]="noLabel"
              [showValidation]="showValidation"
      >

        <input class="form-control"
             #input
             (input)="onChange($event.target.value)"
             (blur)="onTouched()"
             [disabled]="disabled"
             placeholder="{{ placeholder | translate }}"
             [ngClass]="{'is-valid': isValid(), 'is-invalid': isInvalid()}"
        >
        <div *ngIf="controlDir.dirty && controlDir.pending"
             [ngStyle]="{'position': 'absolute', 'top': '5px', 'right': '17px', 'z-index': '100'}">
          <i class="fa fa-circle-o-notch fa-spin fa-fw text-secondary"></i>
        </div>

      </app-form-layout>
    `,
})
export class FormTemplateTextComponent implements ControlValueAccessor, OnInit {

  @Input() disabled = false;

  @Input() label = null;

  @Input() noLabel = false;

  @Input() prepend = 'italic';

  @Input() placeholder = '';

  @Input() showValidation = true;

  @Input() focus = false;

  @ViewChild('input') input: ElementRef;

  // no-prepend o prepend (default italic)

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

    if (this.focus) {
      this.input.nativeElement.focus();
    }

  }

  /*
    ControlValueAccess Impl.
  */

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

  /*
  Utils.
   */

  isInvalid(): boolean {
    return this.showValidation
      && this.controlDir
      && !this.controlDir.pending && (this.controlDir.control.dirty || this.controlDir.control.touched)
      && !this.controlDir.control.valid;
  }

  isValid(): boolean  {
    return this.showValidation
      && this.controlDir
      && !this.controlDir.pending && (this.controlDir.control.dirty || this.controlDir.control.touched)
      && this.controlDir.control.valid;
  }

}

