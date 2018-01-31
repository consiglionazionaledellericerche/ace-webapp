import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-list-header-layout',
  template:
     `
    <div class="container">
      <div class="row align-items-end">
        <div class="pl-0" [ngClass]="contentClasses()">
          <ng-content></ng-content>
        </div>
        <div *ngIf="!noEdit"  class="col-sm-1 text-rightmb-1 mr-0 pr-0 mb-1">
          <app-button-new [route]="'create'"></app-button-new>
        </div>
      </div>
    </div>
    `,
})
export class ListHeaderLayoutComponent {

  @Input() noEdit = false;

  contentClasses() {
    return {
      'col-sm-11' : !this.noEdit
    };
  }

}

