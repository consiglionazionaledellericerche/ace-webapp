import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-button-create',
  template: '<button type="submit" class="btn btn-sm btn-info" [disabled]="disable"> {{ "create" | translate }}</button>'
})
export class ButtonCreateComponent {

  @Input() disable: boolean;

}

