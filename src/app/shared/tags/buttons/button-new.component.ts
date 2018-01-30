import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-button-new',
  template: `
    <button type="button" [routerLink]="[route]" class="btn btn-info btn-{{ size }} float-right">
      <i class="fa fa-plus"></i> {{ 'new' | translate }}
    </button>
  `
})
export class ButtonNewComponent {

  @Input() route = '..';

  @Input() size = 'sm';

}

