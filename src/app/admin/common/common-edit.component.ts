import {ActivatedRoute, Router} from '@angular/router';
import {FormGroup} from '@angular/forms';
import {CommonService} from './common.service';
import {Base} from './base.model';
import {SpringError} from '../../shared/validation/spring-error.model';
import {ValidationHelper} from '../../shared/validation/validation-helper';

export abstract class CommonEditComponent<T extends Base> {

  public constructor(protected service: CommonService<T>, protected router: Router, protected route: ActivatedRoute) {}

  public abstract buildInstance(): T;

  public abstract getForm(): FormGroup;

  public getBack(): String {
    if (this.getForm().value.id) {
      return '../..';
    }
    return '..';
  }

  /**
   * Handler del submit form save.
   * Se la form è in uno stato valid chiama il metodo save del servizio, passando una entity costruita.
   * In caso di errore aggiunge alla form gli eventuali altri errori provenienti dalla risposta spring.
   */
  public onSubmit() {

    const form = this.getForm();

    if (form.valid) {

      const entity = this.buildInstance();

      this.service.save(entity).subscribe(

        // success
        (value) => {
          if (form.value.id) {
            return this.router.navigate(['../../show/' + value.getId()], {relativeTo: this.route});
          } else {
            return this.router.navigate(['../show/' + value.getId()], {relativeTo: this.route});
          }
        },

        // error
       (springError: SpringError) =>  ValidationHelper.formAddErrors(form, springError)
        );
    }
  }

  public onDelete() {
    this.service.delete(this.getForm().value.id).subscribe(
      (response) => {
        this.router.navigate(['../..'], {relativeTo: this.route});
      }
    );
  }




}
