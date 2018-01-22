import {ChangeDetectionStrategy, Component, OnChanges, OnInit} from '@angular/core';
import 'rxjs/add/operator/debounceTime';
import 'rxjs/add/operator/distinctUntilChanged';
import {TipoGerarchia} from '../../tipo-gerarchia/tipo-gerarchia.model';
import {ActivatedRoute} from '@angular/router';
import {TreeView} from 'ng-treeview';
import {AdminService} from '../../admin.service';
import {TipoGerarchiaService} from '../../tipo-gerarchia/tipo-gerarchia.service';
import {FormControl, FormGroup, Validators} from '@angular/forms';

@Component({
  selector: 'app-gerarchia',

  templateUrl: './gerarchia.component.html',
  styleUrls: ['./gerarchia.component.scss'],
})
export class GerarchiaComponent implements OnInit {

    tree: TreeView;
    tipiGerarchia: TipoGerarchia[] = [];
    fragment;

    form: FormGroup = new FormGroup({
      data: new FormControl('', [Validators.required]),
      tipoGerarchia: new FormControl('', [Validators.required])
    });

    /**
     * Constructor.
     */
    public constructor(private aceService: AdminService,
                       private tipoGerarchiaservice: TipoGerarchiaService,
                       private route: ActivatedRoute) {}

    /**
     * OnInit.
     */
    public ngOnInit() {

      this.tipoGerarchiaservice.getAll().subscribe( (tipigerarchia) => {
        this.tipiGerarchia = tipigerarchia;
        this.form.patchValue({
          tipoGerarchia: tipigerarchia[0].id,
          data: new Date()
        });
      });

      this.route.fragment.subscribe(
         fragment => this.fragment = fragment
      );

      this.form.valueChanges.subscribe(val => {
        console.log('Value changes.');
        this.update();
      });
    }

    private update() {
      console.log('Chiamo update');
      const id = this.form.value.tipoGerarchia;
      const data = this.form.value.data;
      if (id && data) {
        this.aceService
          .getTree(id, data, true, null).subscribe(tree => {
          this.tree = tree;
        });
      }
    }


}
