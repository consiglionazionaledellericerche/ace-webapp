import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {PersonaEntitaOrganizzativa} from './personaentitaorganizzativa.model';
import {PersonaEntitaOrganizzativaService} from './personaentitaorganizzativa.service';
import {CommonShowComponent} from '../../common/controller/common-show.component';

@Component({
  selector: 'app-personaentitaorganizzativa-show',
  template:
    `
    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <app-layout-wait [loaded]="isLoaded()"></app-layout-wait>
    <div *ngIf="isLoaded()">

      <app-layout-title [title]="'personaentitaorganizzativa.show'"></app-layout-title>

      <app-show-text [label]="'persona'" [value]="entity.persona.getLabel()"></app-show-text>

      <app-show-text [label]="'entitaorganizzativa'" [value]="entity.entitaOrganizzativa.getLabel()"></app-show-text>

      <app-show-text [label]="'provvedimento'" [value]="entity.provvedimento"></app-show-text>

      <app-show-text [label]="'note'" [value]="entity.note"></app-show-text>

      <app-show-enum [label]="'tipoAppartenenza'" [enumerate]="entity.tipoAppartenenza"></app-show-enum>

      <app-show-text [label]="'inizioValidita'" [value]="entity.inizioValidita | date: 'dd/MM/yyyy'"></app-show-text>

      <app-show-text [label]="'fineValidita'" [value]="entity.fineValidita | date: 'dd/MM/yyyy'"></app-show-text>

      <app-buttons-layout>
        <app-button-back [route]="'../..'"></app-button-back>
      </app-buttons-layout>

    </div>
  `
})
export class PersonaEntitaOrganizzativaShowComponent extends CommonShowComponent<PersonaEntitaOrganizzativa> implements OnInit {

  entity: PersonaEntitaOrganizzativa;

  public constructor(protected service: PersonaEntitaOrganizzativaService,
                     protected route: ActivatedRoute) {
    super(service, route);
  }

  public setEntity(entity: PersonaEntitaOrganizzativa) {
    this.entity = entity;
  }

}
