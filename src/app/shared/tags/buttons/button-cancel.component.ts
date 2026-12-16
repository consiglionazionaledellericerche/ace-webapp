import {Component, Input, Optional} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import { BsModalRef } from 'ngx-bootstrap/modal';
import {ButtonBackComponent} from './button-back.component';

/**
 * Pulsante "Annulla".
 * Se la pagina è stata aperta con ?returnUrl=/percorso (es. dal cruscotto) torna lì,
 * altrimenti va alla route indicata come prima.
 */
@Component({
    selector: 'app-button-cancel',
    template: `

    <button *ngIf="isModal" type="button" class="btn btn-outline-secondary me-1" (click)="modalRef.hide()"><i class="fa fa-undo"></i>  {{ "cancel" | translate}} </button>

    <button *ngIf="!isModal && returnUrl" type="button" class="btn btn-outline-secondary me-1"
            (click)="tornaIndietro()"><i class="fa fa-undo"></i> {{ "cancel" | translate}} </button>

    <button *ngIf="!isModal && !returnUrl" type="button" class="btn btn-outline-secondary me-1" [queryParams]="queryParams"
              [routerLink]="route" fragment="{{ fragment }}"><i class="fa fa-undo"></i> {{ "cancel" | translate}} </button>
  `,
    standalone: false
})
export class ButtonCancelComponent {

  /** pagina da cui si è arrivati (solo percorsi interni all'applicazione) */
  public readonly returnUrl: string;

  constructor(private router: Router, activatedRoute: ActivatedRoute, @Optional() public modalRef: BsModalRef) {
    this.returnUrl = ButtonBackComponent.percorsoInterno(activatedRoute.snapshot.queryParamMap.get('returnUrl'));
  }

  @Input() route: string;

  @Input() fragment: null;

  @Input() queryParams = {};

  @Input() isModal = false;

  tornaIndietro(): void {
    this.router.navigateByUrl(this.returnUrl);
  }
}
