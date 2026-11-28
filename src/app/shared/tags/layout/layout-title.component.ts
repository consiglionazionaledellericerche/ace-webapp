import {Component, Input, Optional} from '@angular/core';
import { BsModalRef } from 'ngx-bootstrap/modal';


@Component({
    selector: 'app-layout-title',
    template: `
    <div *ngIf="isModal; else pageTitle" class="modal-header align-items-center">
      <h2 class="h4 modal-title text-primary mb-0">{{ title | translate}} {{ subTitle | translate }}</h2>
      <button type="button" class="btn-close ms-auto" aria-label="Chiudi" (click)="modalRef.hide()"></button>
    </div>
    <ng-template #pageTitle>
      <div class="row-title pt-2 pb-2 mb-3">
        <div class="d-flex flex-wrap align-items-end border-bottom border-primary pb-2">
          <h2 class="text-primary">{{ title | translate }} <span *ngIf="subTitle" class="text-secondary fw-normal">{{ subTitle | translate }}</span></h2>
        </div>
      </div>
    </ng-template>
    `,
    standalone: false
})
export class LayoutTitleComponent {

  constructor(@Optional() public modalRef: BsModalRef) {}

  @Input() title = 'Please set a title';

  @Input() subTitle = '';

  @Input() isModal = false;

}

