import {Component, OnInit} from '@angular/core';
import {TipoGerarchiaService} from '../tipo-gerarchia.service';
import {HttpErrorResponse} from '@angular/common/http';
import {TipoGerarchia} from '../tipo-gerarchia.model';

@Component({
  selector: 'app-tipi-gerarchia-list',
  templateUrl: './tipo-gerarchia-list.component.html'
})
export class TipoGerarchiaListComponent implements OnInit {

  public values: TipoGerarchia[] = [];

  public constructor(private service: TipoGerarchiaService) {}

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
