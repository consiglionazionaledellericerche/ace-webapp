import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Ruolo} from './ruolo.model';
import {RuoloService} from './ruolo.service';
import {CommonShowComponent} from '../../common/controller/common-show.component';
import {Select2Template} from '../../common/template/select2-template';

@Component({
    selector: 'app-ruolo-show',
    template: `
    <div *ngIf="entity">

      <!-- Breadcrumbs -->
      <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

      <app-layout-title [title]="'ruolo.show'" [subTitle]="entity.getLabel()"></app-layout-title>

      <app-show-text [label]="'descr'" [value]="entity.descr"></app-show-text>

      <app-show-text [label]="'sigla'" [value]="entity.sigla"></app-show-text>

      <app-show-text *ngIf="padre" [label]="'padre'" [value]="padre.getLabel()"></app-show-text>

      <app-show-text [label]="'contesto'" [value]="entity.contesto.getLabel()"></app-show-text>

      <app-show-enum [label]="'tipoRuolo'" [enumerate]="entity.tipoRuolo"></app-show-enum>

      <div *ngIf="entity.tipoRuolo && !(entity.tipoRuolo.isManagerContesto() || entity.tipoRuolo.isGestoreContesto() || entity.tipoRuolo.isRuoloApplicativo())">
        <app-show-multi [label]="'contestiVisualizzatore'" [template]="contestoTemplate" [values]="entity.contestiVisualizzatore"></app-show-multi>
      </div>

      <div *ngIf="entity.tipoRuolo && !(entity.tipoRuolo.isManagerContesto())">
        <app-show-multi [label]="'tipiEntitaOrganizzativa'" [values]="entity.tipiEntitaOrganizzativa"></app-show-multi>

        <app-show-boolean [label]="'assegnabileGlobalmente'" [value]="entity.assegnabileGlobalmente"></app-show-boolean>
      </div>

      <app-show-boolean  [label]="'gestioneSoal'" [value]="entity.soal"></app-show-boolean>

      <div *ngIf="entity.tipoRuolo && !entity.tipoRuolo.isTipoGruppo() && !entity.tipoRuolo.isManagerContesto()">
        <app-show-multi [label]="'ruoliGruppoAssegnati'" [template]="ruoloTemplate" [values]="entity.ruoliGruppoAssegnati"></app-show-multi>
      </div>

      <div *ngIf="entity.tipoRuolo && entity.tipoRuolo.isTipoGruppo()">
        <app-show-multi [label]="'ruoliAssociati'" [template]="ruoloTemplate" [values]="entity.ruoliAssociati"></app-show-multi>
        <app-show-multi [label]="'ruoliAssegnati'" [template]="ruoloTemplate" [values]="entity.ruoliAssegnati"></app-show-multi>
      </div>

      <app-buttons-layout>
        <app-button-back [route]="'../..'"></app-button-back>
      </app-buttons-layout>

    </div>
  `,
    standalone: false
})
export class RuoloShowComponent extends CommonShowComponent<Ruolo> implements OnInit {

  entity: Ruolo;

  public ruoloTemplate = Select2Template.ruolo;
  
  public contestoTemplate = Select2Template.contesto;

  padre: Ruolo;

  public constructor(protected service: RuoloService,
                     protected route: ActivatedRoute) {
    super(service, route);
  }

  public setEntity(entity: Ruolo) {
    this.entity = entity;
  }

  public onEntityFetch() {
    if (this.entity.padre) {
      this.service.getById(this.entity.padre).subscribe((ruolo) => {
        this.padre = ruolo;
      });
    }
    this.service.getRuoliAssegnati(this.entity.sigla).subscribe((ruoliAssegnati) => {
      this.entity.ruoliAssegnati = ruoliAssegnati;
    });
  }

}
