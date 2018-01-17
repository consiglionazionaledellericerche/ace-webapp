import {ActivatedRoute, Router} from '@angular/router';
import {NgForm} from '@angular/forms';
import {CommonService} from './common.service';

export abstract class CRUDCreateComponent<T> {

  public constructor(protected service: CommonService<T>, protected router: Router, protected route: ActivatedRoute) {}

  public abstract getTitle(): string;

  public abstract goBack(): string;

  public abstract buildInstance(form: NgForm): T;

  public abstract valid(form: NgForm): boolean;

  public onCreate(form: NgForm) {

    if (this.valid(form)) {

      const entity = this.buildInstance(form);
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
