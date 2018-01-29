import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-list-header-layout',
  template:
     `
      <div class="d-flex mb-3">
          <div>
                  <ng-content></ng-content>
          </div>
          <div class="ml-auto mt-2">
              <app-button-new *ngIf="!noEdit" [route]="'create'"></app-button-new>
          </div>
      </div>
    `,
})
export class ListHeaderLayoutComponent {

  @Input() noEdit = false;

}

