import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-show-text',
  template: `
      <app-show-layout [strong]='strong' [label]="label">
        {{ value }}
      </app-show-layout>
  `
})
export class ShowTextComponent {

  @Input() label;
  @Input() value;
  @Input() strong = true;
}
