import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {CommonShowComponent} from '../../common/controller/common-show.component';
import {TipoEntitaOrganizzativa} from './tipoentitaorganizzativa.model';
import {TipoEntitaOrganizzativaService} from './tipoentitaorganizzativa.service';

@Component({
  selector: 'app-tipoentitaorganizzativa-show',
  template:
    `
    <div *ngIf="entity">

      <!-- Breadcrumbs -->
      <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

      <app-layout-title [title]="'tipoentitaorganizzativa.show'" [subTitle]="entity.getLabel()"></app-layout-title>

      <app-show-text [label]="'descr'" [value]="entity.descr"></app-show-text>

      <app-show-text [label]="'sigla'" [value]="entity.sigla"></app-show-text>

      <app-show-text [value]="entity.inizioValidita | date: 'dd/MM/yyyy'"></app-show-text>

      <app-show-text [value]="entity.fineValidita | date: 'dd/MM/yyyy'"></app-show-text>

      <app-buttons-layout>
        <app-button-back [route]="'../..'"></app-button-back>
      </app-buttons-layout>

    </div>
  `
})
export class TipoEntitaOrganizzativaShowComponent extends CommonShowComponent<TipoEntitaOrganizzativa> implements OnInit {

  entity: TipoEntitaOrganizzativa;

  public constructor(protected service: TipoEntitaOrganizzativaService,
                     protected route: ActivatedRoute) {
    super(service, route);
  }

  public setEntity(entity: TipoEntitaOrganizzativa) {
    this.entity = entity;
  }

}
