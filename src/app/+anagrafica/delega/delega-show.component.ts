import {Component, OnInit} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {CommonShowComponent} from '../../common/controller/common-show.component';
import { Delega } from './delega.model';
import { DelegaService } from './delega.service';
import { RuoloUtenteService } from '../../+configurazione/ruoloutente/ruoloutente.service';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
    selector: 'app-delega-show',
    template: `
    <div *ngIf="entity">

      <!-- Breadcrumbs -->
      <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

      <app-layout-title [title]="'ruoloutente'"></app-layout-title>

      <app-show-text [label]="'utente'" [value]="entity.utente.getLabel()"></app-show-text>

      <app-show-text [label]="'ruolo'" [value]="entity.ruolo.getLabel()"></app-show-text>

      <app-show-text *ngIf="entity.entitaOrganizzativa"
                     [label]="'entitaorganizzativa'" [value]="entity.entitaOrganizzativa.getLabel()"></app-show-text>

      <app-show-text [label]="'provvedimento'" [value]="entity.provvedimento"></app-show-text>

      <app-show-text [label]="'note'" [value]="entity.note"></app-show-text>

      <app-show-text [label]="'inizioValidita'" [value]="entity.inizioValidita | date: 'dd/MM/yyyy'"></app-show-text>

      <app-show-text [label]="'fineValidita'" [value]="entity.fineValidita | date: 'dd/MM/yyyy'"></app-show-text>

      <app-show-text [label]="'delega'" [value]="entity.delega"></app-show-text>

      <app-show-text [label]="'attivo'" [value]="entity.attivo"></app-show-text>

      <app-buttons-layout>
        <app-button-back [route]="'../..'"></app-button-back>
        <app-button-delete [showLabel]="true" [entity]="entity" (confirm)="onDelete()"></app-button-delete>
      </app-buttons-layout>

    </div>
  `,
    standalone: false
})
export class DelegaShowComponent extends CommonShowComponent<Delega> implements OnInit {

  entity: Delega;

  public constructor(protected service: DelegaService,
                     protected route: ActivatedRoute,
                     protected router: Router,
                     protected ruoloUtenteService: RuoloUtenteService) {
    super(service, route);
  }

  public fetchEntity(id): Observable<Delega> {
    return this.ruoloUtenteService.getById(id).pipe(map(ruoloUtente => ruoloUtente as Delega));
  }

  public setEntity(entity: Delega) {
    this.entity = entity;
  }

  public onDelete() {
    this.ruoloUtenteService.delete(this.entity.getId()).subscribe( res => {
      this.router.navigate(['../..'], {relativeTo: this.route}).then();
    });
  }

}
