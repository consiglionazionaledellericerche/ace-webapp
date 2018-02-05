import {Component, Input} from '@angular/core';
import {Legend} from '../../../common/legend.model';

@Component({
  selector: 'app-list-header-layout',
  template:

     `
    <!--<form class="form-inline">-->
      <!--<label class="sr-only" for="inlineFormInputName2">Name</label>-->
      <!--<input type="text" class="form-control mb-2 mr-sm-2" id="inlineFormInputName2" placeholder="Jane Doe">-->
      <!--<label class="sr-only" for="inlineFormInputGroupUsername2">Username</label>-->
      <!--<div class="input-group mb-2 mr-sm-2">-->
        <!--<div class="input-group-prepend">-->
          <!--<div class="input-group-text">@</div>-->
        <!--</div>-->
        <!--<input type="text" class="form-control" id="inlineFormInputGroupUsername2" placeholder="Username">-->
      <!--</div>-->
      <!--<div class="input-group mb-2 mr-sm-2">-->
        <!--<div class="input-group-prepend">-->
          <!--<div class="input-group-text">@</div>-->
        <!--</div>-->
        <!--<input type="text" class="form-control" id="inlineFormInputGroupUsername2" placeholder="Username">-->
      <!--</div>-->
    <!--</form>-->
    <div class="container">
      <div class="row">
        <div class="pl-0 pr-0 mb-2" [ngClass]="contentClasses()">
          <ng-content></ng-content>
        </div>
      </div>
      <div class="row">
        <div class="col-12 mr-0 pr-0 float-right">
          <span *ngFor="let leg of legend">
            <small><i class="fa fa-{{ leg.icon }} text-{{ leg.color }}" aria-hidden="true"></i>
              <em>{{ leg.text }}</em> </small> 
          </span>
          <app-button-new [route]="'create'"></app-button-new>
        </div>
      </div>
    </div>

    <!--</div>-->
    <!--<div class="container">-->
      <!--<div class="row align-items-end">-->
        <!---->
      <!--</div>-->
    <!--</div>-->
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

