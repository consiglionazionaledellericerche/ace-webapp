import {ChangeDetectionStrategy, Component, EventEmitter, Input, Output} from '@angular/core';
import {CommonService} from '../../../common/controller/common.service';
import {Table} from '../../../common/model/table.model';

@Component({
  selector: 'app-list-layout',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template:
     `
    <div class="row">
      <div class="container">
        <div *ngIf="items.length > 0; else nessun_item" >

          <ul class="list-group" [ngClass]="classForDisplayList()">
            <ng-content></ng-content>
          </ul>

          <table *ngIf="table" class="table table-hover table-bordered table-light" [ngClass]="classForDisplayTable()">
            <thead class="table-secondary">
            <th *ngFor="let key of table.keys"> {{ key | translate }}</th>
            </thead>
            <tbody>
            <tr *ngFor="let row of table.rows" app-table-item (delete)="onDelete($event)" [noEdit]="noEdit"
                [queryparams]="queryparams" [keys]="table.keys" [row]="row" [hasEditValidita]="hasEditValidita">
            </tr>
            </tbody>
          </table>

        </div>

        <!-- Paging -->
        <app-list-pagination [items]="items" [page]="page" [count]="count" (onChangePage)="select($event)"></app-list-pagination>

        <ng-template #nessun_item> {{ 'no_item' | translate }}</ng-template>

      </div>
    </div>
    `,
})
export class ListLayoutComponent {

  @Input() table: Table = null;

  @Input() items = [];

  @Input() page: 0;

  @Input() count = 0;

  @Input() queryparams = {};

  @Input() hasEditValidita = false;

  @Input() noEdit = false;

  @Output() onChangePage = new EventEmitter();

  @Output() delete = new EventEmitter();


  public select(i: number) {
    this.onChangePage.emit(i);
  }

  public classForDisplayList() {
    if (this.table) {
      return {
        'd-block': true,
        'd-md-none': true
      };
    }
    return {};
  }

  public classForDisplayTable() {
    if (this.table) {
      return {
        'd-none': true,
        'd-md-table': true
      };
    }
    return {};
  }

  public onDelete(event) {
    this.delete.emit(event);
  }
}

