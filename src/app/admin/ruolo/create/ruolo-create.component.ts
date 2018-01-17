import {Component} from '@angular/core';
import {FormBuilder, FormGroup, NgForm} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {RuoloService} from '../ruolo.service';
import {Ruolo} from '../ruolo.model';
import {CRUDCreateComponent} from '../../crud-create.component';

@Component({
  selector: 'app-ruoli-create',
  templateUrl: './ruolo-create.component.html'
})
export class RuoloCreateComponent extends CRUDCreateComponent<Ruolo> {

  public form: FormGroup = this.fb.group({
    descrizione: this.fb.group({
      descrizione: ''
    }),
    data: this.fb.group({
      data: ''
    })
  });

  public constructor(private fb: FormBuilder,
                     protected ruoloService: RuoloService,
                     protected router: Router,
                     protected route: ActivatedRoute) {
    super(ruoloService, router, route);
  }

  public getTitle(): string {
    return 'nuovo.ruolo';
  }

  public goBack(): string {
    return '/admin/ruoli';
  }

  public buildInstance(form: NgForm): Ruolo {
    return new Ruolo(null, form.value.descrizione);
  }

  public valid(form: NgForm): boolean {
    return form.valid;
  }
}
