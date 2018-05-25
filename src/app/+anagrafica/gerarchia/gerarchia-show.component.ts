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

      <app-show-text [label]="'tipogerarchia'" [value]="entity.tipo.getLabel()"></app-show-text>

      <app-show-text *ngIf="entity.padre" [label]="'padre'" [value]="entity.padre.getLabel()"></app-show-text>
      <app-show-text *ngIf="!entity.padre" [label]="'padre'" [value]="'radice.gerarchia'"></app-show-text>

      <app-show-text [label]="'figlio'" [value]="entity.figlio.getLabel()"></app-show-text>

      <app-show-text [label]="'figlioGuida'" [value]="entity.figlioGuida"></app-show-text>

      <app-show-text [label]="'inizioValidita'" [value]="entity.inizioValidita | date: 'dd/MM/yyyy'"></app-show-text>

      <app-show-text [label]="'fineValidita'" [value]="entity.fineValidita | date: 'dd/MM/yyyy'"></app-show-text>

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
