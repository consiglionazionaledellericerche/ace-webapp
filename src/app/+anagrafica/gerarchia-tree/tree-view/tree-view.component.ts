import {Component, Input, OnInit, ViewEncapsulation} from '@angular/core';
import {TreeViewModel} from './model/tree-view.model';

@Component({
  selector: 'app-ng-tree-view',
  template: `
    <!-- HEADER -->
    <div *ngIf="tree && showHeader">
      <app-ng-tree-view-header
        [filter]="filter"
        [tree]="tree"
      ></app-ng-tree-view-header>
    </div>

    <div class="row container">
    </div>
    <!-- LIST -->

    <div class="list-group">
      <div *ngFor="let node of tree.getNodes()">
        <app-ng-tree-view-node
          [node]="node"
          [focusId]="focusId"
          [showAction]="showAction"
        ></app-ng-tree-view-node>
      </div>
    </div>
  `,
  styleUrls: ['./tree-view.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class TreeViewComponent implements OnInit {

  @Input() tree: TreeViewModel;

  @Input() showHeader = true;

  @Input() showAction = true;

  @Input() focusId;

  filter;

  constructor() {}

  ngOnInit() {
    this.scrollToAnchor(this.focusId, 0);
  }

  private scrollToAnchor(location: string, wait: number): void {
    setTimeout(() => {
      const element = document.querySelector('#n' + location);
      if (element) {
        const elementRect = element.getBoundingClientRect();
        const absoluteElementTop = elementRect.top + window.pageYOffset;
        const middle = absoluteElementTop - (window.innerHeight / 2);
        window.scrollTo(0, middle);
      }
    }, wait);
  }

}
