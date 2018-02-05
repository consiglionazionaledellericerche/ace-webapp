import {Component, OnInit} from '@angular/core';
import 'rxjs/add/operator/debounceTime';
import 'rxjs/add/operator/distinctUntilChanged';
import {TipoGerarchia} from '../../configurazione/tipogerarchia/tipogerarchia.model';
import {ActivatedRoute} from '@angular/router';
import {TreeView} from 'ng-treeview';
import {AdminService} from '../anagrafica.service';
import {TipoGerarchiaService} from '../../configurazione/tipogerarchia/tipogerarchia.service';
import {FormControl, FormGroup, NgForm, Validators} from '@angular/forms';

@Component({
  selector: 'app-gerarchia-tree',
  templateUrl: './gerarchia-tree.component.html'
})
export class GerarchiaTreeComponent implements OnInit {

  tree: TreeView;
  tipiGerarchia: TipoGerarchia[] = [];
  fragment;

  form: FormGroup;

  /**
   * Constructor.
   */
  public constructor(private aceService: AdminService,
                     private tipoGerarchiaService: TipoGerarchiaService,
                     private route: ActivatedRoute) {}

  /**
   * OnInit.
   */
  public ngOnInit() {
    this.tipoGerarchiaService.getAll().subscribe( (tipigerarchia) => {
      this.tipiGerarchia = tipigerarchia;
      this.form = new FormGroup({
        data: new FormControl(new Date(), [Validators.required]),
        tipoGerarchia: new FormControl(tipigerarchia[0], [Validators.required])
      });
      this.update();
      this.form.valueChanges.subscribe(val => {
        this.update();
      });
    });

    this.route.fragment.subscribe(
       fragment => this.fragment = fragment
    );

  }

  private update() {
    // console.log('Chiamo update');
    const id = this.form.value.tipoGerarchia.getId();
    const data = this.form.value.data;
    if (id && data) {
      this.aceService
        .getTree(id, data, true, null).subscribe(tree => {
          console.log(tree);
          this.tree = tree;
      });
    }
  }

}
