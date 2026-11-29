import {Subscription } from 'rxjs';
import {ChangeDetectorRef, Component, Input, OnDestroy, OnInit} from '@angular/core';
import {Attachment} from '../../../common/model/attachment.model';
import {BsModalRef, BsModalService} from 'ngx-bootstrap/modal';
import {Base} from '../../../common/model/base.model';
import {ApiMessageService} from '../../../core/api-message.service';
import {AttachmentModalComponent} from '../attachments/attachment-modal.component';
import {CommonService} from '../../../common/controller/common.service';
import {Permission} from '../../../common/model/permission.enum';

@Component({
    selector: 'app-attachment-list',
    template: `
    <app-show-layout [strong]='true' [label]="'attachments'">
      <div class="d-flex flex-wrap align-items-center gap-2">
        <span *ngIf="!attachments" class="text-secondary">…</span>
        <span *ngIf="attachments" class="attachment-summary">{{ attachmentText() }}</span>
        <button *ngIf="attachments && (attachments.length > 0 || uploadEnabled)" type="button"
                class="btn btn-outline-primary btn-xs" (click)="openAttachmentModal()">
          <svg class="icon icon-xs icon-primary me-1" aria-hidden="true"><use href="/bootstrap-italia/dist/svg/sprites.svg#it-clip"></use></svg>
          {{ uploadEnabled ? 'Gestisci allegati' : 'Vedi allegati' }}
        </button>
      </div>
    </app-show-layout>
    `,
    styles: ['.attachment-summary { color: #455b71; }'],
    standalone: false
})
export class AttachmentListComponent implements OnInit, OnDestroy {

  @Input() entity: Base;

  @Input() serviceAttachment: CommonService<any>;

  @Input() uploadEnabled: boolean = true;

  @Input() deleteEnabled: boolean = true;

  attachments: Attachment[];

  subscriptions: Subscription[] = [];

  modalRef: BsModalRef;

  constructor(private modalService: BsModalService,
              protected apiMessageService: ApiMessageService,
              protected bsModalRef: BsModalRef,
              private changeDetector: ChangeDetectorRef) {}

  ngOnInit() {
    this.reload();
    this.uploadEnabled = this.uploadEnabled && this.entity.hasPermission(Permission.UPDATE);
  }

  public attachmentText() {
    if (this.attachments.length === 0) {
      return 'Nessun file allegato.';
    }
    if (this.attachments.length === 1) {
      return '1 file allegato';
    }
    return this.attachments.length + ' file allegati';
  }

  openAttachmentModal() {
    const config = {
      class: 'modal-dialog-centered modal-lg',
      // la modale degli allegati si apre sopra a quella di modifica
      ignoreBackdropClick: false
    };
    const initialState = {
      entity: this.entity,
      serviceAttachment: this.serviceAttachment,
      uploadEnabled: this.uploadEnabled,
      deleteEnabled: this.deleteEnabled
    };
    this.modalRef = this.modalService.show(AttachmentModalComponent, Object.assign({initialState}, config));
    // alla chiusura si aggiorna il riepilogo (file aggiunti o eliminati)
    this.subscriptions.push(this.modalRef.onHidden.subscribe(() => this.reload()));
  }

  ngOnDestroy() {
    this.subscriptions.forEach(subscription => subscription.unsubscribe());
  }

  private reload() {
    this.serviceAttachment.getFiles(this.entity).subscribe(files => {
      this.attachments = files || [];
      this.changeDetector.markForCheck();
    });
  }
}
