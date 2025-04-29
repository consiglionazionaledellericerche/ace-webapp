import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {EntitaLocale} from './entitalocale.model';
import {EntitaLocaleService} from './entitalocale.service';
import {CommonShowComponent} from '../../common/controller/common-show.component';

@Component({
    selector: 'app-entitalocale-show',
    template: `
    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <app-layout-wait [loaded]="isLoaded()"></app-layout-wait>
    <div *ngIf="isLoaded()">

      <app-layout-title [title]="'entitalocale.show'"></app-layout-title>

      <!--<app-show-text [label]="'denominazione'" [value]="entity.denominazione"></app-show-text>-->

      <!--<app-show-text [label]="'denominazionebreve'" [value]="entity.denominazionebreve"></app-show-text>-->

      <!--<app-show-text [label]="'sigla'" [value]="entity.sigla"></app-show-text>-->

      <!--<app-show-text [label]="'idnsip'" [value]="entity.idnsip"></app-show-text>-->

      <!--<app-show-text [label]="'cdsuo'" [value]="entity.cdsuo"></app-show-text>-->

      <!--<app-show-text [label]="'carattere'" [value]="entity.carattere"></app-show-text>-->

      <!--<app-show-text [label]="'tipoentitalocale'" [value]="entity.tipo.getLabel()"></app-show-text>-->

      <!--<app-show-text [value]="entity.inizioValidita | date: 'dd/MM/yyyy'"></app-show-text>-->

      <!--<app-show-text [value]="entity.fineValidita | date: 'dd/MM/yyyy'"></app-show-text>-->

      <alert type="warning">
        Vista da implementare.
      </alert>

      <app-buttons-layout>
        <app-button-back [route]="'../..'"></app-button-back>
      </app-buttons-layout>

    </div>
  `,
    standalone: false
})
export class EntitaLocaleShowComponent extends CommonShowComponent<EntitaLocale> implements OnInit {

  entity: EntitaLocale;

  public constructor(protected service: EntitaLocaleService,
                     protected route: ActivatedRoute) {
    super(service, route);
  }

  public setEntity(entity: EntitaLocale) {
    this.entity = entity;
  }

}
