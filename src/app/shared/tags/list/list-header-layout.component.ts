import {Component, Input} from '@angular/core';
import {Legend} from '../../../common/legend.model';

@Component({
  selector: 'app-list-header-layout',
  template:

     `
    <div class="container">
      <div class="row">
        <div class="pl-0 pr-0 mb-2" [ngClass]="contentClasses()">
          <ng-content></ng-content>
         </div>
      </div>
      <div *ngIf="legend" class="row">
        <div class="col-12 mt-1 mb-1 mr-0 pr-0 float-right">
          <span *ngFor="let leg of legend" class="d-inline-block mb-2">
            <app-layout-legend [legend]="leg" class="mr-2"></app-layout-legend>
          </span>
        </div>
      </div>
    </div>
    `,
})
export class ListHeaderLayoutComponent {

  @Input() noEdit = false;

  @Input() legend: Legend[];

  contentClasses() {
    return {
      'col-12' : !this.noEdit
    };
  }

}

