import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {CommonShowComponent} from '../../common/controller/common-show.component';
import { Delega } from './delega.model';
import { DelegaService } from './delega.service';

@Component({
  selector: 'app-delega-show',
  template:
    `
    <div *ngIf="entity">

      <!-- Breadcrumbs -->
      <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

      <app-layout-title [title]="'ruoloutente'"></app-layout-title>

      <app-show-text [label]="'utente'" [value]="entity.utente.getLabel()"></app-show-text>

      <app-show-text [label]="'ruolo'" [value]="entity.ruolo.getLabel()"></app-show-text>

      <app-show-text *ngIf="entity.entitaOrganizzativa"
                     [label]="'entitaorganizzativa'" [value]="entity.entitaOrganizzativa.getLabel()"></app-show-text>

      <app-show-text [label]="'provvedimento'" [value]="entity.provvedimento"></app-show-text>

      <app-show-text [label]="'note'" [value]="entity.note"></app-show-text>

      <app-show-text [label]="'inizioValidita'" [value]="entity.inizioValidita | date: 'dd/MM/yyyy'"></app-show-text>

      <app-show-text [label]="'fineValidita'" [value]="entity.fineValidita | date: 'dd/MM/yyyy'"></app-show-text>

      <app-show-text [label]="'delega'" [value]="entity.delega"></app-show-text>

      <app-show-text [label]="'attivo'" [value]="entity.attivo"></app-show-text>

      <app-buttons-layout>
        <app-button-back [route]="'../..'"></app-button-back>
      </app-buttons-layout>

    </div>
  `
})
export class DelegaShowComponent extends CommonShowComponent<Delega> implements OnInit {

  entity: Delega;

  public constructor(protected service: DelegaService,
                     protected route: ActivatedRoute) {
    super(service, route);
  }

  public setEntity(entity: Delega) {
    this.entity = entity;
  }

}
