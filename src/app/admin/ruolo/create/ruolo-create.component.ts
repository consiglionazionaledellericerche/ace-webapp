import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormControl, FormGroup, NgForm, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {RuoloService} from '../ruolo.service';
import {Ruolo} from '../ruolo.model';
import {CRUDCreateComponent} from '../../crud-create.component';
import {Observable} from 'rxjs/Observable';
import 'rxjs/add/observable/timer';

@Component({
  selector: 'app-ruoli-create',
  templateUrl: './ruolo-create.component.html'
})
export class RuoloCreateComponent extends CRUDCreateComponent<Ruolo> implements OnInit {

  public form: FormGroup;

  public ngOnInit() {
    this.form = new FormGroup({
      descrizione: new FormControl('', [], this.forbiddenRole.bind(this)),
      data: new FormControl('')
    });
  }

  public constructor(protected ruoloService: RuoloService,
                     protected router: Router,
                     protected route: ActivatedRoute) {
    super(ruoloService, router, route);
  }

  public buildInstance(): Ruolo {
    return new Ruolo(null, this.form.value.descrizione);
  }

  public getForm(): FormGroup {
    return this.form;
  }

  public forbiddenRole(control: FormControl) {
    return Observable.timer(500).switchMap((value) => {
      console.log('Eseguo il validatore asincrono');
      return this.ruoloService.exists(control.value).map(exists => {
        if (exists) {
          console.log('Must be unique');
          return Observable.of({ mustBeUnique: true });
        } else {
          console.log('Ok');
          return null;
        }
       });
    });
  }
}
