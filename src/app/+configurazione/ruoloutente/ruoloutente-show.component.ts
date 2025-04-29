import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {RuoloUtente} from './ruoloutente.model';
import {RuoloUtenteService} from './ruoloutente.service';
import {CommonShowComponent} from '../../common/controller/common-show.component';

@Component({
    selector: 'app-ruoloutente-show',
    template: `
    <div *ngIf="entity">

      <!-- Breadcrumbs -->
      <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

      <app-layout-title [title]="'ruoloutente'"></app-layout-title>

      <app-show-text [label]="'utente'" [value]="entity.utente.getLabel()"></app-show-text>

      <app-show-text [label]="'ruolo'" [value]="entity.ruolo.getLabel()"></app-show-text>

      <app-show-text *ngIf="entity.entitaOrganizzativa"
                     [label]="'entitaorganizzativa'" [value]="entity.entitaOrganizzativa.getLabel()"></app-show-text>

      <app-show-text *ngIf="entity.ruolo && entity.ruolo.contesto.indennita" [label]="'importoIndennita'" [value]="entity.importoIndennita"></app-show-text>

      <app-show-boolean *ngIf="entity.ruolo && entity.ruolo.soal" [label]="'soal'" [value]="entity.soal"></app-show-boolean>
               
      <app-show-text [label]="'provvedimento'" [value]="entity.provvedimento"></app-show-text>

      <app-show-text [label]="'note'" [value]="entity.note"></app-show-text>

      <app-show-text [label]="'inizioValidita'" [value]="entity.inizioValidita | date: 'dd/MM/yyyy'"></app-show-text>

      <app-show-text [label]="'fineValidita'" [value]="entity.fineValidita | date: 'dd/MM/yyyy'"></app-show-text>

      <app-show-text [label]="'delega'" [value]="entity.delega"></app-show-text>

      <app-show-text [label]="'attivo'" [value]="entity.attivo"></app-show-text>

      <app-buttons-layout>
        <app-button-back [route]="'../..'"></app-button-back>
      </app-buttons-layout>

    </div>
  `,
    standalone: false
})
export class RuoloUtenteShowComponent extends CommonShowComponent<RuoloUtente> implements OnInit {

  entity: RuoloUtente;

  public ruoloUtenteDelegante: RuoloUtente;

  public constructor(protected service: RuoloUtenteService,
                     protected route: ActivatedRoute) {
    super(service, route);
  }

  public setEntity(entity: RuoloUtente) {
    this.entity = entity;
  }

}
