import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {CommonShowComponent} from '../../common/controller/common-show.component';
import {TipoGerarchia} from './tipogerarchia.model';
import {TipoGerarchiaService} from './tipogerarchia.service';

@Component({
  selector: 'app-tipogerarchia-show',
  template:
    `
    <div *ngIf="entity">

      <!-- Breadcrumbs -->
      <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

      <app-layout-title [title]="'tipogerarchia.show'" [subTitle]="entity.getLabel()"></app-layout-title>

      <app-show-text [label]="'descr'" [value]="entity.descr"></app-show-text>

      <app-show-text [label]="'sigla'" [value]="entity.sigla"></app-show-text>

      <app-show-enum [label]="'categoria'" [enumerate]="entity.categoria"></app-show-enum>

      <app-show-multi [label]="'tipiEntitaOrganizzativa'" [values]="entity.tipiEntOrganizzativa"></app-show-multi>

      <app-buttons-layout>
        <app-button-back [route]="'../..'"></app-button-back>
      </app-buttons-layout>

    </div>
  `
})
export class TipoGerarchiaShowComponent extends CommonShowComponent<TipoGerarchia> implements OnInit {

  entity: TipoGerarchia;

  public constructor(protected service: TipoGerarchiaService,
                     protected route: ActivatedRoute) {
    super(service, route);
  }

  public setEntity(entity: TipoGerarchia) {
    this.entity = entity;
  }

}
