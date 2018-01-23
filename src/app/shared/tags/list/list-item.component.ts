import {Component, Input} from '@angular/core';
import {Base} from '../../../admin/common/base.model';

@Component({
  selector: 'app-list-item',
  template:
     `
     <div *ngIf="item">
      <ng-content></ng-content>
      <div class="btn-group float-right" role="group" aria-label="Basic example">
        <button class="btn btn-secondary btn-sm" [routerLink]="[showRoute + item.getId()]"><i class="fa fa-eye"></i></button>
        <button class="btn btn-primary btn-sm" [routerLink]="[editRoute + item.getId()]"><i class="fa fa-edit"></i></button>
        <!--<button class="btn btn-danger btn-sm" [routerLink]="[deleteRoute + item.getId()]"><i class="fa fa-trash"></i></button>-->
      </div>
     </div>
    `,
})
export class ListItemComponent {

  @Input() item: Base = null;

  @Input() showRoute = 'show/';

  @Input() editRoute = 'edit/';

  @Input() deleteRoute = 'delete/';

}

