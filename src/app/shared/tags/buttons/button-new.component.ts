import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-button-new',
  template: '<button type="button" [routerLink]="[route]" class="btn btn-info btn-sm float-right">Nuovo</button>'
})
export class ButtonNewComponent {

  @Input() route = '..';

}

