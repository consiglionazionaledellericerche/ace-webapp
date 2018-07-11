import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {CommonShowComponent} from '../../common/controller/common-show.component';
import {TipoEntitaOrganizzativa} from './tipoentitaorganizzativa.model';
import {TipoEntitaOrganizzativaService} from './tipoentitaorganizzativa.service';
import {Ruolo} from '../ruolo/ruolo.model';
import {RuoloService} from '../ruolo/ruolo.service';
import {TipoGerarchiaStruttura} from '../tipogerarchiastruttura/tipogerarchiastruttura.model';
import {TipoGerarchiaStrutturaService} from '../tipogerarchiastruttura/tipogerarchiastruttura.service';
import {TipoEntitaOrganizzativaAttributoValore} from './tipoentitaorganizzativaattributovalore/tipoentitaorganizzativaattributovalore.model';
import {TipoEntitaOrganizzativaAttributoValoreService} from './tipoentitaorganizzativaattributovalore/tipoentitaorganizzativaattributovalore.service';

@Component({
  selector: 'app-tipoentitaorganizzativa-show',
  template:
    `
    <div *ngIf="entity">

      <!-- Breadcrumbs -->
      <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

      <app-layout-title [title]="'tipoentitaorganizzativa.show'" [subTitle]="entity.getLabel()"></app-layout-title>

      <app-show-text [label]="'descr'" [value]="entity.descr"></app-show-text>

      <app-show-text [label]="'sigla'" [value]="entity.sigla"></app-show-text>

      <app-show-multi [label]="'ruoli'" [values]="ruoli"></app-show-multi>

      <!--
      FIXME popolare correttamente questo campo (adesso vengono prese tutte le triple esistenti)
      <app-show-multi [label]="'tipiGerarchiaStruttura'" [values]="tipiGerarchiaStruttura"></app-show-multi>-->

      <app-show-text [label]="'inizioValidita'" [value]="entity.inizioValidita | date: 'dd/MM/yyyy'"></app-show-text>

      <app-show-text [label]="'fineValidita'" [value]="entity.fineValidita | date: 'dd/MM/yyyy'"></app-show-text>

      <div *ngFor="let valoreAttributo of valoriAttributi">
        <app-show-text [label]="valoreAttributo.attributo.nome" [value]="valoreAttributo.valore"></app-show-text>
      </div>
      <app-buttons-layout>
        <app-button-back [route]="'../..'"></app-button-back>
      </app-buttons-layout>

    </div>
  `
})
export class TipoEntitaOrganizzativaShowComponent extends CommonShowComponent<TipoEntitaOrganizzativa> implements OnInit {

  entity: TipoEntitaOrganizzativa;

  ruoli: Ruolo[] = [];

  tipiGerarchiaStruttura: TipoGerarchiaStruttura[] = [];

  valoriAttributi: TipoEntitaOrganizzativaAttributoValore[];

  public constructor(protected service: TipoEntitaOrganizzativaService,
                     protected ruoloService: RuoloService,
                     protected tipoGerarchiaStrutturaService: TipoGerarchiaStrutturaService,
                     protected attributoValoreService: TipoEntitaOrganizzativaAttributoValoreService,
                     protected route: ActivatedRoute) {
    super(service, route);
  }

  public setEntity(entity: TipoEntitaOrganizzativa) {
    this.entity = entity;
  }

  public onEntityFetch() {
    this.ruoloService.byTipoEntitaOrganizzativa(this.entity.getId()).subscribe( (list) => {
      this.ruoli = list;
    });
    this.tipoGerarchiaStrutturaService.byTipoEntitaOrganizzativa(this.entity.getId()).subscribe( (list) => {
      this.tipiGerarchiaStruttura = list;
    });
    this.attributoValoreService.byTarget(this.entity.getId()).subscribe((list) => {
      this.valoriAttributi = list;
    });

  }

}
