import {Component, Input} from '@angular/core';

@Component({
    selector: 'app-show-text',
    template: `
      <app-show-layout [strong]='strong' [label]="label" [vuoto]="!isBoolean() && !value">
        <span *ngIf="isBoolean()">{{ value ? 'Sì' : 'No' }}</span>
        <span *ngIf="!isBoolean() && value">
          {{ value }}
        </span>
        <span *ngIf="!isBoolean() && !value">
          <em class="text-secondary">Non presente</em>
        </span>
      </app-show-layout>
  `,
    standalone: false
})
export class ShowTextComponent {

  @Input() label;
  @Input() value;
  @Input() strong = true;

  isBoolean(): boolean {
    return typeof this.value === 'boolean';
  }
}
