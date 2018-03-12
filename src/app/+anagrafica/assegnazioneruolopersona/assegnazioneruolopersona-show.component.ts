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

      <app-layout-title [title]="'assegnazioneruolopersona.show'"></app-layout-title>

      <app-show-text [label]="'persona'" [value]="entity.persona.getLabel()"></app-show-text>

      <app-show-text [label]="'ruolo'" [value]="entity.ruolo.getLabel()"></app-show-text>

      <app-show-text [label]="'entitaorganizzativa'" [value]="entity.entitaOrganizzativa.getLabel()"></app-show-text>

      <app-show-text [label]="'provvedimento'" [value]="entity.provvedimento"></app-show-text>

      <app-show-text [label]="'note'" [value]="entity.note"></app-show-text>

      <app-show-text [label]="'iniziovalidita'" [value]="entity.inizioValidita | date: 'dd/MM/yyyy'"></app-show-text>

      <app-show-text [label]="'finevalidita'" [value]="entity.fineValidita | date: 'dd/MM/yyyy'"></app-show-text>

      <app-show-text [label]="'admin'" [value]="entity.admin"></app-show-text>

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
