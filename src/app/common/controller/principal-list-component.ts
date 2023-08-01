
import { Observable, of } from 'rxjs';
import {debounceTime, switchMap, map} from 'rxjs/operators';

import {ActivatedRoute} from '@angular/router';
import { ChangeDetectorRef, OnDestroy, OnInit, ViewRef, Directive } from '@angular/core';
import {FormGroup} from '@angular/forms';
import {Breadcrumbs} from '../model/breadcrumbs.model';

import {NavigationService} from '../../core/navigation.service';
import { ApiMessageService } from '../../core/api-message.service';
import { PrincipalService } from './principal.service';

/**
 * Component utilizzato per gestire una mappa che ha come model una lista di oggetti generici
 * Differente da common-list-component che ha come model una lista di oggetti di tipo Base
 */
@Directive()
export abstract class PrincipalListComponent<T extends any> implements OnInit {

  public breadcrumbs;

  public subscription;

  public initialized;

  public filterForm: FormGroup;

  // -------------------------------
  // Costruttore
  // -------------------------------

  public constructor(protected service: PrincipalService<T>,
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

  public abstract loadItems(): Observable<any>;

  // -------------------------------
  // On Init.
  // -------------------------------


  public ngOnInit() {
    this.beforeOnInit().subscribe(() => {
      // Le breadcrumps devono essere generate subito al primo disegno della pagina.
      this.breadcrumbs = this.customBreadcrumbs() ? this.customBreadcrumbs() :
        new Breadcrumbs().withModule(this.service.getModule()).withRoute(this.service.getRoute()).withList(true);

      // Costruisco la filterForm
      this.filterForm = this.buildFilterForm();

      // Sottoscrivo la modifica dei valori in filterForm
      this.filterForm.valueChanges.pipe(
              debounceTime(100),
              switchMap(id =>  {
                return this.executePageable();
              })
            ).subscribe(
              (result: any) => {
                setTimeout(() => {
                  if (this.changeDetector && !(this.changeDetector as ViewRef).destroyed) {
                    this.changeDetector.detectChanges();
                  }
                });
              }
            );

      this.changeDetector.detectChanges();
    });
  }

  private executePageable(): Observable<any> {
    this.initialized = true;
    setTimeout(() => {
      if (this.changeDetector && !(this.changeDetector as ViewRef).destroyed) {
        this.changeDetector.detectChanges();
      }
    });
    return this.loadItems();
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


}
