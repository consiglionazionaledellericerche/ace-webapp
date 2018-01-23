import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-layout-title',
  template: '<h3>{{ title | translate}} {{ subTitle | translate }}</h3><hr  class="pb-2">'
})
export class LayoutTitleComponent {

  @Input() title = 'Please set a title';

  @Input() subTitle = '';

}

