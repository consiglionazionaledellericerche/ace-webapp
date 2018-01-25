import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-list-layout',
  template:
     `
    <div class="row">
      <div class="container mb-2">
        <app-button-new [route]="createRoute"></app-button-new>
      </div>
      <div class="container">
        <div *ngIf="items.length > 0; else nessun_item" >
          <ul class="list-group">

            <ng-content></ng-content>

          </ul>
        </div>

        <ng-template #nessun_item> {{ 'no_item' | translate }}</ng-template>

      </div>
    </div>
    `,
})
export class ListLayoutComponent {

  @Input() items = [];

  @Input() createRoute = 'create';

}

