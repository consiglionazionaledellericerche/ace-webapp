import {Component, EventEmitter, Input, Output} from '@angular/core';
import {CommonService} from '../../../common/common.service';

@Component({
  selector: 'app-list-layout',
  template:
     `
    <div class="row">
      <div class="container">
        <div *ngIf="items.length > 0; else nessun_item" >
          <ul class="list-group">

            <ng-content></ng-content>

          </ul>
        </div>

        <!-- Paging -->
        <nav *ngIf="count > 0" class="mt-3 text-center d-inline-block">
          <ul class="pagination pagination-sm">
            <li class="page-item" [ngClass]="{'disabled': !hasPrevious()}">
              <a class="page-link" (click)="previous()">{{ '&laquo;' | translate }}</a>
            </li>
            <li class="page-item" [ngClass]="{'active': pageActive(p) }" *ngFor="let p of getPages()">
              <a class="page-link" (click)="select(p)">{{ p + 1 }}</a>
            </li>
            <li class="page-item" [ngClass]="{'disabled': !hasNext()}">
              <a class="page-link" (click)="next()">{{ '&raquo;' | translate }}</a>
            </li>
          </ul>
        </nav>

        <!-- Recap -->
        <div *ngIf="count > 0" class="d-inline-block float-right mt-3">
          <small>
          {{ 'present' | translate }} {{ count }} {{ 'occurrences' | translate }}.
              {{ 'shown_from' | translate }} {{ showFrom() }} {{ 'shown_to' | translate }} {{ showTo() }}.
          </small>
        </div>

        <ng-template #nessun_item> {{ 'no_item' | translate }}</ng-template>

      </div>
    </div>
    `,
})
export class ListLayoutComponent {

  public static ROUND = 2;

  @Input() items = [];

  @Input() page: 0;

  @Input() count = 0;

  @Output() onChangePage = new EventEmitter();

  public getPages() {

    // previous 1 << 10 11 12 13 14 >> ultima next

    // count -> totali

    // numPages() -> numero di pagine totali

    // 1) costruire l'array con l'intorno della pagina corrente

    const totalIndex = this.numPages() - 1;

    // console.log(this.page);
    let minViz = +this.page - ListLayoutComponent.ROUND;
    let maxViz = +this.page + ListLayoutComponent.ROUND;

    const toDisplay = ListLayoutComponent.ROUND + ListLayoutComponent.ROUND + 1;

    // normal bound
    if (minViz < 0) {
      minViz = 0;
    }
    if (maxViz > totalIndex) {
      maxViz = totalIndex;
    }

    // cover
    const visualized = maxViz - minViz + 1;
    if (visualized < toDisplay) {
      maxViz = maxViz + toDisplay - visualized;
    }
    if (maxViz > totalIndex) {
      maxViz = totalIndex;
    }

    const list = [];
    for (let i = minViz; i <= maxViz; i++) {
      list.push(i);
    }

    return list;
  }

  public pageActive(i: number) {
    return i === this.page;
  }

  public next() {
    this.onChangePage.emit(this.page + 1);
  }

  public hasNext() {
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

