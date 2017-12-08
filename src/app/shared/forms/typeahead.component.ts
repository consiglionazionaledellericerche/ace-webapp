import {
    Component, Input, ChangeDetectionStrategy, OnInit, ViewChild, ElementRef, ChangeDetectorRef, Output, EventEmitter,
    OnChanges, SimpleChanges, OnDestroy
} from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/filter';
import 'rxjs/add/operator/debounceTime';
import 'rxjs/add/operator/distinctUntilChanged'

@Component({
    selector: 'app-typeahead',
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './typeahead.component.html'
})
export class TypeaheadComponent implements OnInit, OnChanges, OnDestroy {

    @Input() parent: FormGroup;
    @Input() placeholder = 'Filtra';
    @Input() name = 'typeahead';
    @Input() values = [];
    @Input() currentValue;
    @Output() selected = new EventEmitter<string>();

    /**
     * Campo input della form.
     */
    @ViewChild('realInput') realInput: ElementRef;

    /**
     * Campo typeahead per il filtraggio dei risultati.
     */
    @ViewChild('typeInput') typeInput: ElementRef;

    /**
     * Se sto digitando ...
     */
    typing = false;

    /**
     * Placeholder da visualizzare nel typeahead.
     */
    typingPlaceholder = 'Cerca';

    obs;

    constructor(private cdRef: ChangeDetectorRef, private _eref: ElementRef) {}

    /**
     * Prendo l'etichetta da un tipo generico. Spostare in un helper?
     * @param value
     * @returns {any}
     */
    static getLabel(value) {
        if (typeof value === 'string') {
            return value;
        }
        if (value.label) {
            return value.label;
        }
        if (value.descr) {
            return value.descr;
        }
        return value.toString();
    }

    /**
     * Funzione per il typeahead. Visualizza i risultati che contengono il term.
     */
    search = (text$: Observable<string>) =>
        text$
            .debounceTime(200)
            .distinctUntilChanged()
            .map(term => {
                return this.values
                    .filter( value => TypeaheadComponent.getLabel(value).toLowerCase().indexOf(term.toLowerCase()) > -1)
                    .slice(0, 10);
            })

    /**
     * Ascolto eventi fuori dal component per tornare alla modalità not-typing.
     * Se non sono in modalità ReactiveForm genero un parent fittizio.
     */
    ngOnInit() {
        this.obs = Observable.fromEvent(document, 'click').subscribe(event => {
            if (this.typing && !this._eref.nativeElement.contains((<MouseEvent>event).target)) {
                this.typing = false;
                this.cdRef.detectChanges();
            }
        });
        if (!this.parent) {
            this.parent = new FormGroup({
                'typeahead': new FormControl(null),
            });
        }
    }

    /**
     * Il currentValue potrebbe cambiare anche dal parent. Ascolto eventuali eventi di cambiamento.
     * @param changes
     */
    ngOnChanges(changes: SimpleChanges) {
        if (this.currentValue) {
            this.realInput.nativeElement.value = TypeaheadComponent.getLabel(this.currentValue);
        }
    }

    /**
     * Quando seleziono un item propago l'input event sul realInput.
     * @param e
     */
    itemSelected(e) {
        // console.log('itemSelected');
        // console.log(e);

        // Propago l'input event sul realInput.
        this.realInput.nativeElement.value = e.item.descrizione;
        const inputEvent: Event = new Event('input');
        this.realInput.nativeElement.dispatchEvent(inputEvent);

        // Resetto il typeInput.
        this.typeInput.nativeElement.value = '';
        this.typing = false;

        // Emetto l'evento
        this.selected.emit(e.item);
    }

    /**
     * Passo allo stato typing. Il placeholder è il precedente valore del realInput.
     */
    switchToTyping() {
        // console.log('switchToTyping');
        if (!this.typing) {

            // Reset del typeInput e typeInputPlaceholder
            this.typeInput.nativeElement.value = '';
            if (this.realInput.nativeElement.value) {
                this.typingPlaceholder = this.realInput.nativeElement.value;
            }
            // Dropdown aperto immediatamente.
            const inputEvent: Event = new Event('input');
            this.typeInput.nativeElement.dispatchEvent(inputEvent);

            this.typing = !this.typing;
            this.cdRef.detectChanges();

            // Dopo il changedetector ho il typeInput visibile, lo focalizzo.
            this.typeInput.nativeElement.focus();
        }
    }

    /**
     * Quando clicco sul typeahead torno alla modalità real.
     */
    switchToReal() {
        if (this.typing) {
            this.typeInput.nativeElement.value = '';
            this.typing = false;
            // this.cdRef.detectChanges();
        }
    }

    valueFormatter(param) {
        return TypeaheadComponent.getLabel(param);
    }

    ngOnDestroy() {
        this.obs.unsubscribe();
    }


}
