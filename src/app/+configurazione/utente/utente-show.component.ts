import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Utente} from './utente.model';
import {UtenteService} from './utente.service';
import {CommonShowComponent} from '../../common/controller/common-show.component';

@Component({
    selector: 'app-utente-show',
    template: `
    <div *ngIf="entity">

      <!-- Breadcrumbs -->
      <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

      <app-layout-title [title]="'utente.show'" [subTitle]="entity.getLabel()"></app-layout-title>

      <app-show-text [label]="'username'" [value]="entity.username"></app-show-text>

      <app-show-text [label]="'email'" [value]="entity.email"></app-show-text>

      <app-show-text [label]="'scadAccount'" [value]="entity.scadAccount | date: 'dd/MM/yyyy'"></app-show-text>

      <app-show-text [label]="'ultimoAccesso'" [value]="entity.ultimoAccesso | date: 'dd/MM/yyyy HH:mm:ss'"></app-show-text>

      <app-show-text [label]="'indirizzoUltimoAccesso'" [value]="entity.indirizzoUltimoAccesso"></app-show-text>

      <app-show-text [label]="'inattivo'" [value]="entity.inattivo"></app-show-text>

      <app-show-text *ngIf="entity.persona" [label]="'persona'" [value]="entity.persona.getLabel()"></app-show-text>

      <app-buttons-layout>
        <app-button-back [route]="'../..'"></app-button-back>
      </app-buttons-layout>

    </div>
  `,
    standalone: false
})
export class UtenteShowComponent extends CommonShowComponent<Utente> implements OnInit {

  entity: Utente;

  public constructor(protected service: UtenteService,
                     protected route: ActivatedRoute) {
    super(service, route);
  }

  public setEntity(entity: Utente) {
    this.entity = entity;
  }

}
