import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Ruolo} from './ruolo.model';
import {RuoloService} from './ruolo.service';
import {CommonShowComponent} from '../../common/controller/common-show.component';

@Component({
  selector: 'app-ruolo-show',
  template:
    `
    <div *ngIf="entity">

      <!-- Breadcrumbs -->
      <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

      <app-layout-title [title]="'ruolo.show'" [subTitle]="entity.getLabel()"></app-layout-title>

      <app-show-text [label]="'descr'" [value]="entity.descr"></app-show-text>

      <app-buttons-layout>
        <app-button-back [route]="'../..'"></app-button-back>
      </app-buttons-layout>

    </div>
  `
})
export class RuoloShowComponent extends CommonShowComponent<Ruolo> implements OnInit {

  entity: Ruolo;

  public constructor(protected service: RuoloService,
                     protected route: ActivatedRoute) {
    super(service, route);
  }

  public setEntity(entity: Ruolo) {
    this.entity = entity;
  }

}
