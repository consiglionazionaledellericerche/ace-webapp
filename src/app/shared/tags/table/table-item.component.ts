import {Component, EventEmitter, Input, Output, ViewEncapsulation} from '@angular/core';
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
       <span *ngIf="!row.getRowValue(key).template && row.getRowValue(key).translate">{{ row.getRowValue(key).value | translate }}</span>
       <span *ngIf="!row.getRowValue(key).template && !row.getRowValue(key).translate">{{ row.getRowValue(key).value }}</span>
       <div *ngIf="isLastKey(key)" class="magic-menu" [ngStyle]="buttonStyle()">
         <div class="btn-group" >
           <button class="btn btn-secondary btn-sm" [disabled]="!getItem().hasId()"
                   (click)="navigateShow()"><i class="fa fa-eye"></i></button>
           <button class="btn btn-primary btn-sm" [disabled]="!getItem().hasId() || noEdit" [routerLink]="[editRoute + getItem().getId()]">
             <i class="fa fa-edit"></i></button>
<!--           <app-button-delete [disable]="!getItem().hasId() || noEdit"
                              [entity]="getItem()"
                              [style]="{'border-top-left-radius': '0px', 'border-bottom-left-radius': '0px'}"
                              (confirm)="delete.emit(getItem().getId())"
           >
           </app-button-delete>-->
         </div>
       </div>
     </td>
    `,
  styles:
      [
        'td { position: relative; z-index: initial; }',
        'div.magic-menu { display: none; position: absolute; z-index: 10 }',
        'tr:hover div.magic-menu { display: block; right: -3px; top: -7px; }'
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

  @Output() delete = new EventEmitter();

  @Input() filterForm;

  @Input() page;

  @Input() queryparams = {};

  public navigateShow(key) {
    this.router.navigate([this.showRoute + this.getItem().getId()],
      {
        relativeTo: this.route,
        queryParams: this.queryparams
      });
  }

  buttonStyle() {
    return {
      // 'position': 'relative',
      // 'margin-top': '-30px',
      // 'margin-left': '10%',
      // 'display': 'inline-block',
      // 'float': 'right',
      // 'right': '0px',
      // 'z-index': '100000'
    };
  }

  public getItem() {
    return this.row.item;
  }

  public isLastKey(key) {
    return this.keys.indexOf(key) === this.keys.length - 1;
  }

}

