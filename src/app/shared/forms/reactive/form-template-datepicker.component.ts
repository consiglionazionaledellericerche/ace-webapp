import {
    Component, Input, ChangeDetectionStrategy, OnInit, ElementRef, OnDestroy, Output,
    EventEmitter
} from '@angular/core';
import {ControlContainer, FormControl, FormGroup} from '@angular/forms';
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/observable/fromEvent';

@Component({
    selector: 'app-form-template-datepicker',
    template:
      `
    <ng-container [formGroup]="group.control">
    <div class="form-group row">
      <label for="descrizione" class="col-2 col-form-label"> Data </label>
      <div class="col-10">
        <input
             class="form-control"
             type="text"
             id="data"
             formControlName="data"
             required
        >
      </div>
    </div>
    </ng-container>
  `

})
export class FormTemplateDatepickerComponent {

    // Mantengo alcuni riferimenti del component per poter forzare la chiusura del datepicker.
    // https://github.com/ng-bootstrap/ng-bootstrap/issues/783
    // dynamicId -> contiene il riferimento al datepicker
    // _eref     -> contiene il riferimento al component app-datepicker
    // Verificare lo stato della issue ed eliminare nel caso openDatepicker e ngOnInit a quel punto inutili.

    constructor(public group: ControlContainer) { }
}
