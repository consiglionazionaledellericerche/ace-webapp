import {ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
    selector: 'app-button-csv',
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
  <button *ngIf="active" type="button" [disabled]="loading" class="btn ace-btn-csv {{ class }}"
          [title]="title | translate" [attr.aria-busy]="loading">
    <i *ngIf="!loading" class="fa fa-file-excel-o" aria-hidden="true"></i>
    <i *ngIf="loading" class="fa fa-spinner fa-pulse fa-fw" aria-hidden="true"></i>
    <span><span class="d-none d-sm-inline">Estrazione </span>csv</span>
  </button>
  `,
    standalone: false
})
export class ButtonCsvComponent {

  @Input() title = 'csv';

  /** classi aggiuntive del pulsante */
  @Input() class = '';
  
  @Input() active = true;

  @Input() loading : boolean;

}

