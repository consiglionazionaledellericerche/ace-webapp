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
  templateUrl: './gerarchia-tree.component.html'
})
export class GerarchiaTreeComponent implements OnInit {

  breadcrumbs: Breadcrumbs;

  tree: TreeView;
  tipiGerarchia: TipoGerarchia[] = [];
  fragment;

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
      debugger;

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
        .getTree(id, data, true, this.fragment).subscribe(tree => {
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
