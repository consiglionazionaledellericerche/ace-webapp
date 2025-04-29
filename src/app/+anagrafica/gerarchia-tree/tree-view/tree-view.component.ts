import {Component, EventEmitter, Input, OnInit, Output, ViewEncapsulation} from '@angular/core';
import {TreeViewModel} from './model/tree-view.model';

@Component({
    selector: 'app-ng-tree-view',
    template: `
    <!-- HEADER -->
    <div *ngIf="tree && showHeader">
      <app-ng-tree-view-header
        [filter]="filter"
        [tree]="tree"
        (filterChanged)="filterChanged.emit($event)"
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
          [showWarning]="showWarning"
          [showDates]="showDates"
          [showForDelega]="showForDelega"
          [vociMenuAttive]="vociMenuAttive"
          (onEntitaOrganizzativaSelect)="onEntitaOrganizzativaSelectEmit($event)"
        ></app-ng-tree-view-node>
      </div>
    </div>
  `,
    styleUrls: ['./tree-view.component.scss'],
    encapsulation: ViewEncapsulation.None,
    standalone: false
})
export class TreeViewComponent implements OnInit {

  @Input() tree: TreeViewModel;

  @Input() showHeader = true;

  @Input() showAction = true;

  @Input() showWarning = true;

  @Input() showDates = true;

  @Input() showForDelega = false;

  @Input() focusId;

  @Input() filter;

  @Input() vociMenuAttive;

  @Output() filterChanged = new EventEmitter();

  @Output() focusExpired = new EventEmitter();

  @Output() onEntitaOrganizzativaSelect = new EventEmitter();

  constructor() {}

  ngOnInit() {
    this.scrollToAnchor(this.focusId, 0);

    // parte che dopo alcuni millisecondi comunica che l'animazione focus è esaurita
    setTimeout(() => {
      this.focusExpired.emit();
    }, 5000);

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

  onEntitaOrganizzativaSelectEmit(event) {
    this.onEntitaOrganizzativaSelect.emit(event);
  }

}
