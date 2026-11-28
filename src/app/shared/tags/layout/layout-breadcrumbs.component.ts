import {Component, Input} from '@angular/core';
import {Breadcrumbs} from '../../../common/model/breadcrumbs.model';

@Component({
    selector: 'app-layout-breadcrumbs',
    template: `
      <nav *ngIf="breadcrumbs" class="breadcrumb-container" aria-label="Percorso di navigazione">
          <ol class="breadcrumb">
              <li *ngFor="let breadcrumb of breadcrumbs.items; let last = last" class="breadcrumb-item" [ngClass]="{ 'active': breadcrumb.active }"
                  [attr.aria-current]="breadcrumb.active ? 'page' : null">
                  <span *ngIf="breadcrumb.active">{{ breadcrumb.label | translate }}</span>
                  <a *ngIf="!breadcrumb.active" [routerLink]="breadcrumb.route">{{ breadcrumb.label | translate }}</a>
                  <span *ngIf="!last" class="separator">/</span>
              </li>
          </ol>
      </nav>
      `,
    standalone: false
})
export class LayoutBreadcrumbsComponent {

  @Input() breadcrumbs: Breadcrumbs;

}

