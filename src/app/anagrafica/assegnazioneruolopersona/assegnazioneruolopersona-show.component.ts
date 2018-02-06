import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {AssegnazioneRuoloPersona} from './assegnazioneruolopersona.model';
import {AssegnazioneRuoloPersonaService} from './assegnazioneruolopersona.service';
import {CommonShowComponent} from '../../common/common-show.component';

@Component({
  selector: 'app-assegnazioneruolopersona-show',
  template:
    `
    <div *ngIf="entity">

      <app-layout-title [title]="'assegnazioneruolopersona.show'" [subTitle]="entity.getLabel()"></app-layout-title>

      <!--<app-show-text [label]="'denominazione'" [value]="entity.denominazione"></app-show-text>-->

      <!--<app-show-text [label]="'denominazionebreve'" [value]="entity.denominazionebreve"></app-show-text>-->

      <!--<app-show-text [label]="'sigla'" [value]="entity.sigla"></app-show-text>-->

      <!--<app-show-text [label]="'idnsip'" [value]="entity.idnsip"></app-show-text>-->

      <!--<app-show-text [label]="'cdsuo'" [value]="entity.cdsuo"></app-show-text>-->

      <!--<app-show-text [label]="'carattere'" [value]="entity.carattere"></app-show-text>-->

      <!--<app-show-text [label]="'tipoassegnazioneruolopersona'" [value]="entity.tipo.getLabel()"></app-show-text>-->

      <!--<app-show-text [label]="'iniziovalidita'" [value]="entity.iniziovalidita | date: 'dd/MM/yyyy'"></app-show-text>-->

      <!--<app-show-text [label]="'finevalidita'" [value]="entity.finevalidita | date: 'dd/MM/yyyy'"></app-show-text>-->

      <app-buttons-layout>
        <app-button-back [route]="'../..'"></app-button-back>
      </app-buttons-layout>

    </div>
  `
})
export class AssegnazioneRuoloPersonaShowComponent extends CommonShowComponent<AssegnazioneRuoloPersona> implements OnInit {

  entity: AssegnazioneRuoloPersona;

  public constructor(protected service: AssegnazioneRuoloPersonaService,
                     protected route: ActivatedRoute) {
    super(service, route);
  }

  public setEntity(entity: AssegnazioneRuoloPersona) {
    this.entity = entity;
  }

}
