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
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-deleghe',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template:
  `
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

          <app-button-new [active]="canCreate" class="ml-auto" [route]="'create'"></app-button-new>

        </form>
    </app-list-header-layout>

    <!-- List -->
    <app-list-layout [table]="service.getTable(items)" [items]="items" [page]="getPage()" [noEdit]="true"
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
  `
})
export class DelegaListComponent extends CommonListComponent<Delega> implements OnInit {

  public items: Delega[] = [];
  public utenteId = null;

  public constructor(public service: DelegaService,
                     protected route: ActivatedRoute,
                     protected changeDetector: ChangeDetectorRef,
                     protected navigationService: NavigationService,
                     protected utenteService: UtenteService,
                     protected authService: AuthService) {
    super(service, route, changeDetector, navigationService);
    // this.ruoloService.getAll().subscribe((items) => {
    //   this.ruoli = items;
    // });
  }

  public setItems(items: Delega[]) {
    this.items = items;
  }

  public beforeOnInit(): Observable<any> {
    return this.utenteService.byUsername(this.authService.getUser().username).pipe(map(utente => {
      this.utenteId = utente.getId();
    }));
  }

  public buildFilterForm(): FormGroup {
    debugger;
    return new FormGroup({
      utenteId: new FormControl(11915),
    });
    // return new FormGroup({
    //   ruolo: new FormControl(null),
    //   persona: new FormControl(null),
    //   entitaorganizzativa: new FormControl(null),
    //   data: new FormControl(new Date()),
    // });
  }


  public setCanCreate() {
    this.canCreate = true;
  }

  // filterFormFetchOptions(): Observable<any> {
  //   return this.ruoloService.getAll().pipe(map((items) => {
  //     this.ruoli = items;
  //   }));
  // }

}
