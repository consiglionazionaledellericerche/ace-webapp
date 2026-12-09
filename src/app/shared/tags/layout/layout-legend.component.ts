import {Component, Input} from '@angular/core';
import {Legend} from '../../../common/model/legend.model';

@Component({
    selector: 'app-layout-legend',
    template: `
        <ng-container *ngIf="legend">
          <!-- pulsante con popover: funziona anche al tocco (prima la legenda compariva solo al passaggio del mouse) -->
          <button type="button" class="btn btn-outline-secondary btn-sm legend-btn"
                  [popover]="legendTpl" popoverTitle="Legenda" placement="bottom" containerClass="legend-popover"
                  [outsideClick]="true" container="body" aria-label="Legenda delle tipologie">
            <i class="fa fa-list-ul" aria-hidden="true"></i><span class="d-none d-lg-inline ms-1">Legenda</span>
          </button>
          <ng-template #legendTpl>
            <ul class="legend-list">
              <li *ngFor="let leg of legend">
                <i class="fa fa-fw fa-{{ leg.icon }}" aria-hidden="true" [ngStyle]="{'color': leg.entity.colore}"></i>
                {{ leg.entity.getLabel() }}
              </li>
            </ul>
          </ng-template>
        </ng-container>
    `,
    styles: [
        '.legend-btn { white-space: nowrap; }',
        '.legend-list { list-style: none; padding: 0; margin: 0; max-height: 60vh; overflow-y: auto; }',
        '.legend-list li { padding: .15rem 0; font-size: .9rem; white-space: nowrap; }'
    ],
    standalone: false
})
export class LayoutLegendComponent {

  @Input() legend: Legend[];

}

