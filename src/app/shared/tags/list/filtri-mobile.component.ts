import {Component, Input, signal} from '@angular/core';

/**
 * Filtri secondari di un elenco.
 * Da tablet in su il contenuto resta nella riga dei filtri come prima (display: contents);
 * su smartphone è raccolto dietro il pulsante "Filtri", con il numero di filtri attivi.
 */
@Component({
  selector: 'app-filtri-mobile',
  template: `
    <button type="button" class="btn btn-outline-secondary btn-sm filtri-mobile-toggle d-md-none"
            [attr.aria-expanded]="open()" [attr.aria-controls]="id" (click)="open.set(!open())">
      <i class="fa fa-sliders me-1" aria-hidden="true"></i>Filtri
      @if (attivi) {
        <span class="badge rounded-pill bg-primary ms-1">{{ attivi }}</span>
      }
      <i class="fa ms-1" [class.fa-angle-down]="!open()" [class.fa-angle-up]="open()" aria-hidden="true"></i>
    </button>
    <div class="filtri-mobile-body" [id]="id" [class.open]="open()">
      <ng-content></ng-content>
    </div>
  `,
  styles: [`
    :host { display: contents; }
    .filtri-mobile-body { display: contents; }
    @media (max-width: 767.98px) {
      .filtri-mobile-toggle { align-self: flex-start; margin: .25rem 0 .5rem; }
      .filtri-mobile-body { display: none; width: 100%; }
      .filtri-mobile-body.open { display: block; padding: .5rem .75rem .25rem; margin-bottom: .5rem;
        border-left: 3px solid var(--app-primary, #b81c2a); background: #f7f9fa; border-radius: 4px; }
    }
  `],
  standalone: false
})
export class FiltriMobileComponent {
  private static counter = 0;
  readonly id = 'filtri-mobile-' + (++FiltriMobileComponent.counter);
  /** numero di filtri impostati, mostrato sul pulsante */
  @Input() attivi = 0;
  readonly open = signal(false);
}
