import {Component, ElementRef, Input, OnInit, Optional, Self, ViewChild} from '@angular/core';
import {ControlValueAccessor, NgControl, Validators} from '@angular/forms';
import {BsDatepickerConfig} from 'ngx-bootstrap';
import {BsDatepickerContainerComponent} from 'ngx-bootstrap/datepicker/themes/bs/bs-datepicker-container.component';
import {BsDatepickerDirective} from 'ngx-bootstrap/datepicker';

@Component({
  selector: 'app-control-datepicker',
  template:
     `
   <div class="form-group row">
      <label for="descrizione" class="col-sm-2 col-form-label-sm text-right"> Data </label>
      <div class="col-sm-10">
        <input
          class="form-control form-control-sm"
          bsDatepicker
          #dp="bsDatepicker"
          #input
          (focus)="dp.show()"
          (bsValueChange)="change($event)"
          (blur)="onTouched()"
          [disabled]="disabled"
          type="text"
          [bsConfig]="bsConfig"
          [ngClass]="{'is-valid': isValid(), 'is-invalid': isInvalid()}"
        >
        <div class="invalid-feedback">
          {{ 'required' | translate }}
        </div>
       </div>
    </div>
    `,
  providers: [
    // {
    //   provide: NG_VALUE_ACCESSOR,
    //   multi: true,
    //   useExisting: FormTemplateTextComponent
    // },
    // {
    //   provide: NG_VALIDATORS,
    //   multi: true,
    //   useExisting: FormTemplateTextComponent
    // }
  ]
})
export class FormTemplateDatepickerComponent implements ControlValueAccessor, OnInit {

  @Input() disabled = false;

  @ViewChild('input') input: ElementRef;

  @ViewChild('datepicker') dp: BsDatepickerDirective;

  colorTheme = 'theme-dark-blue';

  bsConfig: Partial<BsDatepickerConfig> =
    Object.assign({}, { containerClass: this.colorTheme });

  onChange;

  /**
   * Self permette di poter innestare form controls... ci assicuriamo
   * che sia esattamente quello fornito dal parent.
   * Optional https://stackoverflow.com/questions/47886424/error-in-no-provider-for-ngcontrol-angular-aot/48156981#48156981
   * @param {NgControl} controlDir
   */
  constructor(@Optional() @Self() public controlDir: NgControl) {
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

  onTouched = () => {};

  writeValue(value: any): void {
    this.input.nativeElement.value = value;
  }

  registerOnChange(fn: (value: any) => void): void {
    this.onChange = fn;
  }

  change(value: Date[] ) {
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
    return this.controlDir && this.controlDir.control.touched && !this.controlDir.control.valid;
  }

  isValid(): boolean  {
    return this.controlDir && this.controlDir.control.touched && this.controlDir.control.valid;
  }

  open() {
    this.dp.show();
  }
}

