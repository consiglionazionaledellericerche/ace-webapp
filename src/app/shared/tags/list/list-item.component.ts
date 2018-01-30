import {Component, EventEmitter, Input, Output} from '@angular/core';
import {Base} from '../../../common/base.model';

@Component({
  selector: 'app-list-item',
  template:
     `
     <div *ngIf="item">
      <ng-content></ng-content>
      <div class="btn-group float-right" role="group" aria-label="Basic example">
        <button class="btn btn-secondary btn-sm" [routerLink]="[showRoute + item.getId()]"><i class="fa fa-eye"></i></button>
        <button *ngIf="!noEdit" class="btn btn-primary btn-sm" [routerLink]="[editRoute + item.getId()]"><i class="fa fa-edit"></i></button>
        <app-button-delete *ngIf="!noEdit"
                           [entity]="item"
                           [style]="{'border-top-left-radius': '0px', 'border-bottom-left-radius': '0px'}"
                           (confirm)="onDelete.emit()"
          >
        </app-button-delete>
      </div>
     </div>
    `,
})
export class ListItemComponent {

  @Input() item: Base = null;

  @Input() showRoute = 'show/';

  @Input() editRoute = 'edit/';

  @Input() deleteRoute = 'delete/';

  @Input() noEdit = false;

  @Output() onDelete = new EventEmitter();

}

