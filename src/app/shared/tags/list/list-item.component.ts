import {Component, EventEmitter, Input, Output} from '@angular/core';
import {Base} from '../../../common/model/base.model';
import {ActivatedRoute, Router} from '@angular/router';
import {Permission} from '../../../common/model/permission.enum';

@Component({
    selector: 'app-list-item',
    template: `
     <div *ngIf="item" class="list-item-row d-flex align-items-center gap-2 py-2" (click)="onRowClick($event)">
       <div class="flex-grow-1 min-w-0">
         <ng-content></ng-content>
       </div>
       <div class="row-actions flex-shrink-0">
         <div class="btn-group" dropdown container="body" placement="bottom right">
           <button dropdownToggle type="button" class="btn btn-row-actions" [attr.aria-label]="'Azioni su ' + item.getLabel()" title="Azioni">
             <svg class="icon icon-sm" aria-hidden="true"><use href="/bootstrap-italia/dist/svg/sprites.svg#it-more-items"></use></svg>
           </button>
           <ul *dropdownMenu class="dropdown-menu dropdown-menu-end row-actions-menu" role="menu">
             <li role="menuitem">
               <button type="button" class="dropdown-item" [disabled]="!item.hasId()" (click)="navigateShow()">
                 <i class="fa fa-fw fa-eye" aria-hidden="true"></i> Visualizza</button>
             </li>
             <li *ngIf="!noEdit" role="menuitem">
               <button *ngIf="openModal" type="button" class="dropdown-item" (click)="openEditModal.emit(item)">
                 <i class="fa fa-fw fa-pencil" aria-hidden="true"></i> Modifica</button>
               <a *ngIf="!openModal" class="dropdown-item" [routerLink]="[editRoute + item.getId()]">
                 <i class="fa fa-fw fa-pencil" aria-hidden="true"></i> Modifica</a>
             </li>
             <li *ngIf="hasEditValidita && !noEdit" role="menuitem">
               <a class="dropdown-item" [routerLink]="[editValiditaRoute + item.getId()]">
                 <i class="fa fa-fw fa-calendar" aria-hidden="true"></i> Modifica validità</a>
             </li>
             <li *ngIf="!noEdit && canDelete()" role="menuitem">
               <app-button-delete [menuItem]="true" [entity]="item" (confirm)="onDelete.emit()"></app-button-delete>
             </li>
           </ul>
         </div>
       </div>
     </div>
    `,
    styles: [
        '.list-item-row { cursor: pointer; }',
        '.min-w-0 { min-width: 0; }'
    ],
    standalone: false
})
export class ListItemComponent {

  constructor(private router: Router, private route: ActivatedRoute) {}

  @Input() item: Base = null;

  @Input() showRoute = 'show/';

  @Input() editRoute = 'edit/';

  @Input() deleteRoute = 'delete/';

  @Input() editValiditaRoute = 'editvalidita/';

  @Input() hasEditValidita = false;

  @Input() noEdit = false;

  @Output() onDelete = new EventEmitter();

  /** Elenchi che aprono dettaglio e modifica in una finestra (es. Contesti) invece che in una pagina. */
  @Input() openModal = false;

  @Output() openShowModal = new EventEmitter();

  @Output() openEditModal = new EventEmitter();

  @Input() filterForm;

  @Input() page;

  public navigateShow() {
    if (this.openModal) {
      this.openShowModal.emit(this.item);
      return;
    }
    this.router.navigate([this.showRoute + this.item.getId()],
      {
        relativeTo: this.route
      });
  }

  /** Un tocco sull'elemento apre il dettaglio; link e pulsanti mantengono il loro comportamento. */
  onRowClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).closest('a, button, .row-actions') || !this.item.hasId()) {
      return;
    }
    this.navigateShow();
  }

  canDelete(): boolean {
    return this.item.hasPermission(Permission.DELETE);
  }
}

