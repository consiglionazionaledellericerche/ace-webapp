import {Component, Input} from '@angular/core';
import {telefonoHref} from '../../../common/validation/telefono.validator';

/** Uno o più numeri di telefono, cliccabili (link tel:). Senza label mostra solo i link (da usare dentro altri layout). */
@Component({
    selector: 'app-show-telefoni',
    template: `
      @if (label !== null) {
        <app-show-layout [strong]="strong" [label]="label" [vuoto]="!numeri().length">
          <ng-container *ngTemplateOutlet="listaNumeri"></ng-container>
        </app-show-layout>
      } @else {
        <ng-container *ngTemplateOutlet="listaNumeri"></ng-container>
      }
      <ng-template #listaNumeri>
        @if (numeri().length) {
          <span class="ace-telefoni">
            @for (numero of numeri(); track $index) {
              <a class="ace-telefono" [href]="href(numero)" [attr.aria-label]="'Chiama ' + numero">
                <i class="fa fa-{{ icon }} me-1" aria-hidden="true"></i>{{ numero }}</a>
            }
          </span>
        } @else {
          <em class="text-secondary">Non presente</em>
        }
      </ng-template>
  `,
    styles: [
      '.ace-telefoni { display: inline-flex; flex-wrap: wrap; gap: .25rem 1.25rem; }',
      '.ace-telefono { white-space: nowrap; }'
    ],
    standalone: false
})
export class ShowTelefoniComponent {

  @Input() label: string = null;
  @Input() strong = true;
  @Input() icon = 'phone';
  /** un numero o una lista di numeri; i valori vuoti vengono ignorati */
  @Input() value: string | string[];

  numeri(): string[] {
    const values = Array.isArray(this.value) ? this.value : [this.value];
    return values.map(v => (v || '').toString().trim()).filter(v => v.length > 0);
  }

  href(numero: string): string {
    return telefonoHref(numero);
  }
}
