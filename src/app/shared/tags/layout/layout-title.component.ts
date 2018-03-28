import {Component, Input} from '@angular/core';
import {Breadcrumb} from '../../../common/model/breadcrumb.model';
import 'rxjs/add/operator/distinctUntilChanged';
import {BCHelper} from '../../../common/helpers/breadcrumbs-helper';

@Component({
  selector: 'app-layout-title',
  template: `
      <nav *ngIf="getBreadcrumbs()" aria-label="breadcrumb">
          <ol class="breadcrumb bg-light mb-0">
              <li *ngFor="let breadcrumb of getBreadcrumbs()" class="breadcrumb-item" [ngClass]="{ 'active': breadcrumb.active }">
                  <span *ngIf="breadcrumb.active"><small>{{ breadcrumb.label | translate }}</small></span>
                  <a *ngIf="!breadcrumb.active" [routerLink]="breadcrumb.route"><small>{{ breadcrumb.label | translate }}</small></a>
              </li>
          </ol>
      </nav>
      <!--<hr class="mt-2">-->
      <h3 class="mt-3 mb-4">{{ title | translate}} {{ subTitle | translate }}</h3>
      `
})
export class LayoutTitleComponent {

  @Input() title = 'Please set a title';

  @Input() subTitle = '';

  @Input() keyBreadcrumbs;

  public getBreadcrumbs(): Breadcrumb[] {
    if (this.keyBreadcrumbs) {
      return BCHelper.getBreadcrumbs(this.keyBreadcrumbs);
    }
    return BCHelper.getBreadcrumbs(this.title);
  }

}

