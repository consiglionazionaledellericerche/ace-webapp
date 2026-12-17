import {AfterViewChecked, ChangeDetectorRef, Component, ElementRef, Input} from '@angular/core';

/**
 * Barra dei pulsanti di dettagli e form.
 * Su smartphone resta fissa in fondo allo schermo (raggiungibile col pollice senza scorrere) e, nei dettagli,
 * è preceduta dal riepilogo dei campi vuoti, che lì non vengono mostrati uno per uno.
 */
@Component({
    selector: 'app-buttons-layout',
    template: `
    <p *ngIf="vuoti" class="show-vuoti d-md-none">
      <span class="show-vuoti-titolo">Non indicati:</span> {{ vuoti }}
    </p>
    <div class="d-flex bd-highlight px-2 ace-azioni" [class.ace-azioni-modale]="inModale">
        <ng-content></ng-content>
    </div>
    <!-- su smartphone la barra è fissata in fondo allo schermo: questo spazio evita che copra la fine della pagina -->
    <div *ngIf="!inModale" class="ace-azioni-spazio d-md-none" aria-hidden="true"></div>
  `,
    standalone: false
})
export class ButtonsLayoutComponent implements AfterViewChecked {
  @Input() isModal = false;

  /** dentro una modale la barra non si fissa allo schermo ma resta in fondo alla modale */
  inModale = false;

  /** etichette dei campi vuoti del dettaglio, separate da virgola */
  vuoti = '';

  constructor(private host: ElementRef<HTMLElement>, private changeDetector: ChangeDetectorRef) {
  }

  ngAfterViewChecked(): void {
    const vuoti = this.campiVuoti();
    const inModale = this.isModal || !!this.host.nativeElement.closest('.modal');
    if (vuoti !== this.vuoti || inModale !== this.inModale) {
      // aggiornamento fuori dal ciclo di verifica in corso
      Promise.resolve().then(() => {
        this.vuoti = vuoti;
        this.inModale = inModale;
        this.changeDetector.markForCheck();
        this.changeDetector.detectChanges();
      });
    }
  }

  /**
   * Campi vuoti del dettaglio a cui appartiene la barra: si risale fino al primo contenitore che ha righe di
   * dettaglio, senza uscire da una modale.
   */
  private campiVuoti(): string {
    let contenitore = this.host.nativeElement.parentElement;
    while (contenitore && !contenitore.querySelector('app-show-layout')) {
      if (contenitore.classList.contains('modal-content') || contenitore.tagName === 'BODY') {
        return '';
      }
      contenitore = contenitore.parentElement;
    }
    if (!contenitore) {
      return '';
    }
    return Array.from(contenitore.querySelectorAll('app-show-layout.show-vuoto .show-etichetta'))
      .map(etichetta => (etichetta.textContent || '').trim())
      .filter(testo => !!testo)
      .join(', ');
  }
}
