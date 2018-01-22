import {
  ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnInit, Optional, Self
} from '@angular/core';
import {
  AbstractControlDirective, ControlValueAccessor, NgControl
} from '@angular/forms';
import {ValidationHelper} from '../../validation/validation-helper';
import {Base} from '../../../admin/common/base.model';


declare var jquery: any;   // not required
// declare var $: any;   // not required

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
  selector: 'app-control-select-model',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template:
     `
    <div class="form-group row">
      <label for="descrizione" class="col-sm-2 col-form-label text-right"> {{ label | translate }} </label>
      <div class="col-sm-10">
        <div class="input-group input-group mb-2">
          <div class="input-group-prepend">
            <div class="input-group-text"><i class="fa fa-university" aria-hidden="true"></i></div>
          </div>
          <select class="custom-select select2-single"
                  [ngClass]="{'is-valid': isValid(), 'is-invalid': isInvalid()}">
            <option *ngFor="let item of items" [value]=item.getId() [selected]="isSelected(item.getId())">
              {{ item.getLabel() }}
            </option>
          </select>
        </div>
        <div *ngIf="controlDir.pending" [ngStyle]="{'position': 'absolute', 'top': '5px', 'right': '17px'}">
          <i class="fa fa-circle-o-notch fa-spin fa-fw text-secondary"></i>
        </div>

        <div *ngIf=isInvalid() >
          <div *ngFor="let error of errors()" class="text-danger">
            <small>{{ error | translate }}</small>
          </div>
        </div>
        <div class="valid-feedback">
          <i class="fa fa-check" aria-hidden="true"></i>
        </div>
      </div>
    </div>
    `,
})
export class FormTemplateSelectModelComponent implements ControlValueAccessor, OnInit {

  @Input() showValidation = false;

  @Input() disabled = false;

  @Input() label = 'label';

  @Input() items: Base[];

  @Input() selectedId;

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

    // this.controlDir.control.valueChanges.subscribe(value => this.triggerSelect(value));

    jquery('.select2-single, .select2-multiple').select2( {
      theme: 'bootstrap',
      width: null,
      containerCssClass: ':all:'
    } );

    jquery('.select2-single, .select2-multiple').on('select2:select', this.select.bind(this));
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

