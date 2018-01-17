import {Component} from '@angular/core';
import {NgForm} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {TipoGerarchia} from '../tipo-gerarchia.model';
import {TipoGerarchiaService} from '../tipo-gerarchia.service';

@Component({
  selector: 'app-tipo-gerarchia-create',
  templateUrl: './tipo-gerarchia-create.component.html'
})
export class TipoGerarchiaCreateComponent {

    public constructor(private service: TipoGerarchiaService,
                       private router: Router, private route: ActivatedRoute) {}

    public onCreate(form: NgForm) {

      // se la form è valid post ace
      if (form.valid) {

        const entity = new TipoGerarchia(null, form.value.descrizione);
        this.service.create(entity).subscribe(
          (value) => {
            this.router.navigate(['../'], {relativeTo: this.route});
          },
          (error) =>  {
             console.log(error);
          });
      }
      console.log(form.value);
    }
}
