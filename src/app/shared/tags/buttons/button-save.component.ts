import {Component, EventEmitter, Input, Optional, Output, TemplateRef} from '@angular/core';
import { BsModalRef } from 'ngx-bootstrap/modal';

@Component({
  selector: 'app-button-save',
  template: '<button class="btn btn-sm btn-info" [disabled]="disable" (click)="onConfirm()"> {{ title | translate }}</button>'
})
export class ButtonSaveComponent {

  constructor(@Optional() public modalRef: BsModalRef){};

  @Input() disable: boolean;

  @Input() title = 'save';

  @Output() confirm = new EventEmitter();

  onConfirm() {
    this.confirm.emit(this.modalRef);
  }
}