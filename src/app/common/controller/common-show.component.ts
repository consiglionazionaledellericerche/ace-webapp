import {ActivatedRoute} from '@angular/router';
import {CommonService} from './common.service';
import {Base} from '../model/base.model';
import {OnInit} from '@angular/core';

export abstract class CommonShowComponent<T extends Base> implements OnInit {

  public constructor(protected service: CommonService<T>, protected route: ActivatedRoute) {}

  public abstract setEntity(entity: T);

  public ngOnInit() {

    this.route.params.subscribe((params) => {
      console.log(params);
      this.service.getById(params['id']).subscribe(
        (entity) => {
          this.setEntity(entity);
        }
      );
    });
  }



}
