import {Component, OnInit} from '@angular/core';
import 'rxjs/add/operator/debounceTime';
import 'rxjs/add/operator/distinctUntilChanged';
import {TipoGerarchia} from '../../tipo-gerarchia/tipo-gerarchia.model';
import {ActivatedRoute} from '@angular/router';
import {TreeView} from 'ng-treeview';
import {AdminService} from '../../admin.service';
import {TipoGerarchiaService} from '../../tipo-gerarchia/tipo-gerarchia.service';

@Component({
  selector: 'app-gerarchia',
  templateUrl: './gerarchia.component.html',
  styleUrls: ['./gerarchia.component.scss'],
})
export class GerarchiaComponent implements OnInit {

    tree: TreeView;
    filter: string;
    tipiGerarchia: TipoGerarchia[] = [];
    tipoGerarchia: TipoGerarchia;
    dataRif: Date = new Date();
    fragment;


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
           this.tipoGerarchia = tipigerarchia[0];
           this.update();
       });

       this.route.fragment.subscribe(
           fragment => this.fragment = fragment
       );

    }

    public changeTipoGerarchia(event) {
        if ( !this.tipoGerarchia || event.id !== this.tipoGerarchia.id) {
            this.tipoGerarchia = this.tipiGerarchia.filter(tipoGerarchia => tipoGerarchia.id === event.id)[0];
            this.update();
        }
    }

    public changeDateRif(event) {
        if (!this.dataRif || event !== this.dataRif) {
            this.dataRif = event;
            if (this.tipoGerarchia) {
                this.update();
            }
        }
    }

    private update() {
        this.aceService
            .getTree(this.tipoGerarchia.id, this.dataRif, true, this.fragment).subscribe(tree => {
                this.tree = tree;
        });
    }


}
