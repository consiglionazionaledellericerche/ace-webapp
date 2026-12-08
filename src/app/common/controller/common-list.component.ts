
import { of as observableOf, Observable, of } from 'rxjs';

import {debounceTime, switchMap, map} from 'rxjs/operators';
import {CommonService} from './common.service';
import {Base} from '../model/base.model';
import {Page} from '../model/page.model';
import {ActivatedRoute} from '@angular/router';
import { ChangeDetectorRef, OnDestroy, OnInit, ViewRef, Directive } from '@angular/core';
import {FormGroup} from '@angular/forms';
import {Breadcrumbs} from '../model/breadcrumbs.model';

import {NavigationService} from '../../core/navigation.service';
import { ApiMessageService, MessageType } from '../../core/api-message.service';
import { saveAs } from 'file-saver';

@Directive()
export abstract class CommonListComponent<T extends Base> implements OnInit, OnDestroy {

  public count = 0;

  public filterForm: FormGroup;

  public breadcrumbs;

  public subscription;

  public initialized;

  public canCreate = false;

  public loading = false;

  public searching = false;

  protected loadingCsv = false;

  // -------------------------------
  // Costruttore
  // -------------------------------

  public constructor(protected service: CommonService<T>,
                     protected route: ActivatedRoute,
                     protected changeDetector: ChangeDetectorRef,
                     protected navigationService: NavigationService,
                     protected apiMessageService: ApiMessageService) {}

  // -------------------------------
  // Metodi Abstract.
  // -------------------------------

  public abstract setItems(list: T[]);

  public abstract getItems(): T[];

  public abstract buildFilterForm(): FormGroup;

  // -------------------------------
  // On Init.
  // -------------------------------


  public ngOnInit() {

    this.beforeOnInit().subscribe(() => {
      // può creare una nuova entity
      this.setCanCreate();

      // Le breadcrumps devono essere generate subito al primo disegno della pagina.
      this.breadcrumbs = this.customBreadcrumbs() ? this.customBreadcrumbs() :
        new Breadcrumbs().withModule(this.service.getModule()).withRoute(this.service.getRoute()).withList(true);

      // Inizializzo il numero della pagina selezionata (0 se è la prima esecuzione)
      this.initializePage();

      // Costruisco la filterForm
      this.filterForm = this.buildFilterForm();

      // Sottoscrivo la modifica dei valori in filterForm
      this.filterForm.valueChanges.pipe(
        debounceTime(100),
        switchMap(id =>  {
          this.initializePage();
          return this.executePageable();
        })
      ).subscribe(
        (pageResult: Page<T>) => {
          this.pageableResult(pageResult);
        }
      );

      // Se ho uno stato precedente modifico la form (parte la sottoscrizione precedente) oppure eseguo la
      // filterFormOnChange per il primo caricamento.
      //if (this.navigationService.getStatus(this.service.getRoute())) {
      //this.filterForm.setValue(this.navigationService.getStatus(this.service.getRoute()));
      //}
      this.filterFormOnChange();

      // Metto a disposizione un observable per caricare le filterForm options. Una volta ottenute
      // Chiamo il change detector.
      this.subscription = this.filterFormFetchOptions().subscribe(
        () => {
          this.changeDetector.detectChanges();
        }
      );
    });
  }

  private executePageable(): Observable<Page<T>> {
    this.initialized = true;
    this.loading = true;
    setTimeout(() => {
      if (this.changeDetector && !(this.changeDetector as ViewRef).destroyed) {
        this.changeDetector.detectChanges();
      }
    });
    return this.service.getPageable(
      this.navigationService.getPage(this.service.getRoute()), 
      this.filterFormValue()
    );
  }

  private pageableResult(pageResult: Page<T>) {
    this.loading = false;
    this.setItems(pageResult.items);
    this.count = pageResult.count;
    if (!this.initialized) {
      this.initialized = true;
    }
    setTimeout(() => {
      if (this.changeDetector && !(this.changeDetector as ViewRef).destroyed) {
        this.changeDetector.detectChanges();
      }
    });  
  }

  /**
   * Operazioni asincrone prima di caricare il component (ex. se devo effettuare delle get al server).
   */
  public beforeOnInit(): Observable<any> {
    return of(null);
  }

  public customBreadcrumbs() {
    return null;
  }

  private loadList() {
    this.filterForm.updateValueAndValidity({ onlySelf: false, emitEvent: true })
  }

  // -------------------------------
  // Gestione della pagina
  // -------------------------------

  private initializePage() {
    this.navigationService.setPage(this.service.getRoute(), 0);
  }

  public getPage() {
    return this.navigationService.getPage(this.service.getRoute());
  }

  /**
   * Scroll infinito: la pagina successiva viene accodata a quelle già caricate; ogni altra pagina
   * (es. dopo un cambio di filtro) sostituisce l'elenco.
   */
  public onChangePage(page: number) {
    if (page === this.getPage() + 1) {
      this.loadMoreItems();
      return;
    }
    this.navigationService.setPage(this.service.getRoute(), page);
    this.executePageable().subscribe((pageResult: Page<T>) => {
      this.pageableResult(pageResult);
    });
  }

  /** Ci sono altri elementi da caricare con lo scroll infinito. */
  public hasMoreItems(): boolean {
    return (this.getItems() || []).length < this.count;
  }

  // -------------------------------
  // Delete event.
  // -------------------------------

  public onDelete(id: number) {
    this.service.delete(id).subscribe(
      (response) => {
        this.loadList();
      }
    );
  }

  // -------------------------------
  // Gestione della filterForm
  // -------------------------------

  /**
   * Quando voglio eseguire delle fetch per popolare le select.
   * @returns {Observable<any>}
   */
  public filterFormFetchOptions(): Observable<any> {
    return observableOf(null);
  }

  /**
   * Hook da utilizzare quando vi sono delle dipendenze fra campi della form.
   * ex. se cambia un campo devo modificarne un altro.
   */
  public filterFormOnChangeHook() {}

  /**
   * Quando alcuni valori della form hanno bisogno di modifiche prima di essere utilizzati dalla richiesta.
   * @returns {any}
   */
  public filterFormValue() {
    return this.filterForm.value;
  }

  /**
   * Metodo richiamato per ricaricare gli items, da richiamare ogni volta che cambia qualcosa (filtro o pagina)
   */
  private filterFormOnChange() {
    this.filterFormOnChangeHook();
    this.navigationService.setStatus(this.service.getRoute(), this.filterForm.value);
    this.loadList();
  }

  // -------------------------------
  // Can Create
  // -------------------------------

  public setCanCreate() {
    this.service.pCheckCreate().subscribe((result => {
      this.canCreate = result;
    }));
  }

  // -------------------------------
  // Gestione delle Breadcrumbs
  // -------------------------------

  /**
   * Breadcrumbs.
   * @returns {Breadcrumbs}
   */
  public getBreadcrumbs(): Breadcrumbs {
    return this.breadcrumbs;
  }

  // -------------------------------
  // Styles
  // -------------------------------

  public listItemClasses() {
    return {
      'list-group-item': true,
      'list-group-item-action': true,
      'pt-0': true,
      'pb-0': true
    };
  }

  public loadingMore = false;

  loadMoreItems() {
    if (this.loadingMore || this.loading || !this.hasMoreItems()) {
      return;
    }
    this.loadingMore = true;
    const page = this.navigationService.getPage(this.service.getRoute()) + 1;
    this.service.getPageable(page, this.filterFormValue())
      .subscribe({
        next: (pageResult: Page<T>) => {
          this.navigationService.setPage(this.service.getRoute(), page);
          this.loadingMore = false;
          this.setItems(this.getItems().concat(pageResult.items));
          this.count = pageResult.count;
          this.initialized = true;
          this.detectChanges();
        },
        error: () => {
          this.loadingMore = false;
          this.detectChanges();
        }
      });
  }

  private detectChanges() {
    if (this.changeDetector && !(this.changeDetector as ViewRef).destroyed) {
      this.changeDetector.detectChanges();
    }
  }

  onTermChanged(event: any, field: string) {
    if (event) {
      this.filterForm.value[field] = event.object.text;
    } else {
      this.filterForm.value[field] = '';
    }
    this.navigationService.setPage(this.service.getRoute(), 0);
    this.service.getPageable(
      this.navigationService.getPage(this.service.getRoute()), 
      this.filterFormValue())
      .subscribe((pageResult: Page<T>) => {
        this.loading = false;
        this.setItems(pageResult.items);
        this.count = pageResult.count;
        if (!this.initialized) {
          this.initialized = true;
        }
        this.changeDetector.detectChanges();
      });
  }

  onSearchShow(field: string) {
    this.searching = !this.searching;
    if (!this.searching) {
      this.onTermChanged(undefined, field);
    }
  }

  routerLink(link: string) {
    this.service.navigate([link], this.route);
  }
  
  public onItemTap(item: T) {
    this.service.navigate(['show/' + item.getId()], this.route);
  }

  getCsv(url?: string, async?: boolean): void {
    this.loadingCsv = true;
    this.changeDetector.detectChanges();
    let filter = this.filterFormValue();
    filter.async = async;
    this.service.getCsv(filter, url, async).subscribe((result: any) => {
        this.loadingCsv = false;
        this.changeDetector.detectChanges();
        if (async) {
          this.apiMessageService.sendMessage(MessageType.SUCCESS,  'Estrazione accodata con successo, al completamento verrà inviata una email con il file allegato.');
        } else {
          saveAs(result, this.service.getRoute() + '.csv');     
        }
      }
    );
  }

  // -------------------------------
  // On Destroy.
  // -------------------------------

  public ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
