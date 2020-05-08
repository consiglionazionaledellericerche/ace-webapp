import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {RuoloPersona} from './ruolopersona.model';
import {RuoloPersonaService} from './ruolopersona.service';
import {CommonShowComponent} from '../../common/controller/common-show.component';
import {Select2Template} from '../../common/template/select2-template';

@Component({
  selector: 'app-ruolopersona-show',
  template:
    `

    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <app-layout-wait [loaded]="isLoaded()"></app-layout-wait>
    <div *ngIf="isLoaded()">

      <app-layout-title [title]="'ruolopersona'"></app-layout-title>

      <app-show-text [label]="'persona'" [value]="entity.persona.getLabel()"></app-show-text>

      <app-show-item [label]="'ruolo'" [template]="ruoloTemplate" [item]="entity.ruolo"></app-show-item>

      <app-show-text *ngIf="entity.entitaOrganizzativa"
                     [label]="'entitaorganizzativa'" [value]="entity.entitaOrganizzativa.getLabel()"></app-show-text>

      <app-show-text [label]="'provvedimento'" [value]="entity.provvedimento"></app-show-text>

      <app-show-text [label]="'note'" [value]="entity.note"></app-show-text>

      <app-show-text [label]="'inizioValidita'" [value]="entity.inizioValidita | date: 'dd/MM/yyyy'"></app-show-text>

      <app-show-text [label]="'fineValidita'" [value]="entity.fineValidita | date: 'dd/MM/yyyy'"></app-show-text>

      <app-show-text [label]="'admin'" [value]="entity.admin"></app-show-text>

      <app-buttons-layout>
        <app-button-back [route]="'../..'"></app-button-back>
      </app-buttons-layout>

    </div>
  `
})
export class RuoloPersonaShowComponent extends CommonShowComponent<RuoloPersona> implements OnInit {

  entity: RuoloPersona;

  public ruoloTemplate = Select2Template.ruolo;

  public constructor(protected service: RuoloPersonaService,
                     protected route: ActivatedRoute) {
    super(service, route);
  }

  public setEntity(entity: RuoloPersona) {
    this.entity = entity;
  }

}
