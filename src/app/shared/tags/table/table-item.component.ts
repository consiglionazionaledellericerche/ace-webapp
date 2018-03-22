import {Component, EventEmitter, Input, Output, ViewEncapsulation} from '@angular/core';
import {Base} from '../../../common/model/base.model';
import {ActivatedRoute, Router} from '@angular/router';
import {TableRow} from '../../../common/model/table-row.model';

@Component({
  selector: '[app-table-item]',
  template:
     `
     <td class="pl-2" *ngFor="let key of keys">
       <span *ngIf="row.getRowValue(key).template"
             [innerHtml]="row.getRowValue(key).template(row.getRowValue(key).value)">
       </span>
       <span *ngIf="!row.getRowValue(key).template">{{ row.getRowValue(key).value }}</span>
       <div *ngIf="isLastKey(key)" class="ddd" [ngStyle]="buttonStyle()">
         <div class="btn-group" >
           <button class="btn btn-secondary btn-sm" [disabled]="!getItem().hasId()"
                   (click)="navigateShow()"><i class="fa fa-eye"></i></button>
           <button class="btn btn-primary btn-sm" [disabled]="!getItem().hasId() || noEdit" [routerLink]="[editRoute + getItem().getId()]">
             <i class="fa fa-edit"></i></button>
           <app-button-delete [disable]="!getItem().hasId() || noEdit"
                              [entity]="getItem()"
                              [style]="{'border-top-left-radius': '0px', 'border-bottom-left-radius': '0px'}"
                              (confirm)="onDelete.emit()"
           >
           </app-button-delete>
         </div>
       </div>
     </td>
    `,
  styles:
      [
        'div.ddd { display: none; }',
        'tr:hover div.ddd { display: block; }'
      ],
  encapsulation: ViewEncapsulation.None
})
export class TableItemComponent {

  constructor(private router: Router, private route: ActivatedRoute) {}

  @Input() keys: string;

  @Input() row: TableRow;

  @Input() showRoute = 'show/';

  @Input() editRoute = 'edit/';

  @Input() deleteRoute = 'delete/';

  @Input() noEdit = false;

  @Output() onDelete = new EventEmitter();

  @Input() filterForm;

  @Input() page;

  public navigateShow(key) {
    this.router.navigate([this.showRoute + this.getItem().getId()],
      {
        relativeTo: this.route,
        queryParams: { page: 'prova'}
      });
  }

  buttonStyle() {
    return {
      'position': 'absolute',
      'margin-top': '-25px',
      'margin-left': '10%',
      'z-index': '100000'
    };
  }

  public getItem() {
    return this.row.item;
  }

  public isLastKey(key) {
    return this.keys.indexOf(key) === this.keys.length - 1;
  }
}

