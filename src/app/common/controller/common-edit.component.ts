import {ActivatedRoute, Router} from '@angular/router';
import {FormGroup} from '@angular/forms';
import {CommonService} from './common.service';
import {Base} from '../model/base.model';
import {SpringError} from '../model/spring-error.model';
import {ValidationHelper} from '../validation/validation-helper';
import {OnInit} from '@angular/core';
import {Breadcrumbs} from '../model/breadcrumbs.model';

export abstract class CommonEditComponent<T extends Base> implements OnInit {

  public form: FormGroup;

  public breadcrumbs;

  public constructor(protected service: CommonService<T>, protected router: Router, protected route: ActivatedRoute) {}

  public ngOnInit() {

    this.route.params.subscribe((params) => {
      this.route.queryParams.subscribe( (queryParams) => {
        this.parseQueryParams(queryParams);
        const id = params['id'];
        if (id) {
          this.service.getById(id).subscribe(
            (entity: T) => {
              this.setEntity(entity);
              this.buildUpdateForm(id, entity);
            }
          );
        } else {
          this.buildCreateForm();
        }
      });
    });

    this.breadcrumbs =  new Breadcrumbs().withModule(this.service.getModule()).withRoute(this.service.getRoute())
      .withList().withEdit(true);
  }

  public abstract setEntity(entity: T);

  public abstract buildUpdateForm(id: number, entity: T);

  public abstract buildCreateForm();

  public abstract buildInstance(): T;

  public getBack(): String {
    if (this.form.value.id) {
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

    if (this.form.valid) {

      const entity = this.buildInstance();

      this.service.save(entity).subscribe(

        // success
        (value) => {
          this.onSuccess(value);
        },

        // error
       (springError: SpringError) =>  {
          ValidationHelper.formAddErrors(this.form, springError);}
        );
    }
  }

  public onDelete() {
    this.service.delete(this.form.value.id).subscribe(
      (response) => {
        this.router.navigate(['../..'], {relativeTo: this.route});
      }
    );
  }

  public onSuccess(value) {
    if (this.form.value.id) {
      return this.router.navigate(['../../show/' + value.getId()], {relativeTo: this.route});
    } else {
      return this.router.navigate(['../show/' + value.getId()], {relativeTo: this.route});
    }
  }

  public parseQueryParams(params) {}

  public getBreadcrumbs(): Breadcrumbs {
    return this.breadcrumbs;
  }

}
