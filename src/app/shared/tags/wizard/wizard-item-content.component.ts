import {Component, EventEmitter, Input, Output, ViewEncapsulation} from '@angular/core';

@Component({
  selector: 'app-wizard-item-content',
  template:
     `
    <!-- FORM -->
      <ng-content></ng-content>
      <div class="row">
        <div class="container">
          <button *ngIf="wizard.hasPrevious()"
                  (click)="back()"
                  [disabled]="!valid"
                  class="btn btn-info float-left mt-2 mb-2">Precedente</button>
          <button *ngIf="wizard.hasNext()"
                  (click)="next()"
                  [disabled]="!valid"
                  class="btn btn-info float-right mt-2 mb-2">Successivo</button>

          <button *ngIf="!wizard.hasNext() && wizardValid" class="btn btn-primary float-right mt-2 mb-2"
            (click)="onWizardSubmit.emit()">
            Salva In Gerarchia</button>
        </div>
      </div>
    `,
  styles:
      [],
  encapsulation: ViewEncapsulation.None
})
export class WizardItemContentComponent {

  constructor() {}

  @Input() wizard;

  @Input() valid;

  @Input() wizardValid = false;

  @Output() onWizardSubmit = new EventEmitter();

  public next() {
    this.wizard.next();
  }

  public back() {
    this.wizard.back();
  }

}

