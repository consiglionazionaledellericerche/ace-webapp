import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  ViewEncapsulation,
  HostBinding,
  HostListener,
} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {TableRow} from '../../../common/model/table-row.model';
import {Permission} from '../../../common/model/permission.enum';
import {DomSanitizer} from '@angular/platform-browser';
import {CommonService} from '../../../common/controller/common.service';
import {BsModalRef, BsModalService} from 'ngx-bootstrap/modal';
import {AttachmentModalComponent} from '../attachments/attachment-modal.component';

/** Azione mostrata come pulsante sulla riga di un elenco. */
export interface AzioneRiga {
  etichetta: string;
  titolo?: string;
  /** classe Font Awesome, es. fa-check */
  icona?: string;
  /** classi del pulsante, es. btn-success */
  classe?: string;
  /** se assente il pulsante compare su tutte le righe */
  visibile?: (item: any) => boolean;
}

@Component({
    selector: '[app-table-item]',
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
     <td class="ps-2" *ngFor="let key of keys" [attr.data-label]="key | translate">
       <span *ngIf="printTemplate(row, key)" [innerHtml]="sanitizedTemplateValue(row, key)"></span>
       <span *ngIf="printTranslate(row, key)">{{ row.getRowValue(key).value | translate }}</span>
       <span *ngIf="printRaw(row, key)">{{ row.getRowValue(key).value }}</span>
       <span *ngIf="printBoolean(row, key)"><i *ngIf="booleanValue(row, key)" class="fa fa-check" aria-hidden="true"></i>
         <span class="visually-hidden">{{ booleanValue(row, key) ? 'Sì' : 'No' }}</span></span>
     </td>

     <!-- Azioni: colonna dedicata con un solo pulsante; il menu elenca le azioni per nome -->
     <td class="row-actions text-end pe-1">
       <button *ngIf="mostraAzioneRiga()" type="button" class="btn btn-xs me-1 btn-azione-riga" [ngClass]="azioneRiga.classe || 'btn-primary'"
               [title]="azioneRiga.titolo || azioneRiga.etichetta" [attr.aria-label]="azioneRiga.etichetta + ' ' + rowLabel()"
               (click)="azione.emit(getItem())">
         <i *ngIf="azioneRiga.icona" class="fa {{ azioneRiga.icona }} me-1" aria-hidden="true"></i>{{ azioneRiga.etichetta }}
       </button>
       <div *ngIf="hasActions()" class="btn-group" dropdown container="body" placement="bottom right">
         <button dropdownToggle type="button" class="btn btn-row-actions"
                 [attr.aria-label]="'Azioni su ' + rowLabel()" title="Azioni">
           <svg class="icon icon-sm" aria-hidden="true"><use href="/bootstrap-italia/dist/svg/sprites.svg#it-more-items"></use></svg>
         </button>
         <ul *dropdownMenu class="dropdown-menu dropdown-menu-end row-actions-menu" role="menu">
           <li *ngIf="hasShow()" role="menuitem">
             <button type="button" class="dropdown-item" (click)="navigateShow()">
               <i class="fa fa-fw fa-eye" aria-hidden="true"></i> Visualizza</button>
           </li>
           <li *ngIf="hasUpdate()" role="menuitem">
             <button type="button" class="dropdown-item" (click)="navigateEdit()">
               <i class="fa fa-fw fa-pencil" aria-hidden="true"></i> Modifica</button>
           </li>
           <li *ngIf="hasUpdateValidity()" role="menuitem">
             <a class="dropdown-item" [routerLink]="[editValiditaRoute + getItem().getId()]" [queryParams]="queryparams">
               <i class="fa fa-fw fa-calendar" aria-hidden="true"></i> Modifica validità</a>
           </li>
           <li *ngIf="hasUpdateValoreAttributo()" role="menuitem">
             <a class="dropdown-item" [routerLink]="[editValoreAttributoRoute + getItem().getId()]" [queryParams]="queryparams">
               <i class="fa fa-fw fa-phone" aria-hidden="true"></i> Recapiti e attributi</a>
           </li>
           <li *ngIf="hasEnableAttachments()" role="menuitem">
             <button type="button" class="dropdown-item" (click)="openAttachmentModal(getItem())">
               <i class="fa fa-fw fa-folder-open-o" aria-hidden="true"></i> Allegati</button>
           </li>
         </ul>
       </div>
     </td>
    `,
    encapsulation: ViewEncapsulation.None,
    standalone: false
})
export class TableItemComponent {

  constructor(private modalService: BsModalService,
    private router: Router, private route: ActivatedRoute, private sanitizer: DomSanitizer) {}

  @Input() keys: string[];

  @Input() row: TableRow;

  @Input() showRoute = 'show/';

  @Input() editRoute = 'edit/';

  @Input() editValoreAttributoRoute = 'edit-valoreattributo/';

  @Input() deleteRoute = 'delete/';

  @Input() editValiditaRoute = 'editvalidita/';

  @Input() hasEditValidita = false;

  @Input() hasEditValoreAttributo = false;

  @Input() noEdit = false;

  @Input() serviceAttachment: CommonService<any>;

  @Input() uploadEnabledAttachment: boolean = true;

  @Input() deleteEnabledAttachment: boolean = true;

  @Output() delete = new EventEmitter();

  @Input() filterForm;

  @Input() page;

  @Input() queryparams = {};

  @Input() openModal: boolean = false;

  /** Azione principale mostrata come pulsante direttamente sulla riga (es. «Consolida»). */
  @Input() azioneRiga: AzioneRiga = null;

  @Output() azione = new EventEmitter<any>();

  public mostraAzioneRiga(): boolean {
    return !!this.azioneRiga && (!this.azioneRiga.visibile || this.azioneRiga.visibile(this.getItem()));
  }

  @Output() openEditModal = new EventEmitter();

  @Output() openShowModal = new EventEmitter();

  modalRef: BsModalRef;

  /** Un clic sulla riga apre il dettaglio (o la modifica, se il dettaglio non è permesso). */
  @HostBinding('class.row-clickable') get clickable(): boolean {
    return this.hasShow() || this.hasUpdate();
  }

  @HostListener('click', ['$event'])
  onRowClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    // link e pulsanti nelle celle e la colonna delle azioni mantengono il loro comportamento;
    // nessuna navigazione se si sta selezionando del testo
    if (target.closest('a, button, input, select, .row-actions') || window.getSelection()?.toString()) {
      return;
    }
    if (this.hasShow()) {
      this.navigateShow();
    } else if (this.hasUpdate()) {
      this.navigateEdit();
    }
  }

  public hasActions(): boolean {
    return this.hasShow() || this.hasUpdate() || this.hasUpdateValidity() || this.hasUpdateValoreAttributo()
      || this.hasEnableAttachments();
  }

  /** Descrizione della riga per i lettori di schermo (valori delle prime colonne). */
  public rowLabel(): string {
    return (this.keys || []).slice(0, 4).map(key => this.row.getRowValue(key)?.value)
      .map(value => value && typeof value === 'object' && typeof value.getLabel === 'function' ? value.getLabel() : value)
      .filter(value => typeof value !== 'object')
      .filter(value => value !== null && value !== undefined && typeof value !== 'boolean' && value !== '')
      .join(' ');
  }

  public navigateShow() {
    if (this.openModal) {
      this.openShowModal.emit(this.getItem());
    } else {
      this.router.navigate([this.showRoute + this.getItem().getId()],
        {
          relativeTo: this.route,
          queryParams: this.queryparams
        });
    }
  }

  public navigateEdit() {
    if (this.openModal) {
      this.openEditModal.emit(this.getItem());
    } else {
      this.router.navigate([this.editRoute + this.getItem().getId()],
        {
          relativeTo: this.route,
          queryParams: this.queryparams
        });
    }
  }

  public getItem() {
    return this.row.item;
  }

  public printTemplate(row, key) {
    return row.getRowValue(key).template;
  }

  public printTranslate(row, key) {
    return !this.printTemplate(row, key) && !this.printBoolean(row, key) && row.getRowValue(key).translate;
  }

  public printRaw(row, key) {
    return !this.printTemplate(row, key) && !this.printBoolean(row, key) && !this.printTranslate(row, key);
  }

  public printBoolean(row, key) {
    return typeof(row.getRowValue(key).value) === 'boolean';
  }

  /**
   * L'HTML dei template (Select2Template) viene marcato come sicuro perché il sanitizer di Angular rimuoverebbe gli
   * attributi style (colori delle icone). Per questo i template DEVONO codificare ogni valore che arriva dal backend
   * con Select2Template.escapeHtml().
   */
  public sanitizedTemplateValue(row, key) {
    const html =  row.getRowValue(key).template(row.getRowValue(key).value);
    const sanitized = this.sanitizer.bypassSecurityTrustHtml(html);
    return sanitized;
  }

  public booleanValue(row, key) {
    return row.getRowValue(key).value;
  }

  public hasShow() {
    return this.getItem().hasPermission(Permission.SHOW);
  }

  public hasUpdate() {
    return !this.noEdit && this.getItem().hasPermission(Permission.UPDATE);
  }

  public hasUpdateValidity() {
    return this.hasEditValidita && !this.noEdit && this.getItem().hasPermission(Permission.UPDATE_VALIDITY);
  }

  public hasUpdateValoreAttributo() {
    return this.hasEditValoreAttributo && !this.noEdit && this.getItem().hasPermission(Permission.UPDATE_VALORE_ATTRIBUTO);
  }

  public hasEnableAttachments() {
    return this.serviceAttachment && this.hasUpdate();
  }

  openAttachmentModal(entity) {
    const config = {
      class: 'modal-dialog-centered modal-lg'
    };
    const initialState = {
      entity: entity,
      serviceAttachment: this.serviceAttachment,
      uploadEnabled: this.uploadEnabledAttachment, 
      deleteEnabled: this.deleteEnabledAttachment,
    };
    this.modalRef = this.modalService.show(AttachmentModalComponent, Object.assign({initialState}, config));
  }
}

