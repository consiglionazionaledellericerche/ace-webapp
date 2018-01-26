import {Component, EventEmitter, Input, Output} from '@angular/core';
import {CommonService} from '../../../admin/common/common.service';

@Component({
  selector: 'app-list-layout',
  template:
     `
    <div class="row">
      <div class="container mb-2">
        <app-button-new [route]="createRoute"></app-button-new>
      </div>
      <div class="container">
        <div *ngIf="items.length > 0; else nessun_item" >
          <ul class="list-group">

            <ng-content></ng-content>

          </ul>
        </div>

        <!-- Paging -->
        <nav aria-label="Page navigation example" class="mt-3 text-center d-inline-block">
          <ul class="pagination pagination-sm">
            <li class="page-item" [ngClass]="{'disabled': !hasPrevious()}">
              <a class="page-link" (click)="previous()">{{ 'previous' | translate }}</a>
            </li>
            <li class="page-item" [ngClass]="{'active': pageActive(i) }" *ngFor="let page of getPages(); let i = index">
              <a class="page-link" (click)="select(i)">{{ i + 1 }}</a>
            </li>
            <li class="page-item" [ngClass]="{'disabled': !hasNext()}">
              <a class="page-link" (click)="next()">{{ 'next' | translate }}</a>
            </li>
          </ul>
        </nav>

        <!-- Recap -->
        <div class="d-inline-block float-right mt-3">
          <small>
          Presenti {{ count }} occorrenze. Mostrate dalla {{ showFrom() }} alla {{ showTo() }}.
          </small>
        </div>

        <ng-template #nessun_item> {{ 'no_item' | translate }}</ng-template>

      </div>
    </div>
    `,
})
export class ListLayoutComponent {

  @Input() items = [];

  @Input() page = 0;

  @Input() count = 0;

  @Input() createRoute = 'create';

  @Output() onChangePage = new EventEmitter();

  public getPages() {
    return Array(this.numPages()).fill(0).map((x, i) => i); // un fittizio array di 0 per iterare.
  }

  public pageActive(i: number) {
    return i === this.page;
  }

  public next() {
    this.onChangePage.emit(this.page + 1);
  }

  public hasNext() {
    console.log(this.page);
    console.log(this.numPages());
    return this.page < this.numPages() - 1;
  }

  public previous() {
    this.onChangePage.emit(this.page - 1);
  }

  public hasPrevious() {
    return this.page > 0;
  }

  public select(i: number) {
    this.onChangePage.emit(i);
  }

  public numPages(): number {
    let remaining = this.count;
    let numPages = 0;
    while (remaining > 0) {
      remaining = remaining - CommonService.PAGE_OFFSET;
      numPages++;
    }
    return numPages;
  }

  public showFrom() {
    return this.page * CommonService.PAGE_OFFSET + 1;
  }

  public showTo() {
    const to = this.showFrom() + CommonService.PAGE_OFFSET;
    return to > this.count ? this.count : to - 1;
  }

}

