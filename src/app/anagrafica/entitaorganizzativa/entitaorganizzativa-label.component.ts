import {Component, EventEmitter, Input, Output} from '@angular/core';
import {EntitaOrganizzativa} from './entitaorganizzativa.model';

@Component({
  selector: 'app-entitaorganizzativa-label',
  template:
    `
    <div class="d-sm-flex align-items-start">
      <div class="mr-1">
        <app-layout-legend [legend]="entity.tipo.getLegend()" [showText]="false" (onClickIcon)="onClickIcon.emit()"></app-layout-legend>
      </div>
      <div>
        <!--{{ item.figlio.getLabel()}}-->
        <span *ngIf="entity.idnsip"> {{entity.idnsip}} </span>
        <span *ngIf="entity.sigla"> {{entity.sigla}} </span>
        <br *ngIf="hasCode()">
        <span><small>{{entity.denominazione }}</small></span>
      </div>
    </div>
  `
})
export class EntitaOrganizzativaLabelComponent {

  @Input() entity: EntitaOrganizzativa;

  @Output() onClickIcon = new EventEmitter();

  public constructor() {}

  public hasCode() {
    return this.entity.sigla || this.entity.idnsip;
  }


}
