import {Component, EventEmitter, Input, Output, Optional, TemplateRef} from '@angular/core';
import {BsModalRef, BsModalService} from 'ngx-bootstrap/modal';
import {Base} from '../../../common/model/base.model';
import {Permission} from '../../../common/model/permission.enum';

@Component({
    selector: 'app-button-delete',
    template: `
    <button *ngIf="menuItem" type="button" class="dropdown-item text-danger" [disabled]="!canDelete()" (click)="openModal(template)">
      <i class="fa fa-fw fa-trash" aria-hidden="true"></i> {{ title | translate }}
    </button>
    <button *ngIf="!menuItem" type="button"
            class="btn btn-danger" [ngClass]="classes"
            [disabled]="!canDelete()"
            (click)="openModal(template)"
            [ngStyle]="style"
    >
      <i class="fa fa-trash"></i> <span *ngIf="showLabel"> {{ title | translate }}</span>
    </button>

    <ng-template #template>
      <div class="modal-header">
        <h4 class="modal-title float-start">Attenzione</h4>
        <button type="button" class="btn-close ms-auto" aria-label="Chiudi" (click)="modalRef.hide()"></button>
      </div>
      <div class="modal-body">
        Vuoi confermare l'eliminazione di <strong>{{ entity.getLabel() }}</strong>?
        <div class="container text-center mt-2">
          <button class="btn btn-danger btn-sm"
                  [disabled]="disable"
                  (click)="onConfirm()"
          >
            Conferma
          </button>
        </div>
     </div>
    </ng-template>
  `,
    standalone: false
})
export class ButtonDeleteComponent {

  @Input() disable = false;

  @Input() entity: Base;

  @Input() style = {};

  @Input() classes = {};

  @Input() showLabel = false;

  /** Reso come voce di un menu a tendina (es. azioni della riga). */
  @Input() menuItem = false;

  @Input() title = 'delete';
  
  @Output() confirm = new EventEmitter();
  
  modalRef: BsModalRef;

  constructor(private modalService: BsModalService,
    @Optional() public modalRefPrinc: BsModalRef) {}

  openModal(template: TemplateRef<any>) {
    this.modalRef = this.modalService.show(template, {'class': 'modal-dialog-centered'});
  }

  onConfirm() {
    this.modalRef.hide();
    this.confirm.emit(this.modalRefPrinc);
  }

  canDelete() {
    return this.entity.hasPermission(Permission.DELETE);
  }

}

