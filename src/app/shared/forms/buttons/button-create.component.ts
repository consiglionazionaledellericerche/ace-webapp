import {Component, Input} from '@angular/core';

/**
 * Bottone per la creazione di una entity.
 *
 * @Input disable disabilita il create-button.
 *
 */
@Component({
  selector: 'app-button-create',
  template: '<button type="submit" class="btn btn-sm btn-info" [disabled]="disable"> {{ "create" | translate }}</button>'
})
export class ButtonCreateComponent {

  @Input() disable: boolean;

}

