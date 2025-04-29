import {Component, OnInit, ViewChild} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {RuoloPersona} from './ruolopersona.model';
import {RuoloPersonaService} from './ruolopersona.service';
import {CommonShowComponent} from '../../common/controller/common-show.component';
import {Select2Template} from '../../common/template/select2-template';
import {EntitaOrganizzativa} from '../entitaorganizzativa/entitaorganizzativa.model';
import {ServiceReg} from '../../auth/auth.module';

@Component({
    selector: 'app-ruolopersona-show',
    template: `

    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs *ngIf="!isModal" [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <app-layout-wait [loaded]="isLoaded()"></app-layout-wait>
    <div *ngIf="isLoaded()">

      <app-layout-title [title]="'ruolopersona'" [isModal]="isModal"></app-layout-title>

      <app-body-layout [isModal]="isModal">
        <app-show-text [label]="'persona'" [value]="entity.persona.getLabel()"></app-show-text>

        <app-show-item [label]="'ruolo'" [template]="ruoloTemplate" [item]="entity.ruolo"></app-show-item>

        <app-show-text *ngIf="entity.entitaOrganizzativa"
                     [label]="'entitaorganizzativa'" [value]="entity.entitaOrganizzativa.getLabel()"></app-show-text>

        <app-show-text *ngIf="entity.ruolo && entity.ruolo.contesto.indennita" [label]="'importoIndennita'" [value]="entity.importoIndennita"></app-show-text>

        <app-show-boolean *ngIf="entity.ruolo && entity.ruolo.soal" [label]="'soal'" [value]="entity.soal"></app-show-boolean>

        <app-show-text [label]="'provvedimento'" [value]="entity.provvedimento"></app-show-text>

        <app-show-text [label]="'note'" [value]="entity.note"></app-show-text>

        <app-show-text [label]="'inizioValidita'" [value]="entity.inizioValidita | date: 'dd/MM/yyyy'"></app-show-text>

        <app-show-text [label]="'fineValidita'" [value]="entity.fineValidita | date: 'dd/MM/yyyy'"></app-show-text>

        <app-show-text [label]="'admin'" [value]="entity.admin"></app-show-text>

        <app-attachment-list [entity]="entity" [serviceAttachment]="service" [uploadEnabled]="!isGestioneRuoliProvvisori" [deleteEnabled]="!isGestioneRuoliProvvisori"></app-attachment-list>

      </app-body-layout>

      <app-footer-layout [isModal]="isModal">
        <app-buttons-layout [isModal]="isModal">
          <app-button-back [route]="'../..'" [queryparams]="crudBackFragment()" [isModal]="isModal"></app-button-back>
        </app-buttons-layout>
      </app-footer-layout>
    </div>
  `,
    standalone: false
})
export class RuoloPersonaShowComponent extends CommonShowComponent<RuoloPersona> implements OnInit {

  entity: RuoloPersona;

  public entorgGerarchiaSearch: EntitaOrganizzativa;
  public entorgGerarchiaSearchId: number;
  public back;

  private isGestioneRuoliProvvisori: boolean;

  public ruoloTemplate = Select2Template.ruolo;

  public constructor(protected service: RuoloPersonaService,
                     protected route: ActivatedRoute) {
    super(service, route);
  }

  public setEntity(entity: RuoloPersona) {
    this.entity = entity;
  }

  public onEntityFetch() {
    this.route.queryParams.subscribe((queryParams) => {
      this.entorgGerarchiaSearchId = queryParams['entorgGerarchiaSearchId'];
      this.back = queryParams['back'];
    });

    if (!this.isModal) {
      this.route.parent.data.subscribe(value=>this.isGestioneRuoliProvvisori=(value["service"]===ServiceReg.RUOLO_PERSONA_PROVV));
    } 
  }

  public crudBackFragment(): {} {
    if (this.entorgGerarchiaSearchId)
      return { 'entorgGerarchiaSearchId': this.entorgGerarchiaSearchId, 
               'back': 1};
    return {};
  }
}
