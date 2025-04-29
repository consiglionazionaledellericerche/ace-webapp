import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {FasciaEntitaOrganizzativa} from './fasciaentitaorganizzativa.model';
import {FasciaEntitaOrganizzativaService} from './fasciaentitaorganizzativa.service';
import {CommonShowComponent} from '../../common/controller/common-show.component';

@Component({
    selector: 'app-fasciaentitaorganizzativa-show',
    template: `
    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <app-layout-wait [loaded]="isLoaded()"></app-layout-wait>
    <div *ngIf="isLoaded()">

      <app-layout-title [title]="'fasciaentitaorganizzativa.show'"></app-layout-title>

      <app-show-text [label]="'persona'" [value]="entity.fascia.getLabel()"></app-show-text>

      <app-show-text [label]="'entitaorganizzativa'" [value]="entity.entitaOrganizzativa.getLabel()"></app-show-text>

      <app-show-text [label]="'inizioValidita'" [value]="entity.inizioValidita | date: 'dd/MM/yyyy'"></app-show-text>

      <app-show-text [label]="'fineValidita'" [value]="entity.fineValidita | date: 'dd/MM/yyyy'"></app-show-text>

      <app-buttons-layout>
        <app-button-back [route]="'../..'"></app-button-back>
      </app-buttons-layout>

    </div>
  `,
    standalone: false
})
export class FasciaEntitaOrganizzativaShowComponent extends CommonShowComponent<FasciaEntitaOrganizzativa> implements OnInit {

  entity: FasciaEntitaOrganizzativa;

  public constructor(protected service: FasciaEntitaOrganizzativaService,
                     protected route: ActivatedRoute) {
    super(service, route);
  }

  public setEntity(entity: FasciaEntitaOrganizzativa) {
    this.entity = entity;
  }

}
