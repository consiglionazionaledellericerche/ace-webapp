import {Component, EventEmitter, Input, Output} from '@angular/core';
import {EntitaOrganizzativa} from './entitaorganizzativa.model';

@Component({
  selector: 'app-entitaorganizzativa-label',
  template:
    `
    <div class="d-sm-flex align-items-start" (click)="onClickIcon.emit()">

      <div class="pl-1 mr-1" *ngIf="node && node.eoPathBottom">
        <i class="fa fa-arrow-down text-secondary"></i>
      </div>

      <div class="pl-1 mr-1" *ngIf="node && node.eoPathTop">
        <i class="fa fa-arrow-top text-secondary"></i>
      </div>

      <div class="pl-1 mr-1" *ngIf="node && node.eoNode">
        <i class="fa fa-arrow-right text-secondary"></i>
      </div>


      <!--&lt;!&ndash; top / bottom &ndash;&gt;-->
      <!--<div class="mr-1" *ngIf="bottom">-->
        <!--<i class="fa fa-arrow-down"></i>-->
      <!--</div>-->

      <!-- icon -->
      <div class="mr-1"
           tooltip="{{ entity.tipo.getLabel() }}"
           placement="right"
           triggers="mouseenter:mouseleave">
        <i class="fa fa-{{ icon() }}" aria-hidden="true" [ngStyle]="{'color': entity.tipo.colore}"></i>
        <!--<i *ngIf="!topOrBottom()" class="fa fa-{{ icon() }} text-{{ entity.tipo.getLegend().color }}" aria-hidden="true"></i>-->
        <!--<i *ngIf="topOrBottom()" class="fa fa-{{ icon() }}" [ngClass]="ngClass()" aria-hidden="true"></i>-->
      </div>

      <!-- labels -->
      <div [ngClass]="ngClass()" class="">
        <span *ngIf="entity.sigla"> {{entity.sigla}} </span>
        {{ separator() }}
        <span *ngIf="entity.indirizzoPrincipale"> {{entity.indirizzoPrincipale.comune}} </span>
        <br *ngIf="hasCode()">
        <span><small>{{entity.denominazione }}</small></span>
        <div *ngIf="entity.idnsip">
          <span><small>{{ entity.idnsip }}</small></span>
        </div>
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

  @Input() node;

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

  public separator() {
    if (this.entity.sigla && this.entity.indirizzoPrincipale) {
      return ' - ';
    }
    return '';
  }

  public isEo() {
    if (!this.node) {
      return false;
    }
    return this.node.eoPath || this.node.eoPathTop || this.node.eoPathBottom || this.node.eoNode;
  }

  public ngClass() {
    if (this.isEo() && !this.node.eoNode) {
      return {
        'text-secondary': true
      };
    }
    return {};
  }

}
