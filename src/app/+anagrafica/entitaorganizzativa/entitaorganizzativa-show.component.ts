import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {EntitaOrganizzativa} from './entitaorganizzativa.model';
import {EntitaOrganizzativaService} from './entitaorganizzativa.service';
import {CommonShowComponent} from '../../common/controller/common-show.component';

@Component({
  selector: 'app-entitaorganizzativa-show',
  template:
    `
    <div *ngIf="entity">

      <!-- Breadcrumbs -->
      <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

      <app-layout-title [title]="'entitaorganizzativa.show'"></app-layout-title>

      <app-show-text [label]="'denominazione'" [value]="entity.denominazione"></app-show-text>

      <app-show-text [label]="'denominazioneBreve'" [value]="entity.denominazioneBreve"></app-show-text>

      <app-show-text [label]="'sigla'" [value]="entity.sigla"></app-show-text>

      <app-show-text [label]="'idnsip'" [value]="entity.idnsip"></app-show-text>

      <app-show-text [label]="'cdsuo'" [value]="entity.cdsuo"></app-show-text>

      <app-show-text [label]="'carattere'" [value]="entity.carattere"></app-show-text>

      <app-show-text [label]="'tipoentitaorganizzativa'" [value]="entity.tipo.getLabel()"></app-show-text>

      <app-show-text [label]="'indirizzoPrincipale'" [value]="entity.getLabelIndirizzoPrincipale()"></app-show-text>

      <app-show-text [label]="'inizioValidita'" [value]="entity.inizioValidita | date: 'dd/MM/yyyy'"></app-show-text>

      <app-show-text [label]="'fineValidita'" [value]="entity.fineValidita | date: 'dd/MM/yyyy'"></app-show-text>
      <app-buttons-layout>
        <app-button-back [route]="'../..'"></app-button-back>
      </app-buttons-layout>

    </div>
  `
})
export class EntitaOrganizzativaShowComponent extends CommonShowComponent<EntitaOrganizzativa> implements OnInit {

  entity: EntitaOrganizzativa;

  public constructor(protected service: EntitaOrganizzativaService,
                     protected route: ActivatedRoute) {
    super(service, route);
  }

  public setEntity(entity: EntitaOrganizzativa) {
    this.entity = entity;
  }

}
