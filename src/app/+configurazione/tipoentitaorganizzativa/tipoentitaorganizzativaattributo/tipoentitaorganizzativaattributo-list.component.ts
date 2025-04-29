import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {TipoEntitaOrganizzativaAttributo} from './tipoentitaorganizzativaattributo.model';
import {TipoEntitaOrganizzativaAttributoService} from './tipoentitaorganizzativaattributo.service';
import {CommonListComponent} from '../../../common/controller/common-list.component';
import {ActivatedRoute} from '@angular/router';
import { FormGroup} from '@angular/forms';
import { NavigationService } from '../../../core/navigation.service';
import { ApiMessageService } from '../../../core/api-message.service';

@Component({
    selector: 'app-tipoentitaorganizzativaattributo',
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Title -->
    <app-layout-title [title]="'tipoentitaorganizzativaattributo.list'"></app-layout-title>

    <!-- Header : filtro e tasto new -->
    <app-list-header-layout>
        <form *ngIf="filterForm" class="form-inline" [formGroup]="filterForm">

          <app-button-new [active]="canCreate" class="ml-auto" [route]="'create'"></app-button-new>

        </form>
    </app-list-header-layout>
    <!-- List -->
    <app-list-layout [loading]="loading" [table]="service.getTable(items)" [items]="items" [page]="getPage()"
                     [count]="count" (onChangePage)="onChangePage($event)">
      <li *ngFor="let item of items" [ngClass]="listItemClasses()">
        <app-list-item [item]="item" (onDelete)="onDelete(item.getId())">
          <div class="col">{{ item.getLabel() }}</div>
        </app-list-item>
      </li>
    </app-list-layout>
  `,
    standalone: false
})
export class TipoEntitaOrganizzativaAttributoListComponent extends CommonListComponent<TipoEntitaOrganizzativaAttributo> implements OnInit {

  public items: TipoEntitaOrganizzativaAttributo[] = [];

  public constructor(public service: TipoEntitaOrganizzativaAttributoService,
                     protected route: ActivatedRoute,
                     protected changeDetector: ChangeDetectorRef,
                     protected navigationService: NavigationService,
                     protected apiMessageService: ApiMessageService) {
    super(service, route, changeDetector, navigationService, apiMessageService);
  }

  public setItems(items: TipoEntitaOrganizzativaAttributo[]) {
    this.items = items;
  }

  public getItems(): TipoEntitaOrganizzativaAttributo[] {
    return this.items;
  }

  public buildFilterForm(): FormGroup {
    return new FormGroup({
      // descr: new FormControl(''),
      // data: new FormControl(new Date())
    });
  }

}
