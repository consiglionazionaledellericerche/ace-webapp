import {Component, HostBinding, Input} from '@angular/core';

/**
 * Riga di un dettaglio: etichetta e valore.
 * Su desktop etichetta a destra e valore accanto; su smartphone etichetta piccola sopra il valore e i campi
 * vuoti (vuoto = true) nascosti, riassunti dalla barra dei pulsanti in «Non indicati: …».
 */
@Component({
    selector: 'app-show-layout',
    template: `
    <div class="row mt-3 mb-3 show-riga">
      <div class="col-sm-2 text-sm-end show-etichetta">
        <strong *ngIf="strong"> {{ label | translate }} </strong>
        <span *ngIf="!strong"> {{ label | translate }} </span>
      </div>
      <div class="col-sm-10 show-valore">
        <ng-content></ng-content>
      </div>
    </div>
    `,
    standalone: false
})
export class ShowLayoutComponent {

  @Input() label = 'Field';
  @Input() strong = true;

  /** il campo non ha valore */
  @HostBinding('class.show-vuoto')
  @Input() vuoto = false;

}
