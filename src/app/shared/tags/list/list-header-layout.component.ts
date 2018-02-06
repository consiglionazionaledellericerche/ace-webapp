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
          <!-- Legend items -->
          <span *ngFor="let leg of legend" class="d-inline-block mb-2">
            <span *ngIf="!leg.other" class="mr-2">
              <i class="fa fa-{{ leg.icon }} text-{{ leg.color }}" aria-hidden="true"></i>
                <em>{{ leg.text }}</em>
            </span>
          </span>
          <!-- Other item -->
          <span *ngIf="getOther()" class="mr-2">
            <i class="fa fa-{{ other.icon }} text-{{ other.color }}" aria-hidden="true"></i>
              <em> Altri </em>
          </span>
        </div>
      </div>
    </div>
    `,
})
export class ListHeaderLayoutComponent {

  @Input() noEdit = false;

  @Input() legend: Legend[];

  other: Legend = null;

  contentClasses() {
    return {
      'col-12' : !this.noEdit
    };
  }

  getOther(): Legend {
    if (this.other) {
      return this.other;
    }
    this.legend.forEach( (legend) => {
        if (legend.other) {
          this.other = legend;
        }
      }
    );
    return this.other;
  }

}

