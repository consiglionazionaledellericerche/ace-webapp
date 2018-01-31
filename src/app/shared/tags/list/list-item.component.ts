import {Component, EventEmitter, Input, Output} from '@angular/core';
import {Base} from '../../../common/base.model';

@Component({
  selector: 'app-list-item',
  template:
     `
     <div *ngIf="item">
         <div class="row pt-2 pb-2">
           <ng-content></ng-content>

           <div class="ddd">
             <div class="btn-group" [ngStyle]="buttonStyle()">
               <button class="btn btn-secondary btn-sm" [routerLink]="[showRoute + item.getId()]"><i class="fa fa-eye"></i></button>
               <button class="btn btn-primary btn-sm" [disabled]="noEdit" [routerLink]="[editRoute + item.getId()]">
               <i class="fa fa-edit"></i></button>
               <app-button-delete [disable]="noEdit"
                                  [entity]="item"
               [style]="{'border-top-left-radius': '0px', 'border-bottom-left-radius': '0px'}"
               (confirm)="onDelete.emit()"
               >
               </app-button-delete>
             </div>
           </div>
         </div>
    </div>
    `,
  styles:
      [
        'div.ddd { display: none; }',
        'div.row:hover div.ddd { display: block; }'
      ]
})
export class ListItemComponent {

  @Input() item: Base = null;

  @Input() showRoute = 'show/';

  @Input() editRoute = 'edit/';

  @Input() deleteRoute = 'delete/';

  @Input() noEdit = false;

  @Output() onDelete = new EventEmitter();

  buttonStyle() {
    return {
      'position': 'absolute',
      'top': '-2px',
      'left': '90%',
      'z-index': '100000'
      // 'position': 'absolute',
      // 'top': '0',
      // 'left': '0',
      // 'width': '100%',
      // 'height': '100%'
    };
  }

}

