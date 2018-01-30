import {Component, EventEmitter, Input, Output} from '@angular/core';

/**
 * Bottone per tornare indietro.
 *
 * @Input route rotta percorsa dal back-button.
 *
 */
@Component({
  selector: 'app-button-crud',
  template: `
    <app-buttons-layout>

        <app-button-cancel [route]="backRoute"></app-button-cancel>
        <app-button-save [disable]="!valid"></app-button-save>

        <app-button-delete *ngIf="entity"
          [entity]="entity"
          [showLabel]="true"
          [classes]="{ 'float-right': true}"
          (confirm)="onDelete.emit()"
        ></app-button-delete>

      </app-buttons-layout>
  `
})
export class ButtonCrudComponent {

  @Input() backRoute = '..';

  @Input() entity;

  @Input() valid = true;

  @Output() onDelete = new EventEmitter();

}

