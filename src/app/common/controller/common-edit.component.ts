
import {of as observableOf, Observable} from 'rxjs';
import {ButtonBackComponent} from '../../shared/tags/buttons/button-back.component';

import {map, switchMap} from 'rxjs/operators';
import {ActivatedRoute, Router} from '@angular/router';
import {FormControl, FormGroup} from '@angular/forms';
import {CommonService} from './common.service';
import {Base} from '../model/base.model';
import {SpringError} from '../model/spring-error.model';
import {ValidationHelper} from '../validation/validation-helper';
import { OnInit, Directive } from '@angular/core';
import {Breadcrumbs} from '../model/breadcrumbs.model';
import {CommonAttributoValoreService} from './common-attributo-valore.service';
import {Attributo} from '../model/attributo.model';
import {AttributoValore} from '../model/attributovalore.model';

@Directive()
export abstract class CommonEditComponent<T extends Base> implements OnInit {

  public entity: T;

  public attributiForm: FormGroup;
  public attributi: Attributo[];
  public attributiMap: Map<string, Attributo>;
  public valoriAttributiMap: Map<string, AttributoValore>;

  public isModal: boolean=false;
  private modalRef;

  public form: FormGroup;

  //variabili per conoscere l'operazione eseguita
  public operazioneSuccess: String;

  public breadcrumbs;

  public constructor(protected service: CommonService<T>, protected router: Router, protected route: ActivatedRoute) {}

  public ngOnInit() {

    this.route.params.subscribe((params) => {
      this.route.queryParams.subscribe( (queryParams) => {
        this.parseQueryParams(queryParams);
        if (this.entity && this.isModal) {
          //se viene chiamata come modale e l'entità è impostata
          this.completeEntityFetch().subscribe( () => {
            this.beforeFormCreation().subscribe(() => {
              this.initAttributi().subscribe(() => {
                this.buildUpdateForm(this.entity.getId(), this.entity);
              });
            });
          });
        } else {
          const id = params['id'];
          if (id) {
            this.service.getById(id).subscribe(
              (entity: T) => {
                this.setEntity(entity);
                this.completeEntityFetch().subscribe( () => {
                  this.beforeFormCreation().subscribe(() => {
                    this.initAttributi().subscribe(() => {
                      this.buildUpdateForm(id, entity);
                    });
                  });
                });
              }
            );
          } else {
            this.beforeFormCreation().subscribe(() => {
              this.initAttributi().subscribe(() => {
                this.buildCreateForm();
              });
            });
          }
        }
      });
    });

    this.setBreadcrums();
  }

  public abstract setEntity(entity: T);

  public abstract buildUpdateForm(id: number, entity: T);

  public abstract buildCreateForm();

  public abstract buildInstance(): T;

  public setBreadcrums() {
    this.breadcrumbs =  new Breadcrumbs().withModule(this.service.getModule()).withRoute(this.service.getRoute())
      .withList().withEdit(true);
  }

  /**
   * Utile quando il fetch della entity da modificare richiede altre chiamate asincrone.
   * @returns {Observable<any>}
   */
  public completeEntityFetch(): Observable<any> {
    return observableOf(null);
  }

  public beforeFormCreation(): Observable<any> {
    return observableOf(null);
  }

  public isEdit() {
    return this.form && this.form.value.id;
  }

  public isCreate() {
    return !this.isEdit();
  }

  public getBack(): String {
    // debugger;
    if (this.isCreate()) {
      return '..';
    }
    const backRoute = this.editBackRoute() ? this.editBackRoute() : '../..';
    return backRoute;
  }

  /**
   * Handler del submit form save.
   * Se la form è in uno stato valid chiama il metodo save del servizio, passando una entity costruita.
   * In caso di errore aggiunge alla form gli eventuali altri errori provenienti dalla risposta spring.
   */
  public onSubmit() {

    if (this.form.valid) {

      let entity = this.buildInstance();

      this.saveCall(entity).subscribe((saveValue) => {
          entity = saveValue;
          this.operazioneSuccess = "EDIT";
          this.submitAttributiForm(entity.getId()).subscribe(
            // success
            (attributeValue) => {
              console.log('Gli attributi value sono ' + attributeValue)
              this.onSuccess(saveValue);
            });
        },
        // error
        (springError: SpringError) => {
          ValidationHelper.formAddErrors(this.form, springError);
        });
    }
  }

  public onSave(modalRef) {
    this.modalRef = modalRef
    this.onSubmit();
  }

  /**
   * Utile quando voglio chiamare un metodo particolare per effettuare save.
   * @returns {Observable<any>}
   */
  public saveCall(entity): Observable<any> {
    return this.service.save(entity);
  }

  public onDelete(modalRef) {
    this.modalRef = modalRef;

    const crudFragment = this.crudBackFragment() ? this.crudBackFragment() : null;
    const extras = { relativeTo: this.route};

    if (crudFragment) 
      extras['queryParams'] = crudFragment;

      this.service.delete(this.form.value.id).subscribe(() => {
        this.operazioneSuccess = "DELETE";
        if (!this.isModal && this.tornaAReturnUrl()) {
          return;
        }
        if (!this.isModal) {
          this.router.navigate(['../..'], extras);
        } else if (this.modalRef) {
          this.modalRef.hide();
        }
      },
    );
  }

  /**
   * Pagina aperta con ?returnUrl=/percorso (es. dal cruscotto): dopo salvataggio o cancellazione si torna lì.
   * Solo percorsi interni all'applicazione.
   */
  protected tornaAReturnUrl(): boolean {
    const returnUrl = ButtonBackComponent.percorsoInterno(this.route?.snapshot?.queryParamMap.get('returnUrl'));
    if (!returnUrl) {
      return false;
    }
    this.router.navigateByUrl(returnUrl);
    return true;
  }

  public onSuccess(value) {
    if (!this.isModal && this.tornaAReturnUrl()) {
      return;
    }
    if (!this.isModal) {
      const crudRoute = this.crudBackRoute() ? this.crudBackRoute() : '../show/' + value.getId();
      const editRoute = this.editBackRoute() ? this.editBackRoute() : '../' + crudRoute;

      const crudFragment = this.crudBackFragment() ? this.crudBackFragment() : null;
      const editFragment = this.editBackFragment() ? this.editBackFragment() : null;
      const extras = { relativeTo: this.route};

      if (crudFragment) 
        extras['queryParams'] = crudFragment;
      else if (editFragment)
        extras['queryParams'] = {'ref': editFragment};

      if (this.isEdit()) {
        return this.router.navigate([editRoute], extras);
      }

      if (this.isCreate()) {
        return this.router.navigate([crudRoute], extras);
      }
    } else if (this.modalRef) {
      this.entity = value;
      this.modalRef.hide();
    }
  }

  public crudBackRoute(): string { return null; }

  public editBackRoute(): string { return null; }

  public crudBackFragment(): {} { return null; }

  public editBackFragment(): string { return null; }

  public parseQueryParams(params) {}

  public getBreadcrumbs(): Breadcrumbs {
    return this.breadcrumbs;
  }

  public isEntityFetched(): boolean {
    return this.entity ? true : false;
  }

  public isLoaded(): boolean {
    return this.form && (this.isCreate() || this.isEntityFetched());
  }

  // -------------------------------
  // Parte degli attributi dinamici
  // -------------------------------

  public hasAttributes(): boolean {
    return false;
  }

  public getAttributoService(): CommonService<any> {
    return null;
  }

  public getAttributoValoreService(): CommonAttributoValoreService<any> {
    return null;
  }

  public initAttributi(): Observable<any> {
    if (!this.hasAttributes()) {
      return observableOf(null);
    }

    return this.getAttributoService().getAll().pipe(switchMap((attributi) => {
      this.attributi = attributi;
      this.attributiMap = new Map<string, Attributo>();
      attributi.forEach(attributo => {
        this.attributiMap.set(attributo.name, attributo);
      });
      if (this.entity) {
        return this.getAttributoValoreService().byTarget(this.entity.getId()).pipe(map((valori) => {
          this.valoriAttributiMap = new Map<string, AttributoValore>();
          if (valori) {
            valori.forEach(valore => {
              this.valoriAttributiMap.set(valore.attributo.nome, valore);
            });
          }
          this.configureAttributiForm();
        }));
      } else {
        this.configureAttributiForm();
        return observableOf(null);
      }
    }));
  }

  private configureAttributiForm() {

    const form = new FormGroup({});

    this.attributi.forEach(attributo => {

      // se esite già un valore in valoriAttributi popolarlo
      let value = null;
      if (this.entity) {
        const attributoValore = this.valoriAttributiMap.get(attributo.nome);
        if (attributoValore && attributoValore.valore) {
          value = attributoValore.valore;
        }
      }
      form.addControl(attributo.nome, new FormControl(value));
    });
    this.attributiForm = form;
  }

  public submitAttributiForm(id: number): Observable<any> {
    if (this.hasAttributes()) {

      const toSave = [];

      // calcolare tutte le post da eseguire (create o update)
      this.attributi.forEach(attributo => {

        const value = this.attributiForm.value[attributo.nome];

        // la logica è inviare al server i valori senza l'id. Se il valore esisteva sarà il server ad occuparsi
        // di aggiornare il precedente. Tutti i campi devono essere mandati ogni volta.
        // se è popolato ed esisteva faccio la update (anche se non è cambiato, concurrence safe).
        toSave.push({
          'target': id,
          'attributo': attributo.getId(),
          'valore': value
        });
      });

      return this.getAttributoValoreService().set(toSave);

    }
    return observableOf(null);
  }


}
