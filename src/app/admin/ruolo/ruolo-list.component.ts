import {Component, OnInit} from '@angular/core';
import {Ruolo} from './ruolo.model';
import {RuoloService} from './ruolo.service';
import {CommonListComponent} from '../common/common-list.component';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'app-ruoli',
  template:
  `
    <app-layout-title [title]="'Ruoli'"></app-layout-title>

    <app-list-layout [items]="items">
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

    public constructor(protected ruoloService: RuoloService) {
      super(ruoloService);
    }

    public setItems(items: Ruolo[]) {
      this.items = items;
    }

    public ngOnInit() {
      this.loadList();
    }

}
