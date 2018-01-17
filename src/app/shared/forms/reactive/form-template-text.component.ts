import {Component, ElementRef, ViewChild} from '@angular/core';
import {ControlContainer} from '@angular/forms';

@Component({
  selector: 'app-form-template-text',
  template:
     `
    <ng-container [formGroup]="group.control">
    <div class="form-group row">
      <label for="descrizione" class="col-2 col-form-label"> Descrizione </label>
      <div class="col-10">
        <input
             class="form-control"
             type="text"
             (input)="onChange($event.target.value")
             (blur)="onTouched()"
             [disabled]="disabled"
        >
      </div>
    </div>
    </ng-container>
  `
})
export class FormTemplateTextComponent {

  @ViewChild('input') input: ElementRef;

  constructor(public group: ControlContainer) {}

  writeValue(value: any) {
    this.input.nativeElement.value = value;
  }

  registerOnChange(fn: (value:any) => void) {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void) {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean) {
    this.disabled = disabled;
  }
}

