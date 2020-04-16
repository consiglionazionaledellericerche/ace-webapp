import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Persona} from './persona.model';
import {PersonaService} from './persona.service';
import {CommonShowComponent} from '../../common/controller/common-show.component';

@Component({
  selector: 'app-persona-show',
  template:
    `
    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <app-layout-wait [loaded]="isLoaded()"></app-layout-wait>
    <div *ngIf="isLoaded()">

      <app-layout-title [title]="'persona.show'"
                        [subTitle]="entity.getLabel()"></app-layout-title>

      <app-show-text [label]="'cognome'" [value]="entity.cognome | capitalizeFirst"></app-show-text>
      <app-show-text [label]="'nome'" [value]="entity.nome | capitalizeFirst"></app-show-text>

      <app-show-enum [label]="'sesso'" [enumerate]="entity.sesso"></app-show-enum>

      <app-show-text [label]="'matricola'" [value]="entity.matricola"></app-show-text>

      <app-show-text [label]="'codiceFiscale'" [value]="entity.codiceFiscale"></app-show-text>

      <app-show-enum [label]="'tipoContratto'" [enumerate]="entity.tipoContratto"></app-show-enum>

      <app-show-text [label]="'livello'" [value]="entity.livello"></app-show-text>

      <app-show-text [label]="'profilo'" [value]="entity.profilo"></app-show-text>

      <app-show-boolean [label]="'dipendente'" [value]="entity.dipendente"></app-show-boolean>

      <app-show-text [label]="'dataNascita'" [value]="entity.dataNascita | date: 'dd/MM/yyyy'"></app-show-text>

      <app-show-text [label]="'username'" [value]="entity.username"></app-show-text>

      <app-buttons-layout>
        <app-button-back [route]="'../..'"></app-button-back>
      </app-buttons-layout>

    </div>
  `
})
export class PersonaShowComponent extends CommonShowComponent<Persona> implements OnInit {

  entity: Persona;

  public constructor(protected service: PersonaService,
                     protected route: ActivatedRoute) {
    super(service, route);
  }

  public setEntity(entity: Persona) {
    this.entity = entity;
  }

}
