import {ActivatedRoute, Router} from '@angular/router';
import {FormGroup, NgForm} from '@angular/forms';
import {CommonService} from './common.service';
import {Base} from './ruolo/base.model';

export abstract class CRUDCreateComponent<T extends Base> {

  public constructor(protected service: CommonService<T>, protected router: Router, protected route: ActivatedRoute) {}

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
