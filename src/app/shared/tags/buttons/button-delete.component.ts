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
      <div class="ace-confirm" role="alertdialog" aria-labelledby="ace-confirm-title" aria-describedby="ace-confirm-text">
        <div class="ace-confirm-head">
          <span class="ace-confirm-icon" aria-hidden="true"><i class="fa fa-trash-o"></i></span>
          <h2 class="ace-confirm-title" id="ace-confirm-title">Confermi l'eliminazione?</h2>
          <button type="button" class="btn-close ace-confirm-close" aria-label="Chiudi" (click)="modalRef.hide()"></button>
        </div>
        <div class="ace-confirm-body" id="ace-confirm-text">
          <p class="ace-confirm-label">{{ entity.getLabel() }}</p>
          <p class="ace-confirm-hint">L'operazione non può essere annullata.</p>
        </div>
        <div class="ace-confirm-foot">
          <button type="button" class="btn btn-outline-secondary btn-sm" (click)="modalRef.hide()">Annulla</button>
          <button type="button" class="btn btn-danger btn-sm" [disabled]="disable" (click)="onConfirm()">
            <i class="fa fa-trash me-1" aria-hidden="true"></i>Elimina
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
    this.modalRef = this.modalService.show(template, {'class': 'modal-dialog-centered ace-confirm-dialog'});
  }

  onConfirm() {
    this.modalRef.hide();
    this.confirm.emit(this.modalRefPrinc);
  }

  canDelete() {
    return this.entity.hasPermission(Permission.DELETE);
  }

}

