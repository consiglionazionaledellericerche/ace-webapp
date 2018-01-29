import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Persona} from './persona.model';
import {PersonaService} from './persona.service';
import {CommonShowComponent} from '../../common/common-show.component';

@Component({
  selector: 'app-persona-show',
  template:
    `
    <div *ngIf="entity">

      <app-layout-title [title]="'persona.show'"
                        [subTitle]="entity.getLabel()"></app-layout-title>

      <app-show-text [label]="'cognome'" [value]="entity.cognome | capitalizeFirst"></app-show-text>
      <app-show-text [label]="'nome'" [value]="entity.nome | capitalizeFirst"></app-show-text>

      <app-show-text [label]="'sesso'" [value]="entity.sesso | gender | capitalizeFirst"></app-show-text>

      <app-show-text [label]="'matricola'" [value]="entity.matricola"></app-show-text>

      <app-show-text [label]="'codicefiscale'" [value]="entity.codiceFiscale"></app-show-text>

      <app-show-text [label]="'datanascita'" [value]="entity.dataNascita | date: 'dd/MM/yyyy'"></app-show-text>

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
