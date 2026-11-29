import {Component, Input} from '@angular/core';

@Component({
    selector: 'app-configurazione-item',
    template: `
      <a class="config-tile" [routerLink]="route">
        <span class="config-tile-icon" aria-hidden="true"><i class="fa fa-{{ icon }}"></i></span>
        <span class="config-tile-body">
          <span class="config-tile-title">{{ label | translate }}</span>
          <span *ngIf="description" class="config-tile-text">{{ description }}</span>
        </span>
        <span class="config-tile-count" aria-live="polite">
          <span *ngIf="count != null; else loadingCount">{{ count }}</span>
          <ng-template #loadingCount><span class="config-tile-skeleton" aria-label="Caricamento"></span></ng-template>
        </span>
        <ng-content></ng-content>
      </a>
  `,
    standalone: false
})
export class ConfigurazioneItemComponent {

  @Input() count: number;

  @Input() route: string;

  @Input() label: string;

  @Input() icon: string;

  /** Breve spiegazione di che cosa si configura. */
  @Input() description: string;

}
