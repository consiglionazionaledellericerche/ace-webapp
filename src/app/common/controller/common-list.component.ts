import {CommonService} from './common.service';
import {Base} from '../model/base.model';
import {Page} from '../model/page.model';
import {ActivatedRoute} from '@angular/router';
import {OnInit} from '@angular/core';
import {FormGroup} from '@angular/forms';
import {Breadcrumbs} from '../model/breadcrumbs.model';

export abstract class CommonListComponent<T extends Base> implements OnInit {

  public page = 0;

  public count = 0;

  public filterForm: FormGroup;

  public previousValues: {};

  public breadcrumbs;

  public constructor(protected service: CommonService<T>, protected route: ActivatedRoute) {}

  public abstract setItems(list: T[]);

  public abstract buildFilterForm(): FormGroup;

  public ngOnInit() {

    this.filterForm = this.buildFilterForm();

    this.route.queryParams.subscribe((params) => {
      const page = params['page'];
      if (page) {
        this.page = +page;
      }
      this.loadList();
    });

    this.filterForm.valueChanges.subscribe((changes) => {
      if (this.previousValues) {
        this.previousValues = this.filterForm.value;
        this.filterFormOnChangeHook();
        this.filterFormOnChange();
      } else {
        this.previousValues = this.filterForm.value;
      }
    });

    this.breadcrumbs =  new Breadcrumbs().withModule(this.service.getModule()).withRoute(this.service.getRoute())
      .withList(true);
  }

  public loadList() {
    this.service.getPageable(this.page, this.filterFormValue()).subscribe(
      (pageResult: Page<T>) => {
        this.setItems(pageResult.items);
        this.count = pageResult.count;
      }
    );
  }

  public onChangePage(page: number) {
    this.page = page;
    this.loadList();
  }

  public onDelete(id: number) {
    this.service.delete(id).subscribe(
      (response) => {
        this.loadList();
      }
    );
  }

  /**
   * Hook da utilizzare quando vi sono delle dipendenze fra campi della form.
   * ex. se cambia un campo devo modificarne un altro.
   */
  public filterFormOnChangeHook() {}

  public filterFormOnChange() {
    this.page = 0;
    this.loadList();
  }

  public filterFormValue() {
    return this.filterForm.value;
  }

  public getBreadcrumbs(): Breadcrumbs {
    return this.breadcrumbs;
  }

  /*
  Styles.
  */
  public listItemClasses() {
    return {
      'list-group-item': true,
      'list-group-item-action': true,
      'pt-0': true,
      'pb-0': true
    };
  }

}
