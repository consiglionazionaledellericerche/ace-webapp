import {
  ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnInit, Optional, Self
} from '@angular/core';
import {
  AbstractControlDirective, ControlValueAccessor, NgControl
} from '@angular/forms';
import {ValidationHelper} from '../../validation/validation-helper';
import {Base} from '../../../admin/common/base.model';

// declare var jquery: any;   // not required
declare var $: any;   // not required

@Component({
  selector: 'app-control-select-model',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template:
     `
    <app-form-layout [label]="label">

          <select class="custom-select select2-single" [ngClass]="{'is-valid': isValid(), 'is-invalid': isInvalid()}">
            <option *ngFor="let item of items" [value]=item.getId() [selected]="isSelected(item.getId())">
              {{ item.getLabel() }}
            </option>
          </select>

    </app-form-layout>
    `,
})
export class FormTemplateSelectModelComponent implements ControlValueAccessor, OnInit {

  @Input() showValidation = false;

  @Input() label = 'label';

  @Input() items: Base[];

  selectedId;

  /**
   * Self permette di poter innestare form controls... ci assicuriamo
   * che sia esattamente quello fornito dal parent.
   * @param {NgControl} controlDir
   */
  constructor(@Optional() @Self() public controlDir: NgControl, private ref: ChangeDetectorRef) {
    controlDir.valueAccessor = this;
  }

  ngOnInit() {

    const control = this.controlDir.control;

    // se volessi aggiungere dei validatori di default al tag, nell'esempio required.
    // const validators = control.validator ? [control.validator, Validators.required] : Validators.required;
    const validators = control.validator;
    control.setValidators(validators);
    control.updateValueAndValidity();

    $('.select2-single, .select2-multiple').select2( {
      theme: 'bootstrap',
      width: null,
      containerCssClass: ':all:'
    } );

    $('.select2-single, .select2-multiple').on('select2:select', this.select.bind(this));
  }

  /**
   * Callback richiamata quando la select2 cambia valore.
   * @param e
   */
  private select(e) {
    // console.log(data);
    const data = e.params.data;
    this.selectedId = data.id;
    this.onChange(data.id);
    this.ref.detectChanges();
  }

  /*
  ControlValueAccess Impl.
   */

  onChange(value: string) {}

  onTouched = () => {};

  writeValue(value: any): void {
    this.selectedId = value;
    this.ref.detectChanges();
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
    console.log('IsInvalid was called');
    return this.showValidation
      && this.controlDir
      && !this.controlDir.pending
      && (this.controlDir.control.dirty || this.controlDir.control.touched)
      && !this.controlDir.control.valid;
  }

  isValid(): boolean  {
    console.log('IsValid was called');
    return this.showValidation
      && this.controlDir
      && !this.controlDir.pending
      && (this.controlDir.control.dirty || this.controlDir.control.touched)
      && this.controlDir.control.valid;
  }

  errors() {
    return ValidationHelper.getValidationCodes((<AbstractControlDirective>this.controlDir).control);
  }

  isSelected(value: any) {
    let selected = false;
    if (this.selectedId) {
      selected = this.selectedId === value;
    }
    return selected;
  }

}

