import {Component, Input, Optional} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import { BsModalRef } from 'ngx-bootstrap/modal';

/**
 * Pulsante "Indietro".
 * Se la pagina è stata aperta con ?returnUrl=/percorso (es. dal cruscotto) torna lì,
 * altrimenti va alla route indicata come prima.
 */
@Component({
    selector: 'app-button-back',
    template: `
    <button *ngIf="isModal" type="button" class="btn btn-outline-secondary" (click)="modalRef.hide()"><i class="fa fa-undo"></i> {{ "back" | translate}} </button>

    <button *ngIf="!isModal && returnUrl" type="button" class="btn btn-outline-secondary"
            (click)="tornaIndietro()"><i class="fa fa-undo"></i> {{ "back" | translate}} </button>

    <button *ngIf="!isModal && !returnUrl" type="button" class="btn btn-outline-secondary"
                     [queryParams]="queryparams" fragment="{{ fragment }}" [routerLink]="[route]" ><i class="fa fa-undo"></i> {{ "back" | translate}} </button> `,
    standalone: false
})
export class ButtonBackComponent {

  /** pagina da cui si è arrivati (solo percorsi interni all'applicazione) */
  public readonly returnUrl: string;

  constructor(private router: Router, activatedRoute: ActivatedRoute, @Optional() public modalRef?: BsModalRef) {
    this.returnUrl = ButtonBackComponent.percorsoInterno(activatedRoute.snapshot.queryParamMap.get('returnUrl'));
  }

  @Input() route = '..';

  @Input() queryparams = {};

  @Input() fragment: null;

  @Input() isModal = false;

  /** accetta solo percorsi dell'applicazione ("/..."), mai indirizzi esterni ("//host", "http:") */
  static percorsoInterno(url: string): string {
    if (!url || !url.startsWith('/') || url.startsWith('//') || url.startsWith('/\\')) {
      return null;
    }
    return url;
  }

  tornaIndietro(): void {
    this.router.navigateByUrl(this.returnUrl);
  }
}
