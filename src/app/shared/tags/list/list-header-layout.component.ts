import {Component, EventEmitter, Input, Output} from '@angular/core';
import {CommonService} from '../../../admin/common/common.service';

@Component({
  selector: 'app-list-header-layout',
  template:
     `
      <div class="d-flex mb-3">
          <div>
                  <ng-content></ng-content>
          </div>
          <div class="ml-auto mt-2">
              <app-button-new [route]="'create'"></app-button-new>
          </div>
      </div>
    `,
})
export class ListHeaderLayoutComponent {

  @Input() filterForm;

  @Output() onFilterSubmit = new EventEmitter();

  public submit() {
    console.log('Submit at list header layout component');
  }

}

