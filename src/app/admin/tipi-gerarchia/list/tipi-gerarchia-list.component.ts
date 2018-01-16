import {Component, OnInit} from '@angular/core';
import {TipiGerarchiaService} from '../tipo-gerarchia.service';
import {HttpErrorResponse} from '@angular/common/http';
import {TipoGerarchia} from '../tipo-gerarchia.model';

@Component({
  selector: 'app-tipi-gerarchia-list',
  templateUrl: './tipi-gerarchia-list.component.html'
})
export class TipiGerarchiaListComponent implements OnInit {

  public values: TipoGerarchia[] = [];

  public constructor(private service: TipiGerarchiaService) {}

  public ngOnInit() {

     this.service.getAll().subscribe(
       (values: TipoGerarchia[]) => {
         this.values = values;
         console.log(this.values);
       },
       (error: HttpErrorResponse) => {
         console.log(error);
       }
     );
  }

}
