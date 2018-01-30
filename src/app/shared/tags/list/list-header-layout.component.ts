import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-list-header-layout',
  template:
     `
    <div class="container">
      <div class="row align-items-end">
        <div class="col-sm-11 pl-0">
          <ng-content></ng-content>
        </div>
        <div class="col-sm-1 text-right align-items-end mb-1 mr-0 pr-0">
          <app-button-new *ngIf="!noEdit" [route]="'create'"></app-button-new>
        </div>
      </div>
    </div>
    `,
})
export class ListHeaderLayoutComponent {

  @Input() noEdit = false;

}

