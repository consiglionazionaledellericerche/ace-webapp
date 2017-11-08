import {
    Component, Input, ChangeDetectionStrategy, OnInit, ElementRef, OnDestroy, Output,
    EventEmitter
} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/observable/fromEvent';

@Component({
    selector: 'app-datepicker',
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './datepicker.component.html'
})
export class DatepickerComponent implements OnInit, OnDestroy {

    @Input() parent: FormGroup;
    @Input() placeholder = 'Data';
    @Input() name = 'datepicker';
    @Input() currentDate: Date;
    @Output() selected = new EventEmitter<Date>();

    ngbDate;
    dynamicId;
    obs;

    // Mantengo alcuni riferimenti del component per poter forzare la chiusura del datepicker.
    // https://github.com/ng-bootstrap/ng-bootstrap/issues/783
    // dynamicId -> contiene il riferimento al datepicker
    // _eref     -> contiene il riferimento al component app-datepicker
    // Verificare lo stato della issue ed eliminare nel caso openDatepicker e ngOnInit a quel punto inutili.

    constructor(private _eref: ElementRef) { }

    public openDatepicker(id) {
        this.dynamicId = id;
    }

    public ngOnInit() {
        this.obs = Observable.fromEvent(document, 'click').subscribe(event => {
            if (this.dynamicId && !this._eref.nativeElement.contains((<MouseEvent>event).target)) {
                this.dynamicId.close();
            }
        });
        if (this.currentDate) {
            this.ngbDate = {
                year: this.currentDate.getUTCFullYear(),
                month: this.currentDate.getUTCMonth() + 1,
                day: this.currentDate.getUTCDate()
            };
        }
        if (!this.parent) {
            this.parent = new FormGroup({
                'datepicker': new FormControl(null),
            });
        }
    }

    public itemSelected(item) {
        this.currentDate = new Date(item.year, item.month, item.day);
        this.selected.emit(this.currentDate);
    }

    public ngOnDestroy() {
        this.obs.unsubscribe();
    }

}
