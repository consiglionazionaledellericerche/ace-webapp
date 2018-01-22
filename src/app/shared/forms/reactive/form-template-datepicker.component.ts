import {
  ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, Input, OnInit, Optional,
  Self, ViewChild
} from '@angular/core';
import {ControlValueAccessor, NgControl, Validators} from '@angular/forms';
import {BsDatepickerConfig} from 'ngx-bootstrap';
import {AdminService} from '../../../admin/admin.service';

@Component({
  selector: 'app-control-datepicker',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template:
     `
     <div class="form-group row">
      <label for="descrizione" class="col-sm-2 col-form-label text-right"> Data </label>
      <div class="col-sm-10">
        <div class="input-group input-group mb-2">
          <div class="input-group-prepend">
            <div class="input-group-text"><i class="fa fa-calendar" aria-hidden="true"></i></div>
          </div>
          <input class="form-control"
               type="text"
               #dp="bsDatepicker"
               bsDatepicker
               (bsValueChange)="change($event)"

               (blur)="onTouched()"
               [bsConfig]="bsConfig"
               [(bsValue)]="bsValue"

               [disabled]="disabled"
               [ngClass]="{'is-valid': isValid(), 'is-invalid': isInvalid()}"
          >
        <div class="invalid-feedback">
          {{ 'required' | translate }}
        </div>
       </div>
       </div>
    </div>
  `
})
export class FormTemplateDatepickerComponent implements ControlValueAccessor, OnInit {

  @Input() disabled = false;

  @Input() showValidation = false;

  colorTheme = 'theme-dark-blue';

  bsValue: Date;

  bsConfig: Partial<BsDatepickerConfig> =
    Object.assign({}, { containerClass: this.colorTheme });

  /**
   * Self permette di poter innestare form controls... ci assicuriamo
   * che sia esattamente quello fornito dal parent.
   * Optional https://stackoverflow.com/questions/47886424/error-in-no-provider-for-ngcontrol-angular-aot/48156981#48156981
   * @param {NgControl} controlDir
   */
  constructor(@Optional() @Self() public controlDir: NgControl, private ref: ChangeDetectorRef) {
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

  onChange(value: Date) {}

  onTouched = () => {};

  writeValue(value: Date): void {
    if (value) {
      this.bsValue = value;
      this.ref.detectChanges();
      // this.input.nativeElement.value = this.formatDate(value);
    } else {
      // this.input.nativeElement.value = '';
    }
  }

  registerOnChange(fn: (value: any) => void): void {
    this.onChange = fn;
  }

  change(value: Date) {
    // Angular does not know that the value has changed
    // from our component, so we need to update her with the new value.
    this.onChange(value);
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState?(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  isInvalid(): boolean {
    return this.controlDir
      && this.showValidation
      && this.controlDir.control.touched && !this.controlDir.control.valid;
  }

  isValid(): boolean  {
    return this.controlDir
      && this.showValidation
      && this.controlDir.control.touched && this.controlDir.control.valid;
  }
}

