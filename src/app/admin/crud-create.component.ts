import {ActivatedRoute, Router} from '@angular/router';
import {FormControl, FormGroup, NgForm} from '@angular/forms';
import {CommonService} from './common.service';
import {Base} from './ruolo/base.model';
import {Observable} from 'rxjs/Observable';

export abstract class CRUDCreateComponent<T extends Base> {

  public constructor(protected service: CommonService<T>, protected router: Router, protected route: ActivatedRoute) {}

  /**
   * Ad ogni control segnalato con questo validatore viene eseguito ogni 600 millisecondi il metodo exists del service,
   * che ritorna true in caso affermativo, false altrimenti.
   * Se il metodo exists ritorna true, viene restituito l'observable contenente la chiave di errore (mustBeUnique).
   * Null altrimenti.
   * @param {FormControl} control
   * @returns {Observable<any>}
   */
  public uniqueValidator(control: FormControl) {
    return Observable.timer(600).switchMap((value) => {
      // this è il service
      return this.service.exists(control.value).map(exists => {
        if (exists) {
          return Observable.of({ mustBeUnique: true });
        } else {
          return null;
        }
      });
    });
  }

  public abstract buildInstance(): T;

  public abstract getForm(): FormGroup;

  public onSubmit() {

    const form = this.getForm();

    if (form.valid) {

      const entity = this.buildInstance();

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
