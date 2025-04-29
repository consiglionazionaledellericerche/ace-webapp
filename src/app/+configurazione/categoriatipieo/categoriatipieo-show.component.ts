import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {CommonShowComponent} from '../../common/controller/common-show.component';
import {CategoriaTipiEo} from './categoriatipieo.model';
import {CategoriaTipiEoService} from './categoriatipieo.service';
import {Observable, of as observableOf} from 'rxjs';
import {switchMap} from 'rxjs/operators';

@Component({
    selector: 'app-categoriatipieo-show',
    template: `
    <div *ngIf="entity">

      <!-- Breadcrumbs -->
      <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

      <app-layout-title [title]="'categoriatipieo.show'" [subTitle]="entity.getLabel()"></app-layout-title>

      <app-show-text [label]="'descr'" [value]="entity.descr"></app-show-text>

      <app-show-text [label]="'sigla'" [value]="entity.sigla"></app-show-text>

      <app-show-multi [label]="'tipiEntitaOrganizzativa'" [values]="entity.tipi"></app-show-multi>

      <app-buttons-layout>
        <app-button-back [route]="'../..'"></app-button-back>
      </app-buttons-layout>

    </div>
  `,
    standalone: false
})
export class CategoriaTipiEoShowComponent extends CommonShowComponent<CategoriaTipiEo> implements OnInit {

  entity: CategoriaTipiEo;

  public constructor(protected service: CategoriaTipiEoService,
                     protected route: ActivatedRoute) {
    super(service, route);
  }

  public setEntity(entity: CategoriaTipiEo) {
    this.entity = entity;
  }

}
