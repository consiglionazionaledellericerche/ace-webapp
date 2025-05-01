import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {EntitaLocale} from './entitalocale.model';
import {EntitaLocaleService} from './entitalocale.service';
import {CommonShowComponent} from '../../common/controller/common-show.component';

@Component({
    selector: 'app-entitalocale-show',
    template: `
    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <app-layout-wait [loaded]="isLoaded()"></app-layout-wait>
    <div *ngIf="isLoaded()">

      <app-layout-title [title]="'entitalocale.show'"></app-layout-title>

      <app-show-text [label]="'tipoentitalocale'" [value]="entity.tipo.getLabel()"></app-show-text>

      @for (indirizzo of entity.indirizzi; track indirizzo) {
        <app-show-text [label]="'Indirizzo'" [value]="indirizzo.getLabel()"></app-show-text>      
      }

      <app-show-text [label]="'Sede disagiata'" [value]="entity.sedeDisagiata"></app-show-text>

      <app-show-text [label]="'Entità organizzative associate'" [value]="entity.entitaOrganizzative.length"></app-show-text>

      <app-show-text [label]="'Inizio Validità'" [value]="entity.inizioValidita | date: 'dd/MM/yyyy'"></app-show-text>

      <app-show-text [label]="'Fine Validità'" [value]="entity.fineValidita | date: 'dd/MM/yyyy'"></app-show-text>

      <app-buttons-layout>
        <app-button-back [route]="'../..'"></app-button-back>
      </app-buttons-layout>

    </div>
  `,
    standalone: false
})
export class EntitaLocaleShowComponent extends CommonShowComponent<EntitaLocale> implements OnInit {

  entity: EntitaLocale;

  public constructor(protected service: EntitaLocaleService,
                     protected route: ActivatedRoute) {
    super(service, route);
  }

  public setEntity(entity: EntitaLocale) {
    this.entity = entity;
  }

}
