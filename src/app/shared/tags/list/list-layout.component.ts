import {AfterViewChecked, ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, EventEmitter, Input, Output, ViewChild} from '@angular/core';
import {Table} from '../../../common/model/table.model';
import {CommonService} from '../../../common/controller/common.service';
import {AzioneRiga} from '../table/table-item.component';

@Component({
    selector: 'app-list-layout',
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
    <div class="list-layout">

        <div *ngIf="loading ; else results_table" class="d-flex justify-content-center my-5" role="status">
          <div class="progress-spinner progress-spinner-active">
            <span class="visually-hidden">{{ 'loading' | translate }}</span>
          </div>
        </div>

        <ng-template #results_table>
          <div *ngIf="count > 0; else nessun_item">

            <p class="small text-secondary mb-2" aria-live="polite">
              {{ 'present' | translate }} <span class="fw-bold">{{ count }}</span> {{ 'occurrences' | translate }}<ng-container *ngIf="count > shown()">,
              {{ 'shown' | translate }} {{ shown() }}</ng-container>.
            </p>

            <div infiniteScroll [infiniteScrollDistance]="1.5" [infiniteScrollThrottle]="200"
                 [infiniteScrollDisabled]="!hasMore() || waiting()" (scrolled)="next()">

              <ul #projectedList class="list-group" [ngClass]="classForDisplayList()">
                <ng-content></ng-content>
              </ul>

              <!-- smartphone, per gli elenchi senza una versione a schede propria: le righe della tabella come schede -->
              <div *ngIf="table && !hasProjectedItems" class="mobile-cards d-md-none">
                <div *ngFor="let row of table.rows; trackBy: trackRow" app-table-item class="mobile-card"
                     (delete)="onDelete($event)" [noEdit]="noEdit"
                     [queryparams]="queryparams" [keys]="table.keys" [row]="row" [hasEditValidita]="hasEditValidita"
                     [hasEditValoreAttributo]="hasEditValoreAttributo"
                     [serviceAttachment]="serviceAttachment" [uploadEnabledAttachment]="uploadEnabledAttachment"
                     [deleteEnabledAttachment]="deleteEnabledAttachment" [openModal]="openModal"
                     (openEditModal)="innerOpenEditModal($event)" (openShowModal)="innerOpenShowModal($event)"
                     [azioneRiga]="azioneRiga" (azione)="azione.emit($event)">
                </div>
              </div>

              <div *ngIf="table" class="table-responsive" [ngClass]="classForDisplayTable()">
                <table class="table table-hover">
                  <thead>
                    <tr>
                      <th *ngFor="let key of table.keys" scope="col"> {{ key | translate }}</th>
                      <th scope="col" class="row-actions"><span class="visually-hidden">Azioni</span></th>
                    </tr>
                  </thead>
                  <tbody>
                  <tr *ngFor="let row of table.rows; trackBy: trackRow" app-table-item (delete)="onDelete($event)" [noEdit]="noEdit"
                      [queryparams]="queryparams" [keys]="table.keys" [row]="row" [hasEditValidita]="hasEditValidita"
                      [hasEditValoreAttributo]="hasEditValoreAttributo"
                      [serviceAttachment]="serviceAttachment" [uploadEnabledAttachment]="uploadEnabledAttachment"
                      [deleteEnabledAttachment]="deleteEnabledAttachment" [openModal]="openModal"
                      (openEditModal)="innerOpenEditModal($event)" (openShowModal)="innerOpenShowModal($event)"
                     [azioneRiga]="azioneRiga" (azione)="azione.emit($event)">
                  </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <!-- Scroll infinito: indicatore di caricamento o pulsante per chi non scorre (tastiera, elenco corto) -->
            <div *ngIf="hasMore()" class="infinite-loader d-flex justify-content-center align-items-center my-3">
              <div *ngIf="waiting(); else moreButton" class="progress-spinner progress-spinner-active progress-spinner-sm" role="status">
                <span class="visually-hidden">{{ 'loading' | translate }}</span>
              </div>
              <ng-template #moreButton>
                <button type="button" class="btn btn-outline-primary btn-sm" (click)="next()">
                  {{ 'load_more' | translate }}
                </button>
              </ng-template>
            </div>
            <p *ngIf="!hasMore() && count > page_offset" class="text-center small text-secondary my-3">{{ 'list_end' | translate }}</p>
          </div>
        </ng-template>

        <ng-template #nessun_item><div class="alert alert-info mt-3" role="alert">{{ 'no_item' | translate }}</div></ng-template>

    </div>
    `,
    styles: [`.loadingmask tr { color: lightgray ; }`],
    standalone: false
})
export class ListLayoutComponent implements AfterViewChecked {

  @Input() table: Table = null;

  @Input() loading : boolean;

  @Input() items = [];

  @Input() page: 0;

  @Input() count = 0;

  @Input() queryparams = {};

  @Input() hasEditValidita = false;

  @Input() hasEditValoreAttributo = false;

  @Input() serviceAttachment: CommonService<any>;

  @Input() uploadEnabledAttachment: boolean = true;

  @Input() deleteEnabledAttachment: boolean = true;

  @Input() noEdit = false;

  @Output() onChangePage = new EventEmitter();

  @Output() delete = new EventEmitter();

  @Input() openModal: boolean = false;

  @Output() openEditModal = new EventEmitter();

  @Output() openShowModal = new EventEmitter();

  /** Azione mostrata come pulsante su ogni riga della tabella (vedi AzioneRiga). */
  @Input() azioneRiga: AzioneRiga = null;

  @Output() azione = new EventEmitter<any>();

  @Input() showPage: boolean = true;

  @Input() page_offset = CommonService.PAGE_OFFSET;

  /** Numero di elementi già caricati quando è stata chiesta la pagina successiva (null: nessuna richiesta in corso). */
  private requestedAt: number = null;
  private requestedTime = 0;

  /** Elementi caricati finora (tutte le pagine ricevute con lo scroll infinito). */
  public shown(): number {
    const loaded = this.table ? this.table.rows.length : (this.items || []).length;
    return Math.min(loaded || ((this.page || 0) + 1) * this.page_offset, this.count);
  }

  public hasMore(): boolean {
    return this.showPage && this.shown() < this.count;
  }

  /** In attesa della pagina successiva: finché il numero di elementi non cresce. */
  public waiting(): boolean {
    // pagina arrivata, oppure richiesta fallita (dopo 20 secondi si torna a proporre il pulsante)
    if (this.requestedAt !== null && (this.shown() > this.requestedAt || Date.now() - this.requestedTime > 20000)) {
      this.requestedAt = null;
    }
    return this.requestedAt !== null;
  }

  /**
   * service.getTable(items) crea una nuova tabella a ogni controllo: senza trackBy le righe verrebbero ricreate
   * di continuo (perdendo ad esempio il menu delle azioni appena aperto).
   */
  public trackRow(index: number, row: any): any {
    const item = row?.item;
    return item && typeof item.getId === 'function' && item.getId() != null ? item.getId() : index;
  }

  /** La pagina proietta una propria versione a schede per smartphone (li dentro app-list-layout). */
  public hasProjectedItems = true;

  @ViewChild('projectedList') projectedList: ElementRef<HTMLElement>;

  constructor(private changeDetector: ChangeDetectorRef) {}

  ngAfterViewChecked(): void {
    const list = this.projectedList?.nativeElement;
    // si decide solo quando ci sono righe: con l'elenco vuoto non si può sapere se la pagina proietta schede
    if (!list || !this.table?.rows?.length) {
      return;
    }
    const projected = list.children.length > 0;
    if (projected !== this.hasProjectedItems) {
      Promise.resolve().then(() => {
        this.hasProjectedItems = projected;
        this.changeDetector.markForCheck();
      });
    }
  }

  public next(): void {
    if (!this.hasMore() || this.waiting()) {
      return;
    }
    this.requestedAt = this.shown();
    this.requestedTime = Date.now();
    this.onChangePage.emit((this.page || 0) + 1);
  }

  public classForDisplayList() {
    if (this.table) {
      return {
        'd-block': true,
        'd-md-none': true
      };
    }
    return {};
  }

  public classForDisplayTable() {
    if (this.table) {
      return {
        'd-none': true,
        'd-md-block': true
      };
    }
    return {};
  }

  public onDelete(event) {
    this.delete.emit(event);
  }


  innerOpenEditModal(entity): void {
    this.openEditModal.emit(entity);
  }

  innerOpenShowModal(entity): void {
    this.openShowModal.emit(entity);
  }
}

