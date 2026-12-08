import {
  ChangeDetectionStrategy, ChangeDetectorRef, Component, EventEmitter, OnInit, Optional, Output, Self
} from '@angular/core';
import {ControlValueAccessor, NgControl} from '@angular/forms';
import {BsDatepickerConfig, BsLocaleService} from 'ngx-bootstrap/datepicker';
import { defineLocale } from 'ngx-bootstrap/chronos';
import { itLocale } from 'ngx-bootstrap/locale';
defineLocale('it', itLocale);
import {ValidationHelper} from '../../../common/validation/validation-helper';
import {FormCommonTag} from './form-common-tag';


@Component({
    selector: 'app-control-datepicker',
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
      <app-form-layout [controlDir]="controlDir"
                       [inline]="inline"
                       [noLabel]="noLabel"
                       [label]="label"
                       [prepend]="'calendar'"
                       [showValidation]="showValidation"
                       [appendText]="appendText"
                       [ttipAppend]="ttipAppend"
                       [ttip]="ttip">
          <!-- smartphone e tablet: selettore di data del sistema (rotelle su iOS, calendario su Android) -->
          <input *ngIf="nativePicker; else widget"
               class="form-control native-date"
               type="date"
               [value]="nativeValue"
               (change)="nativeChange($event)"
               (blur)="onTouched()"
               [disabled]="disabled"
               [ngClass]="classes()"
          >
          <ng-template #widget>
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
          </ng-template>
      </app-form-layout>
  `,
    standalone: false
})
export class FormTemplateDatepickerComponent extends FormCommonTag implements ControlValueAccessor, OnInit {

  colorTheme = 'theme-dark-blue';

  bsValue: Date;

  /**
   * Su dispositivi touch (smartphone, tablet) si usa il campo data nativo del sistema al posto del calendario
   * di ngx-bootstrap, scomodo da usare con le dita.
   */
  readonly nativePicker = typeof window !== 'undefined' && !!window.matchMedia
    && window.matchMedia('(pointer: coarse)').matches;

  /** Valore del campo nativo, nel formato aaaa-mm-gg. */
  nativeValue = '';

  @Output() onChangeEvent = new EventEmitter<any>();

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
    super();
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

  writeValue(value: Date | string): void {
    if (value) {
      const date = value instanceof Date ? value : FormTemplateDatepickerComponent.parse(String(value));
      this.bsValue = date;
      this.nativeValue = FormTemplateDatepickerComponent.format(date);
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

  /** Il campo nativo restituisce aaaa-mm-gg (o vuoto): si passa al form una Date, come fa il calendario. */
  nativeChange(event: Event) {
    const raw = (event.target as HTMLInputElement).value;
    this.nativeValue = raw;
    const date = raw ? FormTemplateDatepickerComponent.parse(raw) : null;
    this.bsValue = date;
    this.change(date);
  }

  /** aaaa-mm-gg alla mezzanotte locale (new Date('aaaa-mm-gg') la interpreterebbe in UTC). */
  private static parse(value: string): Date {
    const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
    if (match) {
      return new Date(+match[1], +match[2] - 1, +match[3]);
    }
    const date = new Date(value);
    return isNaN(date.getTime()) ? null : date;
  }

  private static format(date: Date): string {
    if (!date || isNaN(date.getTime())) {
      return '';
    }
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  }

  change(value: Date) {
    this.onChange(value);
    this.onChangeEvent.emit(value);
  }

  classes() {
    return {
      // 'is-valid': this.isValid(),
      'is-invalid': this.isInvalid()
    };
  }
}

