import {ActivatedRoute, Router} from '@angular/router';
import {FormControl, FormGroup, NgForm} from '@angular/forms';
import {CommonService} from './common.service';
import {Base} from './ruolo/base.model';
import {Observable} from 'rxjs/Observable';
import {SpringError} from '../shared/validation/spring-error.model';
import {ValidationHelper} from '../shared/validation/validation-helper';

export abstract class CRUDCreateComponent<T extends Base> {

  public constructor(protected service: CommonService<T>, protected router: Router, protected route: ActivatedRoute) {}

  public abstract buildInstance(): T;

  public abstract getForm(): FormGroup;

  public onSubmit() {

    const form = this.getForm();

    // if (form.valid) {
      const entity = this.buildInstance();

      this.service.create(entity).subscribe(
        () => this.router.navigate(['../'], {relativeTo: this.route}),
        (springError: SpringError) =>  ValidationHelper.formAddErrors(form, springError)
        );
    // }
    console.log(form.value);
  }



}
