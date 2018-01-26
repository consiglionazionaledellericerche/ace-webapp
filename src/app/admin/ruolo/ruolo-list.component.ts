import {Component, OnInit} from '@angular/core';
import {Ruolo} from './ruolo.model';
import {RuoloService} from './ruolo.service';
import {CommonListComponent} from '../common/common-list.component';
import {ActivatedRoute} from '@angular/router';

@Component({
  selector: 'app-ruoli',
  template:
  `
    <app-layout-title [title]="'Ruoli'"></app-layout-title>

    <app-control-text formControlName="descr"></app-control-text>

    <app-list-layout [items]="items" [page]="page" [count]="count" (onChangePage)="onChangePage($event)">
      <li *ngFor="let item of items" class="list-group-item">
        <app-list-item [item]="item" (onDelete)="onDelete(item.getId())">
          {{ item.getLabel() }}
        </app-list-item>
      </li>
    </app-list-layout>
  `
})
export class RuoloListComponent extends CommonListComponent<Ruolo> implements OnInit {

  public items: Ruolo[] = [];

  public page = 0;

  public count = 0;

  public descrizione = ''

  public constructor(protected ruoloService: RuoloService, protected route: ActivatedRoute) {
    super(ruoloService, route);
  }

  public setItems(items: Ruolo[]) {
    this.items = items;
  }

  public setCount(count: number) {
    this.count = count;
  }

  public setPage(page: number) {
    this.page = page;
  }

  public getPage() {
    return this.page;
  }

  public getFilter() {
    return {
      'descr': this.descrizione
    };
  }

}
