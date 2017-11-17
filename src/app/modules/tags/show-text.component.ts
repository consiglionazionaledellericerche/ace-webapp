import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-show-text',
  template: `
      <div class="row mb-3">
          <div class="col-md-2 offset-md-1">
              <strong> {{ name }}</strong>
          </div>
          <div class="col-7">
              {{ value }}
          </div>
      </div>
  `
})
export class ShowTextComponent {

  @Input() name;
  @Input() value;

}
