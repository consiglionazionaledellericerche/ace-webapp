import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {EntitaOrganizzativa} from './entitaorganizzativa.model';
import {EntitaOrganizzativaService} from './entitaorganizzativa.service';
import {CommonShowComponent} from '../../common/common-show.component';

@Component({
  selector: 'app-entitaorganizzativa-show',
  template:
    `
    <div *ngIf="entity">

      <app-layout-title [title]="'entitaorganizzativa.show'" [subTitle]="entity.getLabel()"></app-layout-title>

      <app-show-text [label]="'denominazione'" [value]="entity.denominazione"></app-show-text>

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
