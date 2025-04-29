import {Component, Input, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {EntitaOrganizzativa} from './entitaorganizzativa.model';
import {EntitaOrganizzativaService} from './entitaorganizzativa.service';
import {CommonShowComponent} from '../../common/controller/common-show.component';
import {GerarchiaTreeService} from '../gerarchia-tree/gerarchia-tree.service';
import {TreeView} from '../gerarchia-tree/tree-view/model/tree-view-default.model';
import {FormControl, FormGroup} from '@angular/forms';
import {Attachment} from '../../common/model/attachment.model';

@Component({
    selector: 'app-entitaorganizzativa-show-trees',
    template: `
          <p *ngIf="trees.length === 0">
            L'entità organizzativa non è attualmente associata ad alcuna gerarchia.
          </p>
          <p *ngIf="trees.length > 0">
            L'entità organizzativa è attualmente presente nelle seguenti gerarchie.
          </p>
          <div *ngFor="let tree of trees">
            <strong><em>{{ tree.getFirst().gerarchiaLabel }}</em></strong>
            <app-ng-tree-view [tree]="tree"
                                [showHeader]="false" [showAction]="false"></app-ng-tree-view>
            <br>
          </div>
  `,
    standalone: false
})
export class EntitaOrganizzativaShowTreesComponent {

  @Input() public trees: TreeView[];


}
