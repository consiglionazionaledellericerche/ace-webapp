import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Gerarchia} from './gerarchia.model';
import {GerarchiaService} from './gerarchia.service';
import {CommonShowComponent} from '../../common/controller/common-show.component';

@Component({
  selector: 'app-gerarchia-show',
  template:
    `
    <div *ngIf="entity">

      <!-- Breadcrumbs -->
      <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

      <app-layout-title [title]="'gerarchia.show'" [subTitle]="entity.getLabel()"></app-layout-title>

      <!--<app-show-text [label]="'denominazione'" [value]="entity.denominazione"></app-show-text>-->

      <!--<app-show-text [label]="'denominazionebreve'" [value]="entity.denominazionebreve"></app-show-text>-->

      <!--<app-show-text [label]="'sigla'" [value]="entity.sigla"></app-show-text>-->

      <!--<app-show-text [label]="'idnsip'" [value]="entity.idnsip"></app-show-text>-->

      <!--<app-show-text [label]="'cdsuo'" [value]="entity.cdsuo"></app-show-text>-->

      <!--<app-show-text [label]="'carattere'" [value]="entity.carattere"></app-show-text>-->

      <!--<app-show-text [label]="'tipoentitaorganizzativa'" [value]="entity.tipo.getLabel()"></app-show-text>-->

      <!--<app-show-text [label]="'iniziovalidita'" [value]="entity.inizioValidita | date: 'dd/MM/yyyy'"></app-show-text>-->

      <!--<app-show-text [label]="'finevalidita'" [value]="entity.fineValidita | date: 'dd/MM/yyyy'"></app-show-text>-->

      <app-buttons-layout>
        <app-button-back [route]="'../..'"></app-button-back>
      </app-buttons-layout>

    </div>
  `
})
export class GerarchiaShowComponent extends CommonShowComponent<Gerarchia> implements OnInit {

  entity: Gerarchia;

  public constructor(protected service: GerarchiaService,
                     protected route: ActivatedRoute) {
    super(service, route);
  }

  public setEntity(entity: Gerarchia) {
    this.entity = entity;
  }

}
