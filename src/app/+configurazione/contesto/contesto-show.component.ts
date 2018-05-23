import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Contesto} from './contesto.model';
import {ContestoService} from './contesto.service';
import {CommonShowComponent} from '../../common/controller/common-show.component';
import {Ruolo} from '../ruolo/ruolo.model';
import {RuoloService} from '../ruolo/ruolo.service';

@Component({
  selector: 'app-contesto-show',
  template:
    `
    <div *ngIf="entity">

      <!-- Breadcrumbs -->
      <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

      <app-layout-title [title]="'contesto.show'" [subTitle]="entity.getLabel()"></app-layout-title>

      <app-show-text [label]="'descr'" [value]="entity.descr"></app-show-text>

      <app-show-text [label]="'sigla'" [value]="entity.sigla"></app-show-text>

      <app-show-multi [label]="'ruoli'" [values]="ruoli"></app-show-multi>

      <app-buttons-layout>
        <app-button-back [route]="'../..'"></app-button-back>
      </app-buttons-layout>

    </div>
  `
})
export class ContestoShowComponent extends CommonShowComponent<Contesto> implements OnInit {

  entity: Contesto;

  ruoli: Ruolo[] = [];

  public constructor(protected service: ContestoService,
                     protected ruoloService: RuoloService,
                     protected route: ActivatedRoute) {
    super(service, route);
  }

  public setEntity(entity: Contesto) {
    this.entity = entity;
  }

  public onEntityFetch() {
    this.ruoloService.byContesto(this.entity.getId()).subscribe( (list) => {
      this.ruoli = list;
    });
  }

}
