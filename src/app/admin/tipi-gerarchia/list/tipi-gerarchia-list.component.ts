import {Component, OnInit} from '@angular/core';
import {TipoGerarchiaService} from '../tipo-gerarchia.service';
import {HttpErrorResponse} from '@angular/common/http';
import {TipoGerarchia} from '../tipo-gerarchia.model';

@Component({
  selector: 'app-tipi-gerarchia-list',
  templateUrl: './tipi-gerarchia-list.component.html'
})
export class TipoGerarchiaListComponent implements OnInit {
  public values: TipoGerarchia[] = [];

  public constructor(private tipoGerarchiaService: TipoGerarchiaService) {}

  public ngOnInit() {

     this.tipoGerarchiaService.getAll().subscribe(
       (values) => {
         this.values = values;
         console.log(this.values);
       },
       (error: HttpErrorResponse) => {
         console.log(error);
       }
     );
  }

}
