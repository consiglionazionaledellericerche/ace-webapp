import {Component, Input, OnInit, Optional, Self} from '@angular/core';
import {
  ControlValueAccessor, NgControl
} from '@angular/forms';
import {CheckboxModel} from '../../../common/model/checkbox.model';
import {FormCommonTag} from './form-common-tag';
import { ValidationHelper } from '../../../common/validation/validation-helper';

@Component({
    selector: 'app-control-checkbox',
    template: `
      <app-form-layout
              [controlDir]="controlDir"
              [inline]="inline"
              [label]="label"
              [prepend]="prepend"
              [ttip]="ttip"
              [append]="append"
              [ttipAppend]="ttipAppend"
              [noLabel]="noLabel"
              [showValidation]="showValidation"
              [checkbox]="true"
      >

        @if (toggle && booleanBox && options?.length) {
          <!-- toggle Bootstrap Italia per i valori booleani -->
          <div class="toggles ace-toggle">
            <label [for]="uid + options[0].id">
              <input type="checkbox"
                     [id]="uid + options[0].id"
                     [checked]="options[0].selected"
                     [disabled]="disabled"
                     [attr.aria-label]="(label || controlDir?.name) | translate"
                     (change)="change($event.target.checked, options[0])">
              <span class="lever"></span>
            </label>
          </div>
          @if (isInvalid()) {
            <div class="ace-toggle-error">
              <span class="badge bg-danger">{{ errorMessage | translate }}</span>
            </div>
          }
        } @else {
          <div class="form-check">
            <div #checkbox>

              <div class="d-inline" *ngFor="let option of options">
                <!-- un solo input con [checked] e label collegata allo stesso id:
                     prima l'id dell'input e il "for" della label erano diversi e,
                     con lo stile Bootstrap Italia (input nascosto, casella disegnata
                     dalla label), il click non deselezionava la casella -->
                <input class="form-check-input"
                       type="checkbox"
                       [checked]="option.selected"
                       [disabled]="disabled"
                       value="{{ option.value }}"
                       (change)="change($event.target.checked, option)"
                       [id]="uid + option.id">
                <label class="form-check-label" [for]="uid + option.id">
                  {{ option.label | translate }}
                </label>
                @if (isInvalid()) {
                  <label class="badge bg-danger">
                    {{ errorMessage | translate }}
                  </label>
                }
              </div>

            </div>
          </div>
        }

        <div *ngIf="controlDir.dirty && controlDir.pending"
             [ngStyle]="{'position': 'absolute', 'top': '5px', 'right': '17px', 'z-index': '100'}">
          <i class="fa fa-circle-o-notch fa-spin fa-fw text-secondary"></i>
        </div>

      </app-form-layout>
    `,
    standalone: false
})
export class FormTemplateCheckboxComponent extends FormCommonTag implements ControlValueAccessor, OnInit {

  private static counter = 0;

  /** prefisso univoco per gli id degli input (più checkbox nella stessa pagina) */
  public readonly uid = 'ace-chk-' + (++FormTemplateCheckboxComponent.counter) + '-';

  /** se true e il valore è booleano, mostra un toggle invece della casella */
  @Input() toggle = false;

  @Input() options: CheckboxModel[];

  @Input() booleanBoxDisabled = false;

  @Input() errorMessage = 'Valore non consentito!';

  booleanBox = false;

  /**
   * Self permette di poter innestare form controls... ci assicuriamo
   * che sia esattamente quello fornito dal parent.
   * @param {NgControl} controlDir
   */
  constructor(@Optional() @Self() public controlDir: NgControl) {
    super();
    controlDir.valueAccessor = this;
  }

  ngOnInit() {
    const control = this.controlDir.control;

    // se volessi aggiungere dei validatori di default al tag, nell'esempio required.
    // const validators = control.validator ? [control.validator, Validators.required] : Validators.required;
    const validators = control.validator;
    control.setValidators(validators);
    control.updateValueAndValidity();
  }

  change(checked: boolean, option: CheckboxModel) {
    // console.log(checked);
    // console.log(option);
    option.selected = checked;
    this.onTouched();

    if (this.booleanBox) {
      // nel caso di boolean box ritorno il valore.
      // console.log(option.selected);
      this.onChange(option.selected);
      return;
    }

    // altrimenti ritorno la lista di valori
    // console.log(this.options);
    this.onChange(this.options);
  }

  /*
    ControlValueAccess Impl.
  */

  onChange = (value: any) => {};

  onTouched = () => {};

  writeValue(value: any): void {
    if (typeof(value) === 'boolean') {
      // trasformo il valore boolean nella checkbox
      this.booleanBox = true;
      this.options = CheckboxModel.booleanBox(value, this.booleanBoxDisabled);
      return;
    }
    if (value) {
      this.options = value;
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

  isInvalid(): boolean {
    return this.showValidation
    && this.controlDir
    && this.controlDir.control
    && !this.controlDir.pending
    && !this.controlDir.control.valid;
  }
  
}

