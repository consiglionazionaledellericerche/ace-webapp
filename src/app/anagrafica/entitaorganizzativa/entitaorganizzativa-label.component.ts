import {Component, EventEmitter, Input, Output} from '@angular/core';
import {EntitaOrganizzativa} from './entitaorganizzativa.model';

@Component({
  selector: 'app-entitaorganizzativa-label',
  template:
    `
    <div class="d-sm-flex align-items-start" (click)="onClickIcon.emit()">
      <div class="mr-1"
           tooltip="{{ entity.tipo.getLabel() }}"
           placement="right"
           triggers="mouseenter:mouseleave">
        <i class="fa fa-{{ icon() }} text-{{ entity.tipo.getLegend().color }}" aria-hidden="true"></i>
      </div>
      <div>
        <span *ngIf="entity.sigla"> {{entity.sigla}} </span>
        <span *ngIf="entity.idnsip"> {{entity.idnsip}} </span>
        <br *ngIf="hasCode()">
        <span><small>{{entity.denominazione }}</small></span>
      </div>
    </div>
  `
})
export class EntitaOrganizzativaLabelComponent {

  @Input() entity: EntitaOrganizzativa;

  @Input() defaultIcon = 'cube';

  @Input() tree = false;

  @Input() expanded: false;

  @Input() hasChildren: false;

  @Output() onClickIcon = new EventEmitter();

  public constructor() {}

  public hasCode() {
    return this.entity.sigla || this.entity.idnsip;
  }

  public icon() {
    if (this.tree) {
      return this.expanded || !this.hasChildren ? 'cube' : 'cubes';
    }
    return this.defaultIcon;
  }

}
