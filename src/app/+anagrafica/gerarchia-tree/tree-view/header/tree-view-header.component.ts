import {Component, Input, OnChanges, OnInit, TemplateRef} from '@angular/core';
import {TreeViewModel} from '../model/tree-view.model';

@Component({
  selector: 'app-ng-tree-view-header',
  template: `
    <div class="row mb-2">
      <div class="container">

        <em><small> Mostrate {{ tree.getSize()}} occorrenze. </small></em>

        <div class="btn-group btn-group-sm float-right" role="group">
          <input class="form-control form-control-sm"
                 #input [ngModel]="filter"
                 [placeholder]="'search' | translate"
                 (input)="tree.onFilterInput($event)">
          <button (click)="tree.onExpandTree()"
                  class="btn btn-info btn-sm mr-0">
            <i class="fa fa-plus text-white"
               aria-hidden="true"></i>
          </button>
          <button (click)="tree.onCollapseTree()"
                  class="btn btn-info }} btn-sm">
            <i class="fa fa-minus text-white"
               aria-hidden="true"></i>
          </button>
        </div>
      </div>
    </div>
  `
})
export class TreeViewHeaderComponent {

  @Input() filter: string;

  @Input() tree: TreeViewModel;

  constructor() {}

}
