import {Component, OnInit} from '@angular/core';


import {TipoGerarchia} from '../../+configurazione/tipogerarchia/tipogerarchia.model';
import {ActivatedRoute} from '@angular/router';
import {GerarchiaTreeService} from './gerarchia-tree.service';
import {TipoGerarchiaService} from '../../+configurazione/tipogerarchia/tipogerarchia.service';
import {GerarchiaService} from '../../+anagrafica/gerarchia/gerarchia.service';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {Legend} from '../../common/model/legend.model';
import {TreeView} from './tree-view/model/tree-view-default.model';
import {Breadcrumbs} from '../../common/model/breadcrumbs.model';
import {MODULE_ANAGRAFICA} from '../../app-modules';
import {Helpers} from '../../common/helpers/helpers';
import {WizardMode} from './gerarchia-tree-wizard/wizard-mode.enum';
import {NavigationService} from '../../core/navigation.service';
import {Base} from '../../common/model/base.model';
import {EntitaOrganizzativaService} from '../entitaorganizzativa/entitaorganizzativa.service';
import {RuoloPersonaService} from '../ruolopersona/ruolopersona.service';
import {PersonaService} from '../persona/persona.service';
import { saveAs } from 'file-saver';

@Component({
    selector: 'app-gerarchia-tree',
    template: `
    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Title -->
    <app-layout-title [title]="'gerarchia-tree'"></app-layout-title>


    <!-- Form -->
    <app-layout-wait [loaded]="form && tree"></app-layout-wait>
    <div *ngIf="form && tree">

      <app-list-header-layout>
        <form [formGroup]="form" class="gt-toolbar" (ngSubmit)="update()">

          <div class="gt-field gt-tipo">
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
          </div>
          <div class="gt-field gt-data">
            <app-control-datepicker
              [inline]="true"
              [noLabel]="true"
              [ttip]="'validita'"
              [showValidation]="false"
              formControlName="data"
            >
            </app-control-datepicker>
          </div>

          <div class="gt-buttons">
            <app-layout-legend [legend]="getLegend()"></app-layout-legend>
            <ng-template #popTemplate>Ultimo Id NSIP utilizzato: <strong>{{ lastIdNSIP }}</strong></ng-template>
            <button type="button" class="btn btn-outline-secondary btn-sm" [popover]="popTemplate" [outsideClick]="true"
                    placement="bottom" container="body" aria-label="Ultimo Id NSIP utilizzato">
              <i class="fa fa-sort-numeric-desc" aria-hidden="true"></i><span class="d-none d-lg-inline ms-1">Ultimo Id NSIP</span>
            </button>

            <div class="btn-group ms-auto" dropdown placement="bottom right" *ngIf="hasGrantEditEntitaOrganizzativa()">
              <button id="button-basic" dropdownToggle type="button" class="btn btn-outline-primary btn-sm dropdown-toggle"
                      aria-controls="dropdown-basic">
                <i class="fa fa-plus" aria-hidden="true"></i> Nuova radice
              </button>

              <ul id="dropdown-basic" *dropdownMenu class="dropdown-menu dropdown-menu-end"
                  role="menu" aria-labelledby="button-basic">
                <li role="menuitem">
                  <a [routerLink]="['tree-wizard']"
                     [queryParams]="nuovaEntitaParams()"
                     class="dropdown-item">
                    <i class="fa fa-plus"></i> Crea nuova entita organizzativa
                  </a>
                </li>
                <li class="divider dropdown-divider"></li>
                <li role="menuitem">
                  <a [routerLink]="['entitaorganizzativa']"
                     [queryParams]="entitaEsistenteParams()"
                     class="dropdown-item">
                    <i class="fa fa-link"></i> Associa entita organizzativa esistente
                  </a>
                </li>
              </ul>
            </div>
            <app-button-csv [loading]="loadingCsv" (click)="getCsv()"></app-button-csv>
          </div>
        </form>
      </app-list-header-layout>

    </div>

    <app-list-header-layout></app-list-header-layout>

    <div *ngIf="tree">
      <app-ng-tree-view [tree]="tree" [focusId]="fragment" [filter]="filter" [vociMenuAttive]="vociMenuAttive"
                      (filterChanged)="onFilterChange($event)" (focusExpired)="fragment = null"></app-ng-tree-view>
    </div>
    <br>
    <br>
  `,
    styles: [`
      .gt-toolbar { display: flex; flex-wrap: wrap; align-items: flex-end; gap: .5rem 1rem; width: 100%; }
      .gt-field { flex: 1 1 14rem; min-width: 0; }
      .gt-data { flex: 0 1 12rem; }
      .gt-buttons { display: flex; align-items: center; gap: .5rem; flex: 1 1 auto; justify-content: flex-end; }
      @media (max-width: 767.98px) {
        .gt-field, .gt-data { flex: 1 1 100%; }
        .gt-buttons { flex-basis: 100%; }
      }
    `],
    standalone: false
})
export class GerarchiaTreeComponent implements OnInit {

  breadcrumbs: Breadcrumbs;

  tree: TreeView;
  tipiGerarchia: TipoGerarchia[] = [];
  tipoGerarchia: TipoGerarchia;
  lastIdNSIP: String;
  vociMenuAttive: {} = {};
  fragment;
  filter;
  loadingCsv: boolean = false;

  form: FormGroup;

  /**
   * Constructor.
   */
  public constructor(private gerarchiaTreeService: GerarchiaTreeService,
                     private tipoGerarchiaService: TipoGerarchiaService,
                     private gerarchiaService: GerarchiaService,
                     private ruoloPersonaService: RuoloPersonaService,
                     private personaService: PersonaService,
                     private entitaOrganizzativaService: EntitaOrganizzativaService,
                     private route: ActivatedRoute,
                     private navigationService: NavigationService) {}


  public static handleBackRoute(back: number) {
    if (+back === 1) {
      // in caso di back1 voglio andare in /anagrafica/gerarchia-tree
      return '/anagrafica/gerarchia-tree';
    }
    return null;
  }

  public static handleBackFragment(back: number, entity: Base) {
    if (+back === 1 && entity) {
      // in caso di back1 voglio ritornare anche il fragment
      return '' + entity.getId();
    }
    return null;
  }

  /**
   * OnInit.
   */
  public ngOnInit() {

    this.route.queryParams.subscribe( (queryParams) => {

      this.fragment = +queryParams.ref;

      this.tipoGerarchiaService.forSelect().subscribe( (tipigerarchia) => {

        this.tipiGerarchia = tipigerarchia;
        this.tipoGerarchia = tipigerarchia[0];

        this.form = new FormGroup({
          data: new FormControl(new Date(), [Validators.required]),
          tipoGerarchia: new FormControl(this.tipoGerarchia, [Validators.required])
        });

        this.form.valueChanges.subscribe(val => {
          this.updateStatus();
          this.update();
        });

        const previousStatus = this.navigationService.getStatus(GerarchiaTreeService.ROUTE);
        if (previousStatus) {
          this.filter = previousStatus.filter;
          this.form.patchValue(previousStatus);
        } else {
          this.update();
        }
      });

      this.breadcrumbs = new Breadcrumbs().withModule(MODULE_ANAGRAFICA)
        .withRoute('gerarchia-tree') // TODO: spostare nel GerarchiaTreeService.ROUTE
        .addFromRoute('', 'gerarchia-tree', true);

      this.entitaOrganizzativaService.pCheck().subscribe(val=>{
        this.vociMenuAttive['entitaorganizzativa'] = val;
      });
      this.entitaOrganizzativaService.pCheckCreate().subscribe(val=>{
        this.vociMenuAttive['entitaorganizzativa/create'] = val;
      });
      this.gerarchiaService.pCheck().subscribe(val=>{
        this.vociMenuAttive['gerarchia'] = val;
      });
      this.ruoloPersonaService.pCheck().subscribe(val=>{
        this.vociMenuAttive['ruolopersona'] = val;
      });
      this.personaService.pCheck().subscribe(val=>{
        this.vociMenuAttive['persona'] = val;
      });
  });
  }

  public getCsv() {
    this.loadingCsv = true;
    this.gerarchiaTreeService.loadCsv(this.form.value.data, this.tipoGerarchia, this.filter ? this.filter.target.value : '').subscribe(
      (result: any) => {
        this.loadingCsv = false;
        saveAs(result, 'gerarchia.csv');
      }
    );
  }

  private update() {
    if (this.form.value.tipoGerarchia == null) {
      this.tipoGerarchia = null;
      return;
    }
    this.tipoGerarchia = this.form.value.tipoGerarchia;
    const id = this.form.value.tipoGerarchia.id;
    const data = this.form.value.data;
    if (id) {
      this.gerarchiaTreeService
        .getTree(id, null, data, true, this.fragment, this.filter).subscribe(tree => {
        this.tree = tree;
      });
    }
    this.entitaOrganizzativaService.lastIdnsip(id).subscribe(result => {
      this.lastIdNSIP = result.idnsip;
    });
  }

  public getLegend() {
    if (this.tree) {
      const legends = Legend.legendForTree(this.tree);
      return legends;
    }
  }

  public getBreadcrumbs(): Breadcrumbs {
    return this.breadcrumbs;
  }

  public nuovaEntitaParams() {
    if (!this.form || !this.form.value.tipoGerarchia) {
      return {};
    }
    return {
      'wizardMode': WizardMode.GENERALE,
      'tipoGerarchiaId': this.form.value.tipoGerarchia.id,
      'dataRif': Helpers.formatDate(this.form.value.data)
    };
  }

  public entitaEsistenteParams() {
    return {
      'tipoGerarchiaId': this.form.value.tipoGerarchia.id,
      'dataRif': Helpers.formatDate(this.form.value.data)
    };
  }

  public onFilterChange(event) {
    this.filter = event;
    this.updateStatus();
  }

  public updateStatus() {
    const status = this.form.value;
    status.filter = this.filter;
    this.navigationService.setStatus(GerarchiaTreeService.ROUTE, this.form.value);
  }

  public showVoceMenuEntitaOrganizzativa() {
    return this.hasGrantViewEntitaOrganizzativa() || this.hasGrantEditEntitaOrganizzativa();
  }

  public hasGrantViewEntitaOrganizzativa() {
    if (this.vociMenuAttive !== null)
      return this.vociMenuAttive['entitaorganizzativa'] == true;
    return false;
  }

  public hasGrantEditEntitaOrganizzativa() {
    if (this.vociMenuAttive !== null)
      return this.vociMenuAttive['entitaorganizzativa/create'] == true;
    return false;
  }
}
