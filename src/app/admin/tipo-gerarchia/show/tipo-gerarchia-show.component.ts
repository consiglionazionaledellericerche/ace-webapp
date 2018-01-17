import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {TipoGerarchia} from '../tipo-gerarchia.model';
import {TipoGerarchiaService} from '../tipo-gerarchia.service';

@Component({
  selector: 'app-tipo-gerarchia-show',
  templateUrl: './tipo-gerarchia-show.component.html'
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
