import {
  ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnChanges, OnInit, Optional, Self
} from '@angular/core';
import {
  ControlValueAccessor, NgControl
} from '@angular/forms';
import {Base} from '../../../common/base.model';
import {AuthService} from '../../../auth/auth.service';
import {ValidationHelper} from '../../../common/validation-helper';
import {Enum} from '../../../common/enum.model';
import {ConfigService} from '../../../core/config.service';

// declare var jquery: any;   // not required
declare var $: any;   // not required

@Component({
  selector: 'app-control-select-model',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template:
     `
      <app-form-layout [controlDir]="controlDir"
                       [inline]="inline"
                       [label]="label"
                       [noLabel]="noLabel"
                       [prepend]="prepend"
                       [ttip]="ttip"
                       [append]="append"
                       [appendText]="appendText"
                       [prependText]="prependText"
                       [ttipAppend]="ttipAppend"
                       [showValidation]="showValidation"
                       [minWidth]="minWidth">

          <select class="custom-select select2-single"
                  [ngClass]="selectClasses()">
            <option *ngIf="allowClear"></option>
            <option *ngFor="let item of items" [value]=item.getId() [selected]="isItemSelected(item.getId())">
              {{ item.getLabel() }}
            </option>

            <option *ngFor="let item of enums" [value]=item.getEnumValue() [selected]="isEnumSelected(item.getEnumValue())">
              {{ item.getEnumValue() | translate }}
            </option>

            <option *ngIf="isSingleAsync() && selected" [value]="selected"> {{ selected.getLabel() }}</option>
          </select>

        <div *ngIf="showList()" class="col-12 p-0 mt-1">
            <ul class="list-group">
              <li *ngFor="let s of selected" class="list-group-item pt-1 pb-1 pr-1">{{ s.getLabel() }}
                <button type="button" class="btn btn-outline-secondary btn-sm float-right pt-0 pb-0 pl-1 pr-1"
                (click)="unselect(s)"
                >
                  <i class="fa fa-times"></i>
                </button>
              </li>
            </ul>
        </div>

    </app-form-layout>

    `
})
export class FormTemplateSelectModelComponent implements ControlValueAccessor, OnInit, OnChanges {

  @Input() inline = false;

  @Input() allowClear = false;

  @Input() placeholder;

  @Input() prepend;

  @Input() ttip;

  @Input() append;

  @Input() appendText;

  @Input() prependText;

  @Input() ttipAppend;

  @Input() showValidation = true;

  @Input() label = null;

  @Input() noLabel = false;

  @Input() minWidth; //  = '350px';

  @Input() items: Base[];

  @Input() enums: Enum[];

  @Input() path: string = null;     // relative path. Se popolato attiva la funzionalità ajax di select2.

  @Input() pathParams: {} = {};     // ajax params oltre il term di ricerca ex. { 'userId': '1'}

  @Input() template;

  @Input() multiple;

  selected;

  id = 'select' + this.randomId();

  /**
   * Self permette di poter innestare form controls... ci assicuriamo
   * che sia esattamente quello fornito dal parent.
   * @param {NgControl} controlDir
   */
  constructor(@Optional() @Self() public controlDir: NgControl,
              private ref: ChangeDetectorRef,
              private authService: AuthService,
              private configService: ConfigService) {
    controlDir.valueAccessor = this;
  }

  ngOnInit() {
    const control = this.controlDir.control;

    // se volessi aggiungere dei validatori di default al tag, nell'esempio required.
    // const validators = control.validator ? [control.validator, Validators.required] : Validators.required;
    const validators = control.validator;
    // console.log('I validatori sono', validators);
    control.setValidators(validators);
    control.updateValueAndValidity();

    this.initializeSelect2();
  }

  /**
   * Callback richiamata quando la select2 cambia valore.
   * @param e
   */
  private select(e) {

    const data = e.params.data;

    if (this.isSingleSync()) {
      this.updateSigleSync(data);
      return;
    }

    if (this.isSingleAsync()) {
      this.updateSigleAsync(data);
      return;
    }

    if (this.isMultiSync()) {
      this.updateMultiSync(data);
      return;
    }

    if (this.isMultiAsync()) {
      this.updateMultiAsync(data);
      return;
    }

    if (this.isEnum()) {
      this.updateEnum(data);
      return;
    }
  }

  private isSingleSync() {
    return !this.multiple && !this.path;
  }

  private isSingleAsync() {
    return !this.multiple && this.path;
  }

  private isEnum() {
    return this.enums;
  }

  private isMultiSync() {
    return this.multiple && !this.path;
  }

  private isMultiAsync() {
    return this.multiple && this.path;
  }

  private updateSigleSync(data) {
    // same value prevent change detection
    if (this.selected && this.selected.getId && this.selected.getId() === +data.id) {
      return;
    }
    // update value
    this.selected = this.items.filter((item) => item.getId() === +data.id)[0];
    this.onChange(this.selected);
    this.ref.detectChanges();
  }

  private updateSigleAsync(data) {
    // same value prevent change detection
    if (this.selected && this.selected.getId && this.selected.getId() === +data.id) {
      return;
    }
    // update value
    const base = {
      'id': +data.id,
      'entity': data.entity,
      'getLabel': () => data.text,
      'getId': () => +data.id // necessario per la conversione in json, vedi CommonService
    };
    this.selected = base;
    this.onChange(this.selected);
    this.ref.detectChanges();
  }

  private updateEnum(data) {
    // same value prevent change detection
    if (this.selected && this.selected.getEnumValue && this.selected.getEnumValue() === data.id) {
      return;
    }
    // update value
    this.selected = this.enums.filter( (en) => en.getEnumValue() === data.id)[0];
    this.onChange(this.selected);
    this.ref.detectChanges();
  }

  private updateMultiSync(data) {

    const s = this.cssSelector();
    $(s).val(null).trigger('change');

    if (!this.selected) {
      this.selected = [];
    }

    // same value prevent change detection
    if (this.selected.length > 0) {
      const values = this.selected.filter( item =>  item.getId() === +data.id);
      if (values.length > 0) {
        return;
      }
    }    // update value

    this.selected.push(this.items.filter((item) => item.getId() === +data.id)[0]);
    this.onChange(this.selected);
    this.ref.detectChanges();
  }

  private updateMultiAsync(data) {

    const s = this.cssSelector();
    $(s).val(null).trigger('change');

    if (!this.selected) {
      this.selected = [];
    }

    // same value prevent change detection
    if (this.selected.length > 0) {
      const values = this.selected.filter( item =>  item.getId() === +data.id);
      if (values.length > 0) {
        return;
      }
    }

    // update value
    const base = {
      'id': +data.id,
      'entity': data.entity,
      'getLabel': () => data.text,
      'getId': () => +data.id // necessario per la conversione in json, vedi CommonService
    };
    this.selected.push(base);

    this.onChange(this.selected);
    this.ref.detectChanges();
  }

  private unselect(e) {

    if (this.multiple) {
      const index = this.selected.indexOf(e, 0);
      if (index > -1) {
        this.selected.splice(index, 1);
      }

    } else {
      this.selected = null;
    }

    this.controlDir.control.updateValueAndValidity();
    this.onChange(this.selected);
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
      allowClear: this.allowClear,
      placeholder: this.placeholder,
      containerCssClass: ':all:',
      language: this.language()
    };

    if (this.template) {
      obj['escapeMarkup'] = function(markup) {
        return markup;
      };
      obj['templateResult'] = function(data) {
        if (data.entity) {
          return this.template(data.entity);
        }
        if (data instanceof Base) {
          return this.template(data); // TODO: verificarlo nel caso di not async.
        }
      }.bind(this);
      obj['templateSelection'] = function(data) {
        if (!this.selected) {
          return this.placeholder;
        }
        if (this.selected.entity) {
          return this.template(this.selected.entity, true);
        }
        return this.template(this.selected, true);
      }.bind(this);
    }

    const selector = this.cssSelector();

    if (this.path) {

      // console.log('Programmo la parte ajax');

      const base = this.configService.getApiBase();

      this.authService.getRefreshedToken().subscribe(

        (token) => {
          obj['ajax'] = {
            'url': base + this.path + '?' + $.param(this.pathParams),
            'delay': '600',
            'headers': {
              'Authorization': 'Bearer' + token.access_token
            },
            'dataType': 'json',
          };
          obj['minimumInputLength'] = 2;

          // console.log(obj);
          $(selector).select2(obj);
          $(selector).on('select2:select', this.select.bind(this));
          $(selector).on('select2:unselecting', this.unselect.bind(this));
        }
      );

    } else {
      $(selector).select2(obj);
      $(selector).on('select2:select', this.select.bind(this));
      $(selector).on('select2:unselecting', this.unselect.bind(this));
    }

    // FIX https://github.com/select2/select2/issues/4614
    const select2Instance = $(selector).data('select2');
    select2Instance.on('results:message', function(params){
      this.dropdown._resizeDropdown();
      this.dropdown._positionDropdown();
    });
  }

  ngOnChanges() {
    this.initializeSelect2();
  }

  /*
  ControlValueAccess Impl.
   */

  onChange(value: Base) {}

  onTouched = () => {};

  writeValue(value: any): void {
    this.selected = value;
    this.ref.detectChanges();
  }

  registerOnChange(fn: (value: Base) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  /*
  Utils.
   */

  isInvalid(): boolean {
    return ValidationHelper.showInvalid(this.controlDir, this.showValidation);
  }

  isValid(): boolean  {
    return ValidationHelper.showValid(this.controlDir, this.showValidation);
  }

  isItemSelected(value: any) {
    if (this.isSingleSync() || this.isSingleAsync()) {
      return this.selected ? this.selected.getId() === value : false;
    }
    if (this.isMultiSync()) {
      return false; // this.selected ? this.selected.filter(item => item === value).lenght > 0 : false;
    }
  }

  isEnumSelected(value: any) {
    return this.selected ? this.selected.getEnumValue() === value : false;
  }

  randomId() {
    return Math.floor(Math.random() * (1000 - 1 + 1)) + 1;
  }

  cssSelector() {
    return '.' + this.id;
  }

  selectClasses() {
    const classes = {
      'is-valid': this.isValid(),
      'is-invalid': this.isInvalid(),
    };
    classes[this.id] = true;
    return classes;
  }

  showList() {
    return this.multiple && this.selected && this.selected.length > 0;
  }

  /**
   * FIXME: integrare la traduzione select2.
   *
   * Questa traduzione è copiata dalla dist di select2.
   *
   * @returns
   */
  private language() {
    // Italian
    return {
      errorLoading: function () {
        return 'I risultati non possono essere caricati.';
      },
      inputTooLong: function (args) {
        const overChars = args.input.length - args.maximum;

        let message = 'Per favore cancella ' + overChars + ' caratter';

        if (overChars !== 1) {
          message += 'i';
        } else {
          message += 'e';
        }

        return message;
      },
      inputTooShort: function (args) {
        const remainingChars = args.minimum - args.input.length;

        const message = 'Per favore inserisci ' + remainingChars + ' o più caratteri';

        return message;
      },
      loadingMore: function () {
        return 'Caricando più risultati…';
      },
      maximumSelected: function (args) {
        let message = 'Puoi selezionare solo ' + args.maximum + ' element';

        if (args.maximum !== 1) {
          message += 'i';
        } else {
          message += 'o';
        }

        return message;
      },
      noResults: function () {
        return 'Nessun risultato trovato';
      },
      searching: function () {
        return 'Sto cercando…';
      }
    };
  }
}

