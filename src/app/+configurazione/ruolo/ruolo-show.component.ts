import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Ruolo} from './ruolo.model';
import {RuoloService} from './ruolo.service';
import {CommonShowComponent} from '../../common/controller/common-show.component';
import {Select2Template} from '../../common/template/select2-template';

@Component({
  selector: 'app-ruolo-show',
  template:
        `
    <div *ngIf="entity">

      <!-- Breadcrumbs -->
      <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

      <app-layout-title [title]="'ruolo.show'" [subTitle]="entity.getLabel()"></app-layout-title>

      <app-show-text [label]="'descr'" [value]="entity.descr"></app-show-text>

      <app-show-text [label]="'sigla'" [value]="entity.sigla"></app-show-text>

      <app-show-text *ngIf="padre" [label]="'padre'" [value]="padre.getLabel()"></app-show-text>

      <app-show-multi [label]="'contesti'" [template]="contestoTemplate" [values]="entity.contesti"></app-show-multi>

      <app-show-multi [label]="'contestiGestore'" [template]="contestoTemplate" [values]="entity.contestiGestore"></app-show-multi>

      <app-show-multi [label]="'contestiManager'" [template]="contestoTemplate" [values]="entity.contestiManager"></app-show-multi>

      <app-show-multi [label]="'tipiEntitaOrganizzativa'" [values]="entity.tipiEntitaOrganizzativa"></app-show-multi>

      <app-show-boolean [label]="'assegnabileGlobalmente'" [value]="entity.assegnabileGlobalmente"></app-show-boolean>

      <app-show-boolean [label]="'monoContesto'" [value]="entity.monoContesto"></app-show-boolean>

      <app-buttons-layout>
        <app-button-back [route]="'../..'"></app-button-back>
      </app-buttons-layout>

    </div>
  `
})
export class RuoloShowComponent extends CommonShowComponent<Ruolo> implements OnInit {

  entity: Ruolo;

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

  }

}
