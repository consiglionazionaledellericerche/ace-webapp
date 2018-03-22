import {Component, EventEmitter, Input, Output, ViewEncapsulation} from '@angular/core';
import {Base} from '../../../common/model/base.model';
import {ActivatedRoute, Router} from '@angular/router';
import {TableRow} from '../../../common/model/table-row.model';
import {Wizard} from '../../../common/model/wizard.model';

@Component({
  selector: 'app-wizard',
  template:
     `
    <div class="card">
      <div class="card-body p-4">
        <ul class="nav nav-pills nav-fill">
          <li *ngFor="let item of wizard.items" class="nav-item"
              app-wizard-item
              [icon]="item.icon"
              [active]="wizard.isActive(item.id)">
        </ul>
        <hr>
        <ng-content></ng-content>
        <button *ngIf="wizard.hasPrevious()" class="btn btn-secondary float-left mt-2 mb-2" (click)="back()">Precedente</button>
        <button *ngIf="wizard.hasNext()" class="btn btn-secondary float-right mt-2 mb-2" (click)="next()">Successivo</button>
      </div>
    </div>
    `,
  styles:
      [],
  encapsulation: ViewEncapsulation.None
})
export class WizardComponent {

  constructor() {}

  @Input() wizard: Wizard;

  public next() {
    this.wizard.next();
  }

  public back() {
    this.wizard.back();
  }

}

