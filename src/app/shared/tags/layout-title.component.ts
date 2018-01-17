import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-layout-title',
  template: '<h2>{{ title | translate}}</h2><hr>'
})
export class LayoutTitleComponent {

  @Input() title = 'Please set a title';

}

