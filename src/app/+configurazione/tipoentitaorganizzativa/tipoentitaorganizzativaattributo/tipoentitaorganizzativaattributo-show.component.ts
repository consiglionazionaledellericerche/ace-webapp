import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {CommonShowComponent} from '../../../common/controller/common-show.component';
import {TipoEntitaOrganizzativaAttributo} from './tipoentitaorganizzativaattributo.model';
import {TipoEntitaOrganizzativaAttributoService} from './tipoentitaorganizzativaattributo.service';

@Component({
    selector: 'app-tipoentitaorganizzativaattributo-show',
    template: `
    <div *ngIf="entity">

      <!-- Breadcrumbs -->
      <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

      <app-layout-title [title]="'tipoentitaorganizzativaattributo.show'" [subTitle]="entity.getLabel()"></app-layout-title>

      <app-show-text [label]="'nome'" [value]="entity.nome"></app-show-text>

      <app-show-enum [label]="'tipo'" [enumerate]="entity.tipo"></app-show-enum>

      <app-buttons-layout>
        <app-button-back [route]="'../..'"></app-button-back>
      </app-buttons-layout>

    </div>
  `,
    standalone: false
})
export class TipoEntitaOrganizzativaAttributoShowComponent extends CommonShowComponent<TipoEntitaOrganizzativaAttributo> implements OnInit {

  entity: TipoEntitaOrganizzativaAttributo;


  public constructor(protected service: TipoEntitaOrganizzativaAttributoService,
                     protected route: ActivatedRoute) {
    super(service, route);
  }

  public setEntity(entity: TipoEntitaOrganizzativaAttributo) {
    this.entity = entity;
  }

}
