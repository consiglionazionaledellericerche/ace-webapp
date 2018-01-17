import {Component} from '@angular/core';
import {FormBuilder, FormControl, FormGroup, NgForm, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {RuoloService} from '../ruolo.service';
import {Ruolo} from '../ruolo.model';
import {CRUDCreateComponent} from '../../crud-create.component';

@Component({
  selector: 'app-ruoli-create',
  templateUrl: './ruolo-create.component.html'
})
export class RuoloCreateComponent extends CRUDCreateComponent<Ruolo> {

  public form: FormGroup = new FormGroup({
    descrizione: new FormControl('', {validators: [Validators.required]}),
    data: new FormControl('')
  });

  public constructor(protected ruoloService: RuoloService,
                     protected router: Router,
                     protected route: ActivatedRoute) {
    super(ruoloService, router, route);
  }

  public buildInstance(form: NgForm): Ruolo {
    return new Ruolo(null, form.value.descrizione);
  }

}
