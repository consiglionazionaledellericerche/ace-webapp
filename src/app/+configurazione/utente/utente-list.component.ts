import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {Utente} from './utente.model';
import {UtenteService} from './utente.service';
import {CommonListComponent} from '../../common/controller/common-list.component';
import {ActivatedRoute} from '@angular/router';
import {FormControl, FormGroup} from '@angular/forms';
import {NavigationService} from '../../core/navigation.service';
import { ApiMessageService } from '../../core/api-message.service';

@Component({
    selector: 'app-utente',
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Title -->
    <app-layout-title [title]="'utente.list'"></app-layout-title>

    <!-- Header : filtro e tasto new -->
    <app-list-header-layout>
        <form *ngIf="filterForm" class="form-inline" [formGroup]="filterForm">
          <app-control-text formControlName="username" [inline]="true"
                            [noLabel]="true" [prepend]="'search'" [placeholder]="'username'" [showValidation]="false">
          </app-control-text>

          <app-button-new [active]="canCreate" class="ms-auto" [route]="'create'"></app-button-new>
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
export class UtenteListComponent extends CommonListComponent<Utente> implements OnInit {

  public items: Utente[] = [];

  public constructor(public service: UtenteService,
                     protected route: ActivatedRoute,
                     protected changeDetector: ChangeDetectorRef,
                     protected navigationService: NavigationService,
                     protected apiMessageService: ApiMessageService) {
    super(service, route, changeDetector, navigationService, apiMessageService);
  }

  public setItems(items: Utente[]) {
    this.items = items;
  }

  public getItems(): Utente[] {
    return this.items;
  }

  public buildFilterForm(): FormGroup {
    return new FormGroup({
      username: new FormControl('')
    });
  }

}
