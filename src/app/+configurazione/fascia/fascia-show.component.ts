import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Fascia} from './fascia.model';
import {FasciaService} from './fascia.service';
import {CommonShowComponent} from '../../common/controller/common-show.component';
import {Select2Template} from '../../common/template/select2-template';

@Component({
    selector: 'app-fascia-show',
    template: `
    <div *ngIf="entity">

      <!-- Breadcrumbs -->
      <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

      <app-layout-title [title]="'fascia.show'" [subTitle]="entity.getLabel()"></app-layout-title>

      <app-show-text [label]="'descr'" [value]="entity.descr"></app-show-text>

      <app-show-text [label]="'sigla'" [value]="entity.sigla"></app-show-text>

      <app-show-text [label]="'importoIndennita'" [value]="entity.importoIndennita"></app-show-text>

      <app-buttons-layout>
        <app-button-back [route]="'../..'"></app-button-back>
      </app-buttons-layout>

    </div>
  `,
    standalone: false
})
export class FasciaShowComponent extends CommonShowComponent<Fascia> implements OnInit {

  entity: Fascia;

  public constructor(protected service: FasciaService,
                     protected route: ActivatedRoute) {
    super(service, route);
  }

  public setEntity(entity: Fascia) {
    this.entity = entity;
  }
}
