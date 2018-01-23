import {
  ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnChanges, OnInit, Optional, Self
} from '@angular/core';
import {
  ControlValueAccessor, NgControl
} from '@angular/forms';
import {Base} from '../../../admin/common/base.model';
import {CommonService} from '../../../admin/common/common.service';
import {AuthService} from '../../../auth/auth.service';

// declare var jquery: any;   // not required
declare var $: any;   // not required

@Component({
  selector: 'app-control-select-model',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template:
     `
      <app-form-layout [label]="label" [prepend]="'university'">

          <select class="custom-select select2-single" [ngClass]="{'is-valid': isValid(), 'is-invalid': isInvalid()}">
            <option *ngFor="let item of items" [value]=item.getId() [selected]="isSelected(item.getId())">
              {{ item.getLabel() }}
            </option>
          </select>

    </app-form-layout>
    `,
})
export class FormTemplateSelectModelComponent implements ControlValueAccessor, OnInit, OnChanges {

  @Input() showValidation = false;

  @Input() label = 'label';

  @Input() items: Base[];

  @Input() path: string = null;     // relative path. Se popolato attiva la funzionalità ajax di select2.

  @Input() pathParams: {} = {};     // ajax params oltre il term di ricerca ex. { 'userId': '1'}

  selectedId;

  /**
   * Self permette di poter innestare form controls... ci assicuriamo
   * che sia esattamente quello fornito dal parent.
   * @param {NgControl} controlDir
   */
  constructor(@Optional() @Self() public controlDir: NgControl,
              private ref: ChangeDetectorRef,
              private authService: AuthService) {
    controlDir.valueAccessor = this;
  }

  ngOnInit() {

    const control = this.controlDir.control;

    // se volessi aggiungere dei validatori di default al tag, nell'esempio required.
    // const validators = control.validator ? [control.validator, Validators.required] : Validators.required;
    const validators = control.validator;
    control.setValidators(validators);
    control.updateValueAndValidity();

    this.initializeSelect2();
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

  /**
   * Inizializza la select2.
   *
   * TODO: se this.params cambia la select2 deve essere reinizializzata (in genere è fissato).
   */
  private initializeSelect2() {

    const obj = {
      theme: 'bootstrap',
      width: null,
      containerCssClass: ':all:'
    };

    if (this.path) {

      console.log('Programmo la parte ajax');

      const base = CommonService.BASE;

      this.authService.getRefreshedToken().subscribe(

        (token) => {
          obj['ajax'] = {
            'url': base + this.path + '?' + $.param(this.pathParams),
            'delay': '600',
            'headers': {
              'Authorization': 'Bearer' + token.access_token
            },
            'dataType': 'json'
          };

          console.log(obj);

          $('.select2-single, .select2-multiple').select2(obj);

          $('.select2-single, .select2-multiple').on('select2:select', this.select.bind(this));
        }
      );

    } else {

      $('.select2-single, .select2-multiple').select2(obj);

      $('.select2-single, .select2-multiple').on('select2:select', this.select.bind(this));
    }
  }

  ngOnChanges() {
    console.log('Ng on changes è stata chiamata');
    this.initializeSelect2();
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

  isSelected(value: any) {
    let selected = false;
    if (this.selectedId) {
      selected = this.selectedId === value;
    }
    return selected;
  }

}

