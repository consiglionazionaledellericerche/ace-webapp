import {Component, EventEmitter, Input, Output} from '@angular/core';
import {EntitaOrganizzativa} from './entitaorganizzativa.model';

@Component({
    selector: 'app-entitaorganizzativa-label',
    template: `
    <div class="d-sm-flex align-items-start" (click)="onClickIcon.emit()">

      <div class="ps-1 me-1" *ngIf="node && !showForDelega && node.eoPathBottom">
        <i class="fa fa-arrow-down text-secondary"></i>
      </div>

      <div class="ps-1 me-1" *ngIf="node && !showForDelega && node.eoPathTop">
        <i class="fa fa-arrow-top text-secondary"></i>
      </div>

      <div class="ps-1 me-1" *ngIf="node && !showForDelega && node.eoNode">
        <i class="fa fa-arrow-right text-secondary"></i>
      </div>


      <!-- icon -->
      <div class="me-1"
           tooltip="{{ entity.tipo.getLabel() }}"
           placement="right"
           triggers="mouseenter:mouseleave">
        <i class="fa fa-{{ icon() }}" aria-hidden="true" [ngStyle]="{'color': entity.tipo.colore}"></i>
      </div>

      <!-- labels -->
      <div [ngClass]="ngClass()" class="">
        <span *ngIf="entity.sigla"> {{entity.sigla}} </span>
        {{ separator() }}
        <span *ngIf="entity.indirizzoPrincipale"> {{entity.indirizzoPrincipale.comune}} </span>
        <br *ngIf="hasCode()">
        <span><small>{{entity.denominazione }}</small></span>
        <div *ngIf="entity.idnsip || entity.cdsuo">
          <span>
            <small *ngIf="entity.idnsip">{{ entity.idnsip }}</small>
            <small *ngIf="entity.idnsip && entity.cdsuo"> - </small>
            <small *ngIf="entity.cdsuo">{{ entity.cdsuo }}</small>
          </span>
        </div>
      </div>


    </div>
  `,
    standalone: false
})
export class EntitaOrganizzativaLabelComponent {

  @Input() entity: EntitaOrganizzativa;

  @Input() defaultIcon = 'cube';

  @Input() tree = false;

  @Input() expanded: false;

  @Input() hasChildren: false;

  @Output() onClickIcon = new EventEmitter();

  @Input() node;

  @Input() showForDelega = false;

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
    if (this.isEo() && !this.showForDelega && !this.node.eoNode) {
      return {
        'text-secondary': true
      };
    }
    if (this.showForDelega && !this.node.delegabile) {
      return {
        'text-secondary': true
      };
    }
    return {};
  }

}
