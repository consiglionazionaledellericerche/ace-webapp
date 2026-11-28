import {Component, EventEmitter, Input, Output} from '@angular/core';
import {TreeViewModel} from '../model/tree-view.model';

@Component({
    selector: 'app-ng-tree-view-header',
    template: `
    <div class="row">
      <div class="container col" *ngIf="tree.getSize()">
        <em><small> Mostrate {{ tree.getSize()}} occorrenze. </small></em>
      </div>
      <div class="container col" *ngIf="!tree.getSize()">
        <em><small> Nessuna occorrenza rilevata. </small></em>
      </div>
      <div class="container col clearfix">
        <div class="btn-group btn-group-sm float-end pb-2" role="group">
          <input class="form-control form-control-sm"
                 #input [ngModel]="getFilter()"
                 [placeholder]="'search' | translate"
                 (input)="onFilterInput($event)">
          <button (click)="tree.onExpandTree()"
                  class="btn btn-primary btn-sm me-0">
            <i class="fa fa-plus text-white"
               aria-hidden="true"></i>
          </button>
          <button (click)="tree.onCollapseTree()"
                  class="btn btn-primary }} btn-sm">
            <i class="fa fa-minus text-white"
               aria-hidden="true"></i>
          </button>
        </div>
      </div>
    </div>
  `,
    styles: [
        'row { position: relative; }',
        'em { position: absolute; bottom: 2px; left: 20px; }',
    ],
    standalone: false
})
export class TreeViewHeaderComponent {

  @Input() filter;

  @Output() filterChanged = new EventEmitter();

  @Input() tree: TreeViewModel;

  constructor() {}

  public onFilterInput(event) {
    this.tree.onFilterInput(event);
    this.filterChanged.emit(event);
  }

  public getFilter() {
    if (this.filter) {
      return this.filter.target.value;
    }
  }

}
