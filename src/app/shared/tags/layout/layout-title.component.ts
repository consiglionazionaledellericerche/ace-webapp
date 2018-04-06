import {Component, Input} from '@angular/core';
import 'rxjs/add/operator/distinctUntilChanged';

@Component({
  selector: 'app-layout-title',
  template: `
      <!--<hr class="mt-2">-->
      <h3 class="mt-3 mb-4">{{ title | translate}} {{ subTitle | translate }}</h3>
      `
})
export class LayoutTitleComponent {

  @Input() title = 'Please set a title';

  @Input() subTitle = '';
}

