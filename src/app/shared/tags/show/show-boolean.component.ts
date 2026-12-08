import {Component, Input} from '@angular/core';

@Component({
    selector: 'app-show-boolean',
    template: `
    <app-show-layout [strong]='strong' [label]="label">
        <span>{{ isTrue() ? 'Sì' : 'No' }}</span>
    </app-show-layout>
  `,
    standalone: false
})
export class ShowBooleanComponent {

  @Input() label;
  @Input() value;
  @Input() strong = true;

  /** accetta anche i valori arrivati come stringa ("true"/"false") */
  isTrue(): boolean {
    return this.value === true || this.value === 'true';
  }
}
