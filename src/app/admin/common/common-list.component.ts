import {CommonService} from './common.service';
import {Base} from './base.model';
import {Page} from './page.model';
import {ActivatedRoute} from '@angular/router';
import {OnInit} from '@angular/core';
import {FormGroup} from '@angular/forms';

export abstract class CommonListComponent<T extends Base> implements OnInit {

  public constructor(protected service: CommonService<T>, protected route: ActivatedRoute) {}

  public abstract setItems(list: T[]);

  public abstract setCount(count: number);

  public abstract setPage(page: number);

  public abstract getPage();

  public abstract getFilter(): {};

  public abstract getFilterForm(): FormGroup;

  public ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      const page = params['page'];
      console.log('La page è ', page);
      if (page) {
        this.setPage(page);
      }
      this.loadList();
    });

    this.getFilterForm().valueChanges.subscribe(() => {
      console.log('Value filter firm has changed');
      this.loadList();
    });
  }

  public loadList() {
    this.service.getPageable(this.getPage(), this.getFilter()).subscribe(
      (pageResult: Page<T>) => {
        this.setItems(pageResult.items);
        this.setCount(pageResult.count);
      }
    );
  }

  public onFilterSubmit() {
    console.log('onFilterSubmit');
  }

  public onChangePage(page: number) {
    this.setPage(page);
    this.loadList();
  }

  public onDelete(id: number) {
    this.service.delete(id).subscribe(
      (response) => {
        this.loadList();
      }
    );
  }

}
