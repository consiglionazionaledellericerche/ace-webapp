import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-show-layout',
  template:
     `
    <div class="row mt-3 mb-3">
      <div class="col-sm-2 text-right">
        <strong> {{ label | translate }} </strong>
      </div>
      <div class="col-sm-10">
        <ng-content></ng-content>
      </div>
    </div>
    `,
})
export class ShowLayoutComponent {

  @Input() label = 'Field';

}

