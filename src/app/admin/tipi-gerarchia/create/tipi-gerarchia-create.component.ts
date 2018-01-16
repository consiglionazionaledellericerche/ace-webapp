import {Component} from '@angular/core';
import {NgForm} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {TipiGerarchiaService} from '../tipo-gerarchia.service';

@Component({
  selector: 'app-tipi-gerarchia-create',
  templateUrl: './tipi-gerarchia-create.component.html'
})
export class TipiGerarchiaCreateComponent {

    public constructor(private tipoGerarchiaService: TipiGerarchiaService,
                       private router: Router, private route: ActivatedRoute) {}

    public onCreate(form: NgForm) {

      // se la form è valid post ace
      if (form.valid) {
        this.tipoGerarchiaService.create(form.value.descrizione).subscribe(
          (value) => {
            this.router.navigate(['../'], {relativeTo: this.route});
          },
          (error) =>  {
            // console.log(error);
          });
      }
      console.log(form.value);
    }
}
