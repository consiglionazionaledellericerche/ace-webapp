import {Component, EventEmitter, Input, Output} from '@angular/core';

@Component({
  selector: 'app-button-crud',
  template: `
    <app-buttons-layout>

        <app-button-cancel [route]="backRoute" [fragment]="fragment"></app-button-cancel>
        <app-button-save [disable]="!valid"></app-button-save>

        <app-button-delete *ngIf="entity"
          [entity]="entity"
          [showLabel]="true"
          [classes]="{ 'float-right': true}"
          (confirm)="onDelete()"
        ></app-button-delete>

      </app-buttons-layout>
  `
})
export class ButtonCrudComponent {

  @Input() backRoute = '..';

  @Input() fragment = null;

  @Input() entity;

  @Input() valid = true;

  @Output() delete = new EventEmitter();

  public onDelete() {
    debugger;
    this.delete.emit();
  }

}

