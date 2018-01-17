import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-layout-title',
  template: '<h1>{{ title | translate}}</h1><hr>'
})
export class LayoutTitleComponent {

  @Input() title = 'Please set a title';

}

