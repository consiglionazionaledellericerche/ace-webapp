import {Component, Input, Output, EventEmitter} from '@angular/core';
import {AbstractControlDirective, NgControl} from '@angular/forms';
import {ValidationHelper} from '../../../common/validation/validation-helper';
import {Helpers} from '../../../common/helpers/helpers';

@Component({
    selector: 'app-form-layout',
    template: `
    <div class="mb-1 my-form-layout-row" [ngClass]="{ 'row': !inline}" >

      <label *ngIf="!noLabel" for="descrizione" [ngClass]="labelClasses()">
        {{ getLabel() | translate }}
      </label>

      <!--<div [ngClass]="contentClasses()" [ngStyle]="contentStyles()">-->
        <div class="input-group align-items-center" [ngClass]="contentClasses()">

          <div *ngIf="prepend || prependText" class="input-group-prepend" tooltip="{{ ttip | translate }}">
            <div class="input-group-text">
              <i class="fa fa-{{ prepend }}" aria-hidden="true"></i>
              {{ prependText }}
            </div>
          </div>

          <ng-content></ng-content>

          <div *ngIf="append || appendText" class="input-group-append" tooltip="{{ ttipAppend | translate }}" placement="left">
            <!-- azione (es. aggiungi/rimuovi): un vero pulsante; le classi extra di "append" vanno sul pulsante,
                 non sull'icona (con "btn" sull'icona Bootstrap Italia cambiava il font e il glifo non compariva) -->
            <button *ngIf="isAppendAction()" type="button" class="btn btn-sm ace-append-btn"
                    [ngClass]="appendClasses()"
                    [attr.aria-label]="ttipAppend | translate"
                    (click)="runOnAppendClick()">
              <i *ngIf="append" class="fa fa-{{ appendIcon() }}" aria-hidden="true"></i>
              {{ appendText }}
            </button>
            <div *ngIf="!isAppendAction()" class="input-group-text">
              <i *ngIf="append" class="fa fa-{{ appendIcon() }}" [ngClass]="appendClasses()" aria-hidden="true"></i>
              {{ appendText }}
            </div>
          </div>

        </div>
      <!--</div>-->
    </div>
    <div *ngIf="showValidation">
      <div *ngIf=isInvalid()>
        <div class="row">
          <div class="offset-sm-2 ps-3">
            <div *ngFor="let error of hasErrors()" class="text-danger"><small class="align-top">{{ error | translate }}</small></div>
          </div>
        </div>
      </div>
      <div *ngIf=!isInvalid()>
        &nbsp; </div>
    </div>
    `,
    styles: [
        '.input-group-append { height: 100%; display: flex; align-items: center; }',
        '.ace-append-btn { display: inline-flex; align-items: center; justify-content: center;'
          + ' min-width: 2.25rem; height: 2.25rem; padding: 0 .5rem; margin-left: .25rem; box-shadow: none; border-radius: 4px; }',
        '.ace-append-btn, .ace-append-btn:hover { text-decoration: none; }',
        '.ace-append-btn .fa { font-size: 1rem; line-height: 1; }',
        '.ace-append-btn.btn-link:hover { background-color: rgba(0, 0, 0, .05); }',
        '.input-group-prepend { height: 100%;  }'
    ],
    standalone: false
})
export class FormLayoutComponent {

  @Input() inline = false;

  @Input() label;

  @Input() noLabel = false;

  @Input() prepend = null;

  @Input() append = null;

  @Input() appendText = null;

  @Input() prependText = null;

  @Input() controlDir: NgControl = null;

  @Input() showValidation = true;

  @Input() ttip;

  @Input() ttipAppend;

  @Input() checkbox = false;

  @Input() appendParam;

  @Output() public onAppendClick = new EventEmitter();

  /** forza la modalità pulsante (chi incapsula il layout inoltra sempre il click) */
  @Input() appendAction: boolean = null;
  
  /*
    Utils.
  */
  isInvalid(): boolean {
    return this.controlDir && this.controlDir.control && ValidationHelper.showInvalid(this.controlDir, this.showValidation);
  }

  isValid(): boolean  {
    // return false;
    return this.controlDir && this.controlDir.control && ValidationHelper.showValid(this.controlDir, this.showValidation);
  }

  hasErrors() {
    if (!this.controlDir || !this.controlDir.control) {
      return;
    }
    return ValidationHelper.getValidationCodes((<AbstractControlDirective>this.controlDir).control);
  }

  labelClasses() {
    return {
      'col-sm-2': !this.inline,
      'col-form-label': !this.inline,
      'text-sm-end': true,
      'text-xs-left': true,
      'pt-0' : this.checkbox
    };
  }

  contentClasses() {
    return {
      'col-sm-10': !this.inline
    };
  }

  getLabel() {
    if (this.label) {
      return this.label;
    }
    if (this.controlDir) {
      if (this.controlDir.control) {
        return Helpers.getLabelFromControl(this.label, this.controlDir);
      }
      return this.controlDir.name;
    }
  }

  /** il primo elemento di "append" è l'icona Font Awesome, gli altri sono classi aggiuntive */
  appendIcon(): string {
    return (this.append || '').trim().split(/\s+/)[0];
  }

  appendClasses(): string[] {
    return (this.append || '').trim().split(/\s+/).slice(1)
      .filter(c => c && c !== 'btn' && c !== 'btn-sm');
  }

  /** pulsante solo se qualcuno ascolta il click (le icone "info" restano semplici indicatori) */
  isAppendAction(): boolean {
    return this.appendAction ?? this.onAppendClick.observed;
  }

  runOnAppendClick(): void {
    this.onAppendClick.emit(this.appendParam);
  }
}

