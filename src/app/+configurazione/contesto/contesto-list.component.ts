import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {Contesto} from './contesto.model';
import {ContestoService} from './contesto.service';
import {ActivatedRoute} from '@angular/router';
import {FormControl, FormGroup} from '@angular/forms';
import {NavigationService} from '../../core/navigation.service';
import { ApiMessageService } from '../../core/api-message.service';
import { ContestoEditComponent } from './contesto-edit.component';
import { ContestoShowComponent } from './contesto-show.component';
import { CommonModalListComponent } from '../../common/controller/common-modal-list.component';
import { BsModalService } from 'ngx-bootstrap/modal';

@Component({
    selector: 'app-contesto',
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Title -->
    <app-layout-title [title]="'contesto.list'"></app-layout-title>

    <!-- Header : filtro e tasto new -->
    <app-list-header-layout>
        <form *ngIf="filterForm" class="form-inline" [formGroup]="filterForm">
          <app-control-text formControlName="descr" [inline]="true"
                            [noLabel]="true" [prepend]="'search'" [placeholder]="'descr'" [showValidation]="false">
          </app-control-text>

          <app-button-new [active]="canCreate" class="ms-auto" [route]="'create'"></app-button-new>
        </form>
    </app-list-header-layout>

    <!-- List -->
    <app-list-layout [loading]="loading" [table]="service.getTable(items)" [items]="items" [page]="getPage()"
                     [count]="count" (onChangePage)="onChangePage($event)"
                     [openModal]="true" (openEditModal)="openEditModal($event)" (openShowModal)="openShowModal($event)">
      <!-- elenco per smartphone (la tabella si vede da tablet in su) -->
      <li *ngFor="let item of items" [ngClass]="listItemClasses()">
        <app-list-item [item]="item" [openModal]="true" (openShowModal)="openShowModal($event)"
                       (openEditModal)="openEditModal($event)" (onDelete)="onDelete(item.getId())">
          <div>{{ item.getLabel() }}</div>
        </app-list-item>
      </li>
    </app-list-layout>
  `,
    standalone: false
})
export class ContestoListComponent extends CommonModalListComponent<Contesto> implements OnInit {

  public items: Contesto[] = [];

  public constructor(public service: ContestoService,
                     protected route: ActivatedRoute,
                     protected changeDetector: ChangeDetectorRef,
                     protected navigationService: NavigationService,
                     protected modalService: BsModalService,
                     protected apiMessageService: ApiMessageService) {
    super(service, route, changeDetector, navigationService, modalService, apiMessageService);
  }

  public setItems(items: Contesto[]) {
    this.items = items;
  }

  public getItems(): Contesto[] {
    return this.items;
  }

  public buildFilterForm(): FormGroup {
    return new FormGroup({
      descr: new FormControl('')
    });
  }

  public getEditComponent() {
    return ContestoEditComponent;
  };

  public getShowComponent() {
    return ContestoShowComponent;
  };
}