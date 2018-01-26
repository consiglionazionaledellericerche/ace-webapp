import {Component, Input} from '@angular/core';

/**
 * Bottone per annullare una operazione.
 *
 * @Input route rotta percorsa dal cancel-button.
 *
 */
@Component({
  selector: 'app-button-cancel',
  template: `
      <button type="button" class="btn btn-sm btn-secondary" [routerLink]="route"> {{ "cancel" | translate}} </button>'
  `
})
export class ButtonCancelComponent {

  @Input() route: string;

}

