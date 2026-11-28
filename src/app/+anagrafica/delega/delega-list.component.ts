import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {CommonListComponent} from '../../common/controller/common-list.component';
import {ActivatedRoute} from '@angular/router';
import { FormControl, FormGroup } from '@angular/forms';
import {NavigationService} from '../../core/navigation.service';
import { Delega } from './delega.model';
import { DelegaService } from './delega.service';
import { AuthService } from '../../auth/auth.service';
import { Observable } from 'rxjs';
import { UtenteService } from '../../+configurazione/utente/utente.service';
import { map, switchMap } from 'rxjs/operators';
import { ApiMessageService } from '../../core/api-message.service';

@Component({
    selector: 'app-deleghe',
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Title -->
    <app-layout-title [title]="'deleghe'"></app-layout-title>

    <!-- Header : filtro e tasto new -->
    <app-list-header-layout>
        <form *ngIf="filterForm" class="form-inline clearfix" [formGroup]="filterForm">

          <!--<app-control-select-model-->
            <!--[inline]="true"-->
            <!--[noLabel]="true"-->
            <!--[prepend]="'graduation-cap'"-->
            <!--[items]="ruoli"-->
            <!--[showValidation]="false"-->
            <!--[allowClear]="true"-->
            <!--[placeholder]="'Tutti i ruoli'"-->
            <!--[ttip]="'ruolo'"-->
            <!--formControlName="ruolo"-->
          <!--&gt;-->
          <!--</app-control-select-model>-->

          <!--<app-control-select-model-->
                  <!--[path]="entitaOrganizzativaService.getSelect2Mapping()"-->
                  <!--[template]="entitaOrganizzativaSelect2"-->
                  <!--[baseBuilder]="entitaOrganizzativaBuilder"-->
                  <!--[inline]="true"-->
                  <!--[noLabel]="true"-->
                  <!--[prepend]="'cube'"-->
                  <!--[showValidation]="false"-->
                  <!--[allowClear]="true"-->
                  <!--[placeholder]="'Tutte le entità organizzative'"-->
                  <!--[ttip]="'entitaorganizzativa'"-->
                  <!--formControlName="entitaorganizzativa"-->
          <!--&gt;-->
          <!--</app-control-select-model>-->

          <!--<app-control-text formControlName="persona"-->
                            <!--[inline]="true"-->
                            <!--[showValidation]="false"-->
                            <!--[noLabel]="true"-->
                            <!--[prepend]="'users'"-->
                            <!--[ttip]="'utenti'"-->
                            <!--[placeholder]="'utenti'">-->
          <!--</app-control-text>-->

          <!--<app-control-datepicker formControlName="data"-->
                                  <!--[inline]="true" [noLabel]="true" [showValidation]="false"-->
                                  <!--[ttip]="'ruoloutente'"></app-control-datepicker>-->

          <app-button-new [active]="canCreate" class="ms-auto" [route]="'create'"></app-button-new>

        </form>
    </app-list-header-layout>

    <!-- List -->
    <app-list-layout [loading]="loading" [table]="service.getTable(items)" [items]="items" [page]="getPage()" [noEdit]="true"
                     [count]="count" (onChangePage)="onChangePage($event)" (delete)="onDelete($event)">

      <li *ngFor="let item of items" [ngClass]="listItemClasses()">
        <app-list-item [item]="item" (onDelete)="onDelete(item.getId())">

          <!--<div class="col-sm">-->
            <!--{{ item.utente.getLabel() }}-->
          <!--</div>-->
          <!--<div class="col-sm">-->
            <!--{{ item.ruolo.getLabel() }}-->
          <!--</div>-->
          <!--<div *ngIf="item.entitaOrganizzativa" class="col-sm-6">-->
            <!--{{ item.entitaOrganizzativa.getLabel() }}-->
          <!--</div>-->

        </app-list-item>
      </li>

    </app-list-layout>
  `,
    standalone: false
})
export class DelegaListComponent extends CommonListComponent<Delega> implements OnInit {

  public items: Delega[] = [];
  public utenteId = null;

  public constructor(public service: DelegaService,
                     protected route: ActivatedRoute,
                     protected changeDetector: ChangeDetectorRef,
                     protected navigationService: NavigationService,
                     protected utenteService: UtenteService,
                     protected authService: AuthService,
                     protected apiMessageService: ApiMessageService) {
    super(service, route, changeDetector, navigationService, apiMessageService);
  }

  public setItems(items: Delega[]) {
    this.items = items;
  }

  public getItems(): Delega[] {
    return this.items;
  }

  public beforeOnInit(): Observable<any> {
    return this.authService.getUsername().pipe(switchMap((username:string) => {
      return this.utenteService.byUsername(username).pipe(map(utente => {
        this.utenteId = utente.getId();
      }));
    }));
  }

  public buildFilterForm(): FormGroup {
    return new FormGroup({
      utenteId: new FormControl(this.utenteId),
    });
  }


  public setCanCreate() {
    this.canCreate = true;
  }

}
