import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Contesto} from './contesto.model';
import {ContestoService} from './contesto.service';
import {CommonShowComponent} from '../../common/controller/common-show.component';
import {Ruolo} from '../ruolo/ruolo.model';
import {RuoloService} from '../ruolo/ruolo.service';
import {take} from 'rxjs/operators';

import {Select2Template} from '../../common/template/select2-template';

@Component({
    selector: 'app-contesto-show',
    template: `
    <div *ngIf="entity">

      <!-- Breadcrumbs -->
      <app-layout-breadcrumbs *ngIf="!isModal"  [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

      <app-layout-title [title]="'contesto.show'" [isModal]="isModal" [subTitle]="entity.getLabel()"></app-layout-title>

      <app-body-layout [isModal]="isModal">
        <app-show-text [label]="'descr'" [value]="entity.descr"></app-show-text>

        <app-show-text [label]="'sigla'" [value]="entity.sigla"></app-show-text>

        <app-show-text [label]="'indennita'" [value]="entity.indennita"></app-show-text>

        <app-show-multi [label]="'ruoliGenerici'" [template]="ruoloTemplate" [values]="ruoliGenerici"></app-show-multi>

        <app-show-multi [label]="'ruoliGestore'" [template]="ruoloTemplate" [values]="ruoliGestore"></app-show-multi>

        <app-show-multi [label]="'ruoliManager'" [template]="ruoloTemplate" [values]="ruoliManager"></app-show-multi>

        <app-show-multi [label]="'ruoliVisualizzati'" [template]="ruoloWithDetailTemplate" [values]="ruoliVisualizzati"></app-show-multi>

      </app-body-layout>

      <app-footer-layout [isModal]="isModal">
        <app-buttons-layout [isModal]="isModal">
          <app-button-back [route]="'../..'" [isModal]="isModal"></app-button-back>
        </app-buttons-layout>
      </app-footer-layout>
    </div>
  `,
    standalone: false
})
export class ContestoShowComponent extends CommonShowComponent<Contesto> implements OnInit {

  entity: Contesto;

  public ruoloTemplate = Select2Template.ruolo;

  public ruoloWithDetailTemplate = Select2Template.ruoloWithDetail;
  
  ruoliGenerici: Ruolo[] = [];

  ruoliGestore: Ruolo[] = [];

  ruoliManager: Ruolo[] = [];

  ruoliVisualizzati: Ruolo[] = [];

  public constructor(protected service: ContestoService,
                     protected ruoloService: RuoloService,
                     protected route: ActivatedRoute) {
    super(service, route);
  }

  public setEntity(entity: Contesto) {
    this.entity = entity;
  }

  public onEntityFetch() {
    this.ruoloService.getAll().pipe(take(1)).subscribe(value => {
      this.ruoliGenerici = value.filter(r => this.entity.ruoliGenerici.includes(r.getId()));
      this.ruoliGestore = value.filter(r => this.entity.ruoliGestore.includes(r.getId()));
      this.ruoliManager = value.filter(r => this.entity.ruoliManager.includes(r.getId()));
      this.ruoliVisualizzati = value.filter(r => this.entity.ruoliVisualizzati.includes(r.getId()));
    });
  }

}
