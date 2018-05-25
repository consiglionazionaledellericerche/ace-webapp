import {Component, OnInit} from '@angular/core';
import 'rxjs/add/operator/debounceTime';
import 'rxjs/add/operator/distinctUntilChanged';
import {TipoGerarchia} from '../../+configurazione/tipogerarchia/tipogerarchia.model';
import {ActivatedRoute} from '@angular/router';
import {GerarchiaTreeService} from './gerarchia-tree.service';
import {TipoGerarchiaService} from '../../+configurazione/tipogerarchia/tipogerarchia.service';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {Legend} from '../../common/model/legend.model';
import {TreeView} from './tree-view/model/tree-view-default.model';
import {Breadcrumbs} from '../../common/model/breadcrumbs.model';
import {MODULE_ANAGRAFICA} from '../../app-routing.module';
import {Helpers} from '../../common/helpers/helpers';
import {WizardMode} from './gerarchia-tree-wizard/wizard-mode.enum';
import {NavigationService} from '../../core/navigation.service';

@Component({
  selector: 'app-gerarchia-tree',
  template: `
    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Title -->
    <app-layout-title [title]="'gerarchia-tree'"></app-layout-title>

    <!-- Form -->
    <div *ngIf="form">

      <app-list-header-layout>
        <form [formGroup]="form" class="form-inline" (ngSubmit)="update()">

          <app-control-select-model
            [inline]="true"
            label="tipogerarchia"
            [noLabel]="true"
            [prepend]="'sitemap'"
            [ttip]="'tipogerarchia'"
            [items]="tipiGerarchia"
            [showValidation]="false"
            formControlName="tipoGerarchia"
          >
          </app-control-select-model>

          <app-control-datepicker
            [inline]="true"
            [noLabel]="true"
            [ttip]="'validita'"
            [showValidation]="false"
            formControlName="data"
          >
          </app-control-datepicker>

          <app-button-new class="ml-auto" [title]="'Nuova radice'" [route]="'tree-wizard'"
                          [queryParams]="getNewRootQueryParams()"></app-button-new>

        </form>
      </app-list-header-layout>

    </div>

    <!--<app-list-header-layout [legend]="getLegend()"></app-list-header-layout>-->
    <app-list-header-layout></app-list-header-layout>

    <app-ng-tree-view *ngIf="tree" [tree]="tree" [focusId]="fragment" (filterChanged)="filter = $event"></app-ng-tree-view>`
})
export class GerarchiaTreeComponent implements OnInit {

  breadcrumbs: Breadcrumbs;

  tree: TreeView;
  tipiGerarchia: TipoGerarchia[] = [];
  fragment;
  filter;

  form: FormGroup;

  /**
   * Constructor.
   */
  public constructor(private gerarchiaTreeService: GerarchiaTreeService,
                     private tipoGerarchiaService: TipoGerarchiaService,
                     private route: ActivatedRoute,
                     private navigationService: NavigationService) {}

  /**
   * OnInit.
   */
  public ngOnInit() {

    this.tipoGerarchiaService.getAll().subscribe( (tipigerarchia) => {

      this.tipiGerarchia = tipigerarchia;

      this.form = new FormGroup({
        data: new FormControl(new Date(), [Validators.required]),
        tipoGerarchia: new FormControl(this.tipiGerarchia[0], [Validators.required])
      });

      this.form.valueChanges.subscribe(val => {
        this.navigationService.setStatus(GerarchiaTreeService.ROUTE, this.form.value);
        this.update();
      });

      const previousStatus = this.navigationService.getStatus(GerarchiaTreeService.ROUTE);
      if (previousStatus) {
        this.form.patchValue(previousStatus);
      } else {
        this.update();
      }

      this.route.fragment.subscribe(
        fragment => this.fragment = +fragment
      );
    });

    this.breadcrumbs = new Breadcrumbs().withModule(MODULE_ANAGRAFICA)
      .withRoute('gerarchia-tree') // TODO: spostare nel GerarchiaTreeService.ROUTE
      .addFromRoute('', 'gerarchia-tree', true);
  }

  private update() {
    if (this.form.value.tipoGerarchia == null) {
      return;
    }
    const id = this.form.value.tipoGerarchia.id;
    const data = this.form.value.data;
    if (id && data) {
      this.gerarchiaTreeService
        .getTree(id, null, data, true, this.fragment, this.filter).subscribe(tree => {
        this.tree = tree;
      });
    }
  }

  public getLegend() {
    if (this.tree) {
      const legends = Legend.tipoEoForTree(this.tree);
      return legends;
    }
  }

  public getBreadcrumbs(): Breadcrumbs {
    return this.breadcrumbs;
  }

  public getNewRootQueryParams() {
    if (!this.form || !this.form.value.tipoGerarchia) {
      return {};
    }
    return {
      'wizardMode': WizardMode.GENERALE,
      'tipoGerarchiaId': this.form.value.tipoGerarchia.id,
      'dataRif': Helpers.formatDate(this.form.value.data)
    };
  }
}
