import {Component, EventEmitter, Input, Output} from '@angular/core';
import {TreeViewModel} from '../model/tree-view.model';

@Component({
    selector: 'app-ng-tree-view-header',
    template: `
    <div class="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-3">
      <p class="small text-secondary mb-0" aria-live="polite">
        <ng-container *ngIf="tree.getSize(); else nessuna">Mostrate <span class="fw-bold">{{ tree.getSize() }}</span> occorrenze.</ng-container>
        <ng-template #nessuna>Nessuna occorrenza rilevata.</ng-template>
      </p>
      <div class="tree-tools d-flex align-items-end gap-2">
        <div class="tree-search input-group">
          <span class="input-group-text"><i class="fa fa-search" aria-hidden="true"></i></span>
          <input class="form-control" type="search"
                 [ngModel]="getFilter()"
                 [placeholder]="'search' | translate"
                 aria-label="Cerca nella gerarchia"
                 (input)="onFilterInput($event)">
        </div>
        <button type="button" (click)="tree.onExpandTree()" class="btn btn-outline-secondary btn-sm btn-tree" title="Espandi tutto">
          <i class="fa fa-plus-square-o" aria-hidden="true"></i><span class="d-none d-md-inline ms-1">Espandi</span>
        </button>
        <button type="button" (click)="tree.onCollapseTree()" class="btn btn-outline-secondary btn-sm btn-tree" title="Comprimi tutto">
          <i class="fa fa-minus-square-o" aria-hidden="true"></i><span class="d-none d-md-inline ms-1">Comprimi</span>
        </button>
      </div>
    </div>
  `,
    styles: [
        '.tree-search { width: 260px; flex-wrap: nowrap; }',
        '.tree-search .form-control { border-bottom: 1px solid #5d7083; }',
        '.btn-tree { white-space: nowrap; }',
        '@media (max-width: 767.98px) { .tree-tools { width: 100%; } .tree-search { width: auto; flex: 1 1 auto; min-width: 0; }'
          + ' .btn-tree { flex: 0 0 auto; padding: .35rem .6rem; } }'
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
