import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {EntitaOrganizzativa} from './entitaorganizzativa.model';
import {EntitaOrganizzativaService} from './entitaorganizzativa.service';
import {CommonShowComponent} from '../../common/controller/common-show.component';
import {GerarchiaTreeService} from '../gerarchia-tree/gerarchia-tree.service';
import {TreeView} from '../gerarchia-tree/tree-view/model/tree-view-default.model';
import {FormControl, FormGroup} from '@angular/forms';

@Component({
  selector: 'app-entitaorganizzativa-show',
  template:
    `
    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <app-layout-wait [loaded]="isLoaded()"></app-layout-wait>
    <div *ngIf="isLoaded()">

      <app-layout-title [title]="'entitaorganizzativa.show'"></app-layout-title>

      <!--<form *ngIf="attachmentForm" [formGroup]="attachmentForm" class="mt-4" (ngSubmit)="onAttachmentSubmit()">-->
        <!--<app-control-attachment formControlName="file"></app-control-attachment>-->
        <!--<app-control-text formControlName="descr"></app-control-text>-->
        <!--<app-button-save></app-button-save>-->
      <!--</form>-->

      <app-show-text [label]="'denominazione'" [value]="entity.denominazione"></app-show-text>

      <app-show-text [label]="'denominazioneBreve'" [value]="entity.denominazioneBreve"></app-show-text>

      <app-show-text [label]="'sigla'" [value]="entity.sigla"></app-show-text>

      <app-show-text [label]="'idnsip'" [value]="entity.idnsip"></app-show-text>

      <app-show-text [label]="'cdsuo'" [value]="entity.cdsuo"></app-show-text>

      <app-show-text [label]="'carattere'" [value]="entity.carattere"></app-show-text>

      <app-show-text [label]="'tipoentitaorganizzativa'" [value]="entity.tipo.getLabel()"></app-show-text>

      <app-show-text [label]="'indirizzoPrincipale'" [value]="entity.getLabelIndirizzoPrincipale()"></app-show-text>

      <app-show-text [label]="'inizioValidita'" [value]="entity.inizioValidita | date: 'dd/MM/yyyy'"></app-show-text>

      <app-show-text [label]="'fineValidita'" [value]="entity.fineValidita | date: 'dd/MM/yyyy'"></app-show-text>
      <app-buttons-layout>
        <app-button-back [route]="'../..'"></app-button-back>
      </app-buttons-layout>

      <div class="card" *ngIf="tree">
        <div class="card-body">
          <h5 class="card-title"><i class="fa fa-info-circle" aria-hidden="true"></i> Info</h5>
          <p>
            L'entità organizzativa è attualmente presente nelle seguenti gerarchie.
          </p>
          <app-ng-tree-view *ngIf="tree" [tree]="tree"
                            [showHeader]="false" [showAction]="false"></app-ng-tree-view>
        </div>
      </div>

    </div>
  `
})
export class EntitaOrganizzativaShowComponent extends CommonShowComponent<EntitaOrganizzativa> implements OnInit {

  entity: EntitaOrganizzativa;

  attachmentForm: FormGroup;

  public tree: TreeView;

  public constructor(protected service: EntitaOrganizzativaService,
                     protected gerarchiaTreeService: GerarchiaTreeService,
                     protected route: ActivatedRoute) {
    super(service, route);
  }

  public setEntity(entity: EntitaOrganizzativa) {
    this.entity = entity;
  }

  public isLoaded() {
    return this.tree && super.isLoaded();
  }

  public onEntityFetch() {
    if (this.entity) {
      this.gerarchiaTreeService.treeByEntitaOrganizzativa(this.entity, new Date(), null).subscribe(tree => {
        this.tree = tree;
        this.tree.onExpandTree();
      });

      this.attachmentForm = new FormGroup({
          file: new FormControl(null),
          descr: new FormControl(null)
        }
      );
    }
  }

  public onAttachmentSubmit() {
    debugger;
    this.service.postFile(this.entity, this.attachmentForm.value.file, this.attachmentForm.value.descr).subscribe( (result) => {
      console.log(result);
    });
  }

}
