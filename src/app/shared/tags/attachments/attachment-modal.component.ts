import {ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {BsModalRef} from 'ngx-bootstrap/modal';
import {ItUploadDragDropComponent} from 'design-angular-kit';
import {finalize} from 'rxjs/operators';
import {Attachment} from '../../../common/model/attachment.model';
import {Base} from '../../../common/model/base.model';
import {ApiMessageService} from '../../../core/api-message.service';
import {CommonService} from '../../../common/controller/common.service';
import {Permission} from '../../../common/model/permission.enum';

/**
 * Gestione degli allegati di un elemento: elenco dei file (anteprima, scaricamento, eliminazione) e caricamento
 * con il componente di trascinamento di design-angular-kit (it-upload-drag-drop).
 */
@Component({
    selector: 'app-attachment-modal',
    template: `
      <div class="modal-header align-items-start">
        <div class="min-w-0 me-3">
          <h2 class="modal-title h4 text-primary mb-1">Allegati</h2>
          <p *ngIf="entity" class="attachment-subtitle text-truncate mb-0" [title]="entity.getLabel()">{{ entity.getLabel() }}</p>
        </div>
        <button type="button" class="btn-close ms-auto" aria-label="Chiudi" (click)="modalRef.hide()"></button>
      </div>

      <div class="modal-body pt-2">

        <!-- elenco dei file -->
        <div *ngIf="!attachments" class="d-flex justify-content-center my-4" role="status">
          <div class="progress-spinner progress-spinner-active progress-spinner-sm"><span class="visually-hidden">Caricamento</span></div>
        </div>

        <p *ngIf="attachments && !attachments.length" class="attachment-empty">Nessun file allegato.</p>

        <ul *ngIf="attachments?.length" class="attachment-list list-unstyled" [attr.aria-label]="'File allegati: ' + attachments.length">
          <li *ngFor="let attachment of attachments; trackBy: trackByKey" class="attachment-item">
            <svg class="icon icon-sm" aria-hidden="true"><use [attr.href]="'/bootstrap-italia/dist/svg/sprites.svg#' + fileIcon(attachment)"></use></svg>
            <div class="attachment-info">
              <button type="button" class="attachment-name" (click)="getBlob(attachment.key, attachment.filename, false)"
                      [disabled]="disabled" title="Apri l'anteprima">{{ attachment.filename }}</button>
              <span class="attachment-meta">
                <ng-container *ngIf="attachment.description">{{ attachment.description }} · </ng-container>
                <ng-container *ngIf="attachment.creationDate">caricato il {{ attachment.creationDate | date: 'dd/MM/yyyy' }}</ng-container>
                <ng-container *ngIf="attachment.author"> da {{ attachment.author }}</ng-container>
              </span>
            </div>
            <button type="button" class="btn btn-link btn-icon" (click)="getBlob(attachment.key, attachment.filename, true)"
                    [disabled]="disabled" [attr.aria-label]="'Scarica ' + attachment.filename" title="Scarica">
              <svg class="icon icon-sm icon-primary" aria-hidden="true"><use href="/bootstrap-italia/dist/svg/sprites.svg#it-download"></use></svg>
            </button>
            <ng-container *ngIf="deleteEnabled">
              <button *ngIf="confirmKey !== attachment.key" type="button" class="btn btn-link btn-icon"
                      (click)="confirmKey = attachment.key" [disabled]="disabled"
                      [attr.aria-label]="'Elimina ' + attachment.filename" title="Elimina">
                <svg class="icon icon-sm icon-danger" aria-hidden="true"><use href="/bootstrap-italia/dist/svg/sprites.svg#it-delete"></use></svg>
              </button>
              <span *ngIf="confirmKey === attachment.key" class="attachment-confirm">
                <button type="button" class="btn btn-danger btn-xs" (click)="onDelete(attachment.key)" [disabled]="disabled">Elimina</button>
                <button type="button" class="btn btn-outline-secondary btn-xs" (click)="confirmKey = null">Annulla</button>
              </span>
            </ng-container>
          </li>
        </ul>

        <!-- caricamento -->
        <section *ngIf="uploadEnabled" class="attachment-upload" aria-labelledby="attachment-upload-title">
          <h3 id="attachment-upload-title" class="h6 mb-4">Aggiungi un file</h3>
          <div class="form-group mt-2 mb-3">
            <label for="attachment-descr" class="active">Descrizione (facoltativa)</label>
            <input id="attachment-descr" type="text" class="form-control" [(ngModel)]="description" [disabled]="disabled"
                   placeholder="Es. provvedimento di nomina">
          </div>
          <it-upload-drag-drop #upload (fileStartUpload)="onFileStartUpload($event)" (fileRemoved)="onFileRemoved()"></it-upload-drag-drop>
        </section>
      </div>
    `,
    styles: [`
      .min-w-0 { min-width: 0; }
      .attachment-subtitle { color: #5d7083; font-size: .95rem; max-width: 60ch; }
      .attachment-empty { color: #5d7083; font-style: italic; margin: .5rem 0 1.5rem; }
      .attachment-list { margin: 0 0 1.5rem; padding: 0; }
      .attachment-item { display: flex; align-items: center; gap: .75rem; padding: .7rem 0; border-bottom: 1px solid #eef1f4; }
      .attachment-item:last-child { border-bottom: 0; }
      .attachment-item > .icon { flex-shrink: 0; }
      .attachment-info { display: flex; flex-direction: column; flex: 1; min-width: 0; }
      .attachment-name {
        align-self: flex-start; max-width: 100%;
        padding: 0; border: 0; background: none; text-align: left; font-weight: 600; box-shadow: none;
        color: var(--app-primary); text-decoration: underline; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      }
      .attachment-meta { font-size: .85rem; color: #5d7083; }
      .attachment-confirm { display: inline-flex; gap: .4rem; flex-shrink: 0; }
      .attachment-upload { padding-top: 1.25rem; border-top: 1px solid #e3e8ee; }
    `],
    standalone: false
})
export class AttachmentModalComponent implements OnInit {

  entity: Base;

  attachments: Attachment[];

  serviceAttachment: CommonService<any>;

  uploadEnabled: boolean = true;

  deleteEnabled: boolean = true;

  disabled: boolean = false;

  description = '';

  /** Allegato di cui si sta chiedendo la conferma dell'eliminazione. */
  confirmKey: string = null;

  @ViewChild('upload') upload: ItUploadDragDropComponent;

  private progressTimer: any;

  constructor(public modalRef: BsModalRef,
              protected apiMessageService: ApiMessageService,
              private changeDetector: ChangeDetectorRef) {}

  ngOnInit() {
    // l'elenco passato dal chiamante può essere vecchio: si rilegge sempre
    this.reload();
    this.uploadEnabled = this.uploadEnabled && this.entity.hasPermission(Permission.UPDATE);
  }

  /** Caricamento avviato dal componente drag & drop (file trascinato o scelto). */
  onFileStartUpload(file: File) {
    this.disabled = true;
    this.startProgress();
    this.serviceAttachment.postFile(this.entity, file, this.description)
      .pipe(finalize(() => this.stopProgress()))
      .subscribe({
        next: () => {
          this.upload?.progress(100);
          this.description = '';
          this.disabled = false;
          this.reload();
          // dopo un attimo l'area torna pronta per un altro file
          setTimeout(() => { this.upload?.reset(); this.changeDetector.markForCheck(); }, 1500);
        },
        error: () => {
          this.upload?.reset();
          this.disabled = false;
          this.changeDetector.markForCheck();
        }
      });
  }

  onFileRemoved() {
    this.stopProgress();
  }

  onDelete(key: string) {
    this.disabled = true;
    this.serviceAttachment.deleteFile(this.entity, key).subscribe({
      next: () => { this.confirmKey = null; this.disabled = false; this.reload(); },
      error: () => { this.disabled = false; this.changeDetector.markForCheck(); }
    });
  }

  getBlob(key: string, filename: string, download: boolean) {
    return this.serviceAttachment.getBlob(this.entity, key, filename, download);
  }

  trackByKey(index: number, attachment: Attachment) {
    return attachment.key;
  }

  /** Icona di Bootstrap Italia in base al tipo di file. */
  fileIcon(attachment: Attachment): string {
    const name = (attachment.filename || '').toLowerCase();
    const mime = (attachment.mimeType || '').toLowerCase();
    const ext = name.includes('.') ? name.substring(name.lastIndexOf('.') + 1) : '';
    const byExt: { [ext: string]: string } = {
      pdf: 'it-file-pdf', p7m: 'it-file-signed', csv: 'it-file-csv', xls: 'it-file-xlsx', xlsx: 'it-file-xlsx',
      ods: 'it-file-ods', doc: 'it-file-docx', docx: 'it-file-docx', odt: 'it-file-odt', ppt: 'it-file-ppt',
      pptx: 'it-file-ppt', odp: 'it-file-odp', txt: 'it-file-txt', json: 'it-file-json', xml: 'it-file-xml',
      zip: 'it-file-compressed', rar: 'it-file-compressed', '7z': 'it-file-compressed'
    };
    if (byExt[ext]) { return byExt[ext]; }
    if (mime.startsWith('image/')) { return 'it-file-image'; }
    if (mime.startsWith('video/')) { return 'it-file-video'; }
    if (mime.startsWith('audio/')) { return 'it-file-audio'; }
    if (mime.includes('pdf')) { return 'it-file-pdf'; }
    return 'it-file';
  }

  private reload() {
    this.serviceAttachment.getFiles(this.entity).subscribe(files => {
      this.attachments = files || [];
      this.changeDetector.markForCheck();
    });
  }

  /** Il servizio non riporta l'avanzamento reale: si mostra un avanzamento graduale fino al 90%. */
  private startProgress() {
    let value = 5;
    this.upload?.progress(value);
    this.progressTimer = setInterval(() => {
      value = Math.min(90, value + Math.max(1, Math.round((90 - value) / 6)));
      this.upload?.progress(value);
    }, 250);
  }

  private stopProgress() {
    if (this.progressTimer) {
      clearInterval(this.progressTimer);
      this.progressTimer = null;
    }
  }
}
