import {Component, Input} from '@angular/core';
import {Base} from '../../../admin/common/base.model';

@Component({
  selector: 'app-edit-header-layout',
  template: `

      <div *ngIf="!entity">

          <app-layout-title [title]="translationPrefix + '.create'">
          </app-layout-title>

          <alert type="info"> {{ translationPrefix + '.create.info' | translate }}
              <strong>{{ translationPrefix | translate }}</strong>.
          </alert>

      </div>

      <div *ngIf="entity">

          <app-layout-title [title]="translationPrefix + '.edit'"
                            [subTitle]="entity.getLabel()">
          </app-layout-title>

          <alert type="info"> {{ translationPrefix + '.edit.info' | translate }}
              <strong>{{ entity.getLabel() }}</strong>.
          </alert>

      </div>
  `
})
export class EditHeaderLayoutComponent {

  @Input() entity: Base;

  @Input() translationPrefix;



}

