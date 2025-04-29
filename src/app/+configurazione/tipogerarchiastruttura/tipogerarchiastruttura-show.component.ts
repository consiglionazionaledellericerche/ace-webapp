import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {CommonShowComponent} from '../../common/controller/common-show.component';
import {TipoGerarchiaStruttura} from './tipogerarchiastruttura.model';
import {TipoGerarchiaStrutturaService} from './tipogerarchiastruttura.service';

@Component({
    selector: 'app-tipogerarchiastruttura-show',
    template: `
    <div *ngIf="entity">

      <!-- Breadcrumbs -->
      <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

      <app-layout-title [title]="'tipogerarchiastruttura.show'" [subTitle]="entity.getLabel()"></app-layout-title>

      <app-show-text [label]="'tipoGerarchia'" [value]="entity.tipoGerarchia.getLabel()"></app-show-text>

      <app-show-text *ngIf="entity.padre" [label]="'padre'" [value]="entity.padre.getLabel()"></app-show-text>

      <app-show-text [label]="'figlio'" [value]="entity.figlio.getLabel()"></app-show-text>

      <app-show-text [label]="'modifica'" [value]="entity.modifica"></app-show-text>

      <app-show-text [label]="'ordine'" [value]="entity.ordine"></app-show-text>

      <app-buttons-layout>
        <app-button-back [route]="'../..'"></app-button-back>
      </app-buttons-layout>

    </div>
  `,
    standalone: false
})
export class TipoGerarchiaStrutturaShowComponent extends CommonShowComponent<TipoGerarchiaStruttura> implements OnInit {

  entity: TipoGerarchiaStruttura;

  public constructor(protected service: TipoGerarchiaStrutturaService,
                     protected route: ActivatedRoute) {
    super(service, route);
  }

  public setEntity(entity: TipoGerarchiaStruttura) {
    this.entity = entity;
  }

}
