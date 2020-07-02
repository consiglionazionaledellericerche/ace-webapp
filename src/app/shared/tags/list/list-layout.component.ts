import {ChangeDetectionStrategy, Component, EventEmitter, Input, Output} from '@angular/core';
import {Table} from '../../../common/model/table.model';
import {CommonService} from '../../../common/controller/common.service';

@Component({
  selector: 'app-list-layout',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template:
     `
    <div class="row">
      <div class="container">

        <div *ngIf="loading ; else results_table" style="text-align: center;">
          Caricamento ...
          <i class="fa fa-spinner fa-pulse fa-fw"></i>
        </div>

        <ng-template #results_table>
          <div *ngIf="count > 0; else nessun_item" >

            <ul class="list-group" [ngClass]="classForDisplayList()">
              <ng-content></ng-content>
            </ul>

            <table *ngIf="table" class="table table-hover table-bordered table-light" [ngClass]="classForDisplayTable()">
              <thead class="table-secondary">
              <th *ngFor="let key of table.keys"> {{ key | translate }}</th>
              </thead>
              <tbody>
              <tr *ngFor="let row of table.rows" app-table-item (delete)="onDelete($event)" [noEdit]="noEdit"
                  [queryparams]="queryparams" [keys]="table.keys" [row]="row" [hasEditValidita]="hasEditValidita"
                  [serviceAttachment]="serviceAttachment">
              </tr>
              </tbody>
            </table>

          </div>

          
          </ng-template>

        <!-- Paging -->
        <pagination [boundaryLinks]="true" [totalItems]="count"  [maxSize]="5" [(ngModel)]="currentPage" (pageChanged)="pageChanged($event)"
                    class="pagination-sm" previousText="&lsaquo;" nextText="&rsaquo;" firstText="&laquo;" lastText="&raquo;"></pagination>

        <ng-template #nessun_item style="text-align: center;"> {{ 'no_item' | translate }}</ng-template>

      </div>
    </div>
    `,
styles: [`.loadingmask tr { color: lightgray ; }`]
})
export class ListLayoutComponent {

  @Input() table: Table = null;

  @Input() loading : boolean;

  @Input() items = [];

  @Input() page: 0;

  @Input() count = 0;

  @Input() queryparams = {};

  @Input() hasEditValidita = false;

  @Input() serviceAttachment: CommonService<any>;

  @Input() noEdit = false;

  @Output() onChangePage = new EventEmitter();

  @Output() delete = new EventEmitter();

  pageChanged(event: any): void {
    this.onChangePage.emit(event.page-1);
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

