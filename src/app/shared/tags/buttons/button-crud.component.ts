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
        <app-button-save *ngIf="!entity" [disable]="!valid"></app-button-save>
        <app-button-save *ngIf="entity" [disable]="!valid"></app-button-save>

        <app-button-delete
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

  @Input() valid = true;

  @Input() entity;

  @Output() onDelete = new EventEmitter();

}

