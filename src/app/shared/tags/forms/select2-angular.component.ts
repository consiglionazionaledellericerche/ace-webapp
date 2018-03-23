import {
  ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnChanges, OnInit, Optional, Self
} from '@angular/core';
import {
  ControlValueAccessor, NgControl
} from '@angular/forms';
import {Base} from '../../../common/model/base.model';
import {AuthService} from '../../../auth/auth.service';
import {ValidationHelper} from '../../../common/validation/validation-helper';
import {Enum} from '../../../common/model/enum.model';
import {ConfigService} from '../../../core/config.service';

// declare var jquery: any;   // not required
declare var $: any;   // not required

export abstract class Select2AngularComponent {

  public static ADD_ANOTHER = 'Aggiungi altri elementi';

  @Input() allowClear = false;

  @Input() placeholder;

  @Input() path: string = null;     // relative path. Se popolato attiva la funzionalità ajax di select2.

  @Input() pathParams: {} = {};     // ajax params oltre il term di ricerca ex. { 'userId': '1'}

  @Input() template: () => string;

  @Input() baseBuilder;

  @Input() multiple;

  id = 'select' + this.randomId();

  asyncInitialized = false;

  constructor(protected authService: AuthService,
              protected configService: ConfigService) {
  }

  protected abstract select(e);

  protected abstract unselect(e);

  protected abstract getSelected();

  /**
   * Inizializza la select2.
   *
   * TODO: se this.params cambia la select2 deve essere reinizializzata (in genere è fissato).
   */
  protected initializeSelect2() {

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
          return this.template(this.baseBuilder(data.entity));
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
          return this.template(this.baseBuilder(this.selected.entity), true, Select2AngularComponent.ADD_ANOTHER);
        }
        return this.template(this.selected, true, Select2AngularComponent.ADD_ANOTHER);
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

          // l'inizializzazione async deve avvenire prima di costruire la select2, altrimenti si crea la option
          // visualizzata duplicata. Indagare se serve.
          this.asyncInitialValue();
          this.asyncInitialized = true;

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

    this.fixDropDown();

  }

  /**
   * Create the selected option and append to Select2 (single async version).
   */
  private asyncInitialValue() {
    if (!this.asyncInitialized && this.path && !this.multiple && this.getSelected()) {
      const selector = this.cssSelector();
      const selected = this.getSelected();
      console.log(selected.getLabel());
      console.log(selected.getId());
      const option = new Option(this.getSelected().getLabel(), this.getSelected().getId(), true, true);
      $(selector).append(option).trigger('change');
      // manually trigger the `select2:select` event
      $(selector).trigger({
        type: 'select2:select',
        params: {
          data: this.getSelected()
        }
      });
    }
  }

  /**
   * FIX https://github.com/select2/select2/issues/4614
   */
  private fixDropDown() {
    const selector = this.cssSelector();
    const select2Instance = $(selector).data('select2');
    select2Instance.on('results:message', function(params){
      this.dropdown._resizeDropdown();
      this.dropdown._positionDropdown();
    });
  }


  randomId() {
    return Math.floor(Math.random() * (1000 - 1 + 1)) + 1;
  }

  cssSelector() {
    return '.' + this.id;
  }

  /**
   * FIXME: integrare la traduzione select2.
   *
   * Questa traduzione è copiata dalla dist di select2.
   *
   * @returns
   */
  protected language() {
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

