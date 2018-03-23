import {
  ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnInit, Optional, Self
} from '@angular/core';
import {ControlValueAccessor, NgControl, Validators} from '@angular/forms';
import {BsDatepickerConfig, BsLocaleService, defineLocale, it} from 'ngx-bootstrap';
import {ValidationHelper} from '../../../common/validation/validation-helper';
defineLocale('it', it);

@Component({
  selector: 'app-control-datepicker',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template:
     `
      <app-form-layout [controlDir]="controlDir"
                       [inline]="inline"
                       [noLabel]="noLabel"
                       [label]="label"
                       [prepend]="'calendar'"
                       [showValidation]="showValidation"
                       [appendText]="appendText"
                       [ttipAppend]="ttipAppend"
                       [ttip]="ttip">
          <input class="form-control"
               type="text"
               #dp="bsDatepicker"
               bsDatepicker
               (bsValueChange)="change($event)"

               (blur)="onTouched()"
               [bsConfig]="bsConfig"
               [(bsValue)]="bsValue"

               [disabled]="disabled"
               [ngClass]="classes()"
          >
      </app-form-layout>
  `
})
export class FormTemplateDatepickerComponent implements ControlValueAccessor, OnInit {

  @Input() disabled = false;

  @Input() inline = false;

  @Input() showValidation = true;

  @Input() label = 'Data';

  @Input() noLabel = false;

  @Input() ttip;

  @Input() appendText;

  @Input() ttipAppend;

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
  constructor(@Optional() @Self() public controlDir: NgControl, private ref: ChangeDetectorRef,
              private _localeService: BsLocaleService) {
    this._localeService.use('it');
    controlDir.valueAccessor = this;
  }

  ngOnInit() {
    // const control = this.controlDir.control;
    // const validators = control.validator ? [control.validator, Validators.required] : Validators.required;
    // control.setValidators(validators);
    // control.updateValueAndValidity();
  }

  /*
  ControlValueAccess Impl.
  */

  onChange(value: Date) {}

  onTouched = () => {};

  writeValue(value: Date): void {
    if (value) {
      this.bsValue = value;
      this.ref.detectChanges();
    }
  }

  registerOnChange(fn: (value: any) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  /*
     Utils.
  */

  setDisabledState?(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  isInvalid(): boolean {
    return this.controlDir.control && ValidationHelper.showInvalid(this.controlDir, this.showValidation);
  }

  isValid(): boolean  {
    return this.controlDir.control && ValidationHelper.showValid(this.controlDir, this.showValidation);
  }

  change(value: Date) {
    this.onChange(value);
  }

  classes() {
    return {
      // 'is-valid': this.isValid(),
      'is-invalid': this.isInvalid()
    };
  }
}

