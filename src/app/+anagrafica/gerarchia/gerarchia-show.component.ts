import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Gerarchia} from './gerarchia.model';
import {GerarchiaService} from './gerarchia.service';
import {CommonShowComponent} from '../../common/controller/common-show.component';
import {TreeView} from '../gerarchia-tree/tree-view/model/tree-view-default.model';
import {GerarchiaTreeService} from '../gerarchia-tree/gerarchia-tree.service';

@Component({
    selector: 'app-gerarchia-show',
    template: `
    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <app-layout-wait [loaded]="isLoaded()"></app-layout-wait>
    <div *ngIf="isLoaded()">

      <app-layout-title [title]="'gerarchia.show'" [subTitle]="entity.getLabel()"></app-layout-title>

      <app-show-text [label]="'tipogerarchia'" [value]="entity.tipo.getLabel()"></app-show-text>

      <app-show-text *ngIf="entity.padre" [label]="'padre'" [value]="entity.padre.getLabel()"></app-show-text>
      <app-show-text *ngIf="!entity.padre" [label]="'padre'" [value]="'radice.gerarchia'"></app-show-text>

      <app-show-text [label]="'figlio'" [value]="entity.figlio.getLabel()"></app-show-text>

      <app-show-text [label]="'figlioGuida'" [value]="entity.figlioGuida"></app-show-text>

      <app-show-text [label]="'inizioValidita'" [value]="entity.inizioValidita | date: 'dd/MM/yyyy'"></app-show-text>

      <app-show-text [label]="'fineValidita'" [value]="entity.fineValidita | date: 'dd/MM/yyyy'"></app-show-text>

      <app-buttons-layout>
        <app-button-back [route]="'../..'"></app-button-back>
      </app-buttons-layout>

      <div class="card mt-2">
        <div class="card-body">
          <h5 class="card-title"><i class="fa fa-info-circle" aria-hidden="true"></i> Info</h5>
          <p>
            Attualmente questo ramo compone la seguente gerarchia.
          </p>
          <app-ng-tree-view *ngIf="tree" [tree]="tree"
                            [showHeader]="false" [showAction]="false"></app-ng-tree-view>
        </div>
      </div>

    </div>
  `,
    standalone: false
})
export class GerarchiaShowComponent extends CommonShowComponent<Gerarchia> implements OnInit {

  public tree: TreeView;

  public constructor(protected service: GerarchiaService,
                     protected gerarchiaTreeService: GerarchiaTreeService,
                     protected route: ActivatedRoute) {
    super(service, route);
  }

  public setEntity(entity: Gerarchia) {
    this.entity = entity;
  }

  public onEntityFetch() {
    if (this.entity) {
      this.gerarchiaTreeService.treeByEntitaOrganizzativa(this.entity.figlio, new Date(),  this.entity.tipo).subscribe(tree => {
        this.tree = tree;
        this.tree.onExpandTree();
      });
    }
  }

  public isLoaded() {
    return this.tree && super.isLoaded();
  }

}
