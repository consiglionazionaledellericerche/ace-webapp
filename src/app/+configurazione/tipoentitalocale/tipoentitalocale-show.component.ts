import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {CommonShowComponent} from '../../common/controller/common-show.component';
import {TipoEntitaLocale} from './tipoentitalocale.model';
import {TipoEntitaLocaleService} from './tipoentitalocale.service';

@Component({
    selector: 'app-tipoentitalocale-show',
    template: `
    <div *ngIf="entity">

      <!-- Breadcrumbs -->
      <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

      <app-layout-title [title]="'tipoentitalocale.show'" [subTitle]="entity.getLabel()"></app-layout-title>

      <app-show-text [label]="'descr'" [value]="entity.descr"></app-show-text>

      <app-buttons-layout>
        <app-button-back [route]="'../..'"></app-button-back>
      </app-buttons-layout>

    </div>
  `,
    standalone: false
})
export class TipoEntitaLocaleShowComponent extends CommonShowComponent<TipoEntitaLocale> implements OnInit {

  entity: TipoEntitaLocale;

  public constructor(protected service: TipoEntitaLocaleService,
                     protected route: ActivatedRoute) {
    super(service, route);
  }

  public setEntity(entity: TipoEntitaLocale) {
    this.entity = entity;
  }

}
