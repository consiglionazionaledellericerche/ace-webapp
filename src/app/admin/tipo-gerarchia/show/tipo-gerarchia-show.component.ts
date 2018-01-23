import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {TipoGerarchia} from '../tipo-gerarchia.model';
import {TipoGerarchiaService} from '../tipo-gerarchia.service';

@Component({
  selector: 'app-tipo-gerarchia-show',
  template:
    `
    <div *ngIf="value">

      <app-layout-title [title]="'Tipo Gerarchia ' + value.descr"></app-layout-title>


      <app-show-text [label]="'descr'" [value]="value.descr"></app-show-text>

      <app-buttons-layout>
        <app-button-cancel [route]="'../..'"></app-button-cancel>
        <!--<button class="btn btn-sm btn-danger" (click)="elimina()">Elimina</button>-->
      </app-buttons-layout>

    </div>
  `
})
export class TipoGerarchiaShowComponent implements OnInit {

  id: number;
  value: TipoGerarchia;

  public constructor(private tipoGerarchiaService: TipoGerarchiaService, private route: ActivatedRoute, private router: Router) {}

  public ngOnInit() {
    this.route.params.subscribe((params) => {
      this.id = params['id'];
      this.tipoGerarchiaService.getById(this.id).subscribe(
        (tipoGerarchia) => {
          this.value = tipoGerarchia;
        }
      );
    });
  }

  public elimina() {
    this.tipoGerarchiaService.delete(this.id).subscribe(
      (response) => {
        this.router.navigate(['../..'], {relativeTo: this.route});
      }
    );
  }
}
