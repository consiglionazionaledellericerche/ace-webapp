import {Component, Input} from '@angular/core';

/**
 * Bottone per tornare indietro.
 *
 * @Input route rotta percorsa dal back-button.
 *
 */
@Component({
  selector: 'app-button-back',
  template: '<button type="button" class="btn btn-sm btn-secondary" [routerLink]="[route]" > {{ "back" | translate}} </button>'
})
export class ButtonBackComponent {

  @Input() route = '..';

}

