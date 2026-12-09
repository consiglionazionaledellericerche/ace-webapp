import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {Persona} from './persona.model';
import {PersonaService} from './persona.service';
import {TipoContratto} from './tipocontratto.enum';
import {TipoDipendente} from './tipodipendente.enum';
import {ActivatedRoute} from '@angular/router';
import {FormControl, FormGroup} from '@angular/forms';
import {NavigationService} from '../../core/navigation.service';
import {EntitaOrganizzativaService} from '../entitaorganizzativa/entitaorganizzativa.service';
import {JsonBaseBuilder} from '../../common/builder/json-base-builder';
import {Select2Template} from '../../common/template/select2-template';
import {EntitaOrganizzativa} from '../entitaorganizzativa/entitaorganizzativa.model';
import {Observable, of} from 'rxjs';
import {switchMap} from 'rxjs/operators';
import {GerarchiaTreeComponent} from '../gerarchia-tree/gerarchia-tree.component';
import {ConfigService} from '../../core/config.service';
import { HttpClient } from '@angular/common/http';
import {ApiMessageService} from '../../core/api-message.service';
import { CommonListComponent } from '../../common/controller/common-list.component';
import { CommonListCsvInterface } from '../../common/controller/common-csv-list.interface';

@Component({
    selector: 'app-persona',
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './persona-list.component.html',
    standalone: false
})
export class PersonaListComponent extends CommonListComponent<Persona> implements OnInit, CommonListCsvInterface<Persona> { 

  public entitaOrganizzativaBuilder = JsonBaseBuilder.jsonToEntitaOrganizzativa;
  public entitaOrganizzativaSelect2 = Select2Template.entitaOrganizzativa;

  public items: Persona[] = [];

  public back;

  public entorgGerarchiaSearch: EntitaOrganizzativa;
  public entorgGerarchiaSearchId: number;
  public dataRif: Date;
  public tipiContratto = TipoContratto.values();
  public dipendente = TipoDipendente.values();
  
  public constructor(public service: PersonaService,
                     protected route: ActivatedRoute,
                     protected changeDetector: ChangeDetectorRef,
                     protected entitaOrganizzativaService: EntitaOrganizzativaService,
                     protected navigationService: NavigationService,
                     protected configService: ConfigService,
                     protected httpClient: HttpClient,
                     protected apiMessageService: ApiMessageService) {
    super(service, route, changeDetector, navigationService, apiMessageService);
  }

  public beforeOnInit(): Observable<any> {
    this.route.queryParams.subscribe((queryParams) => {
      this.entorgGerarchiaSearchId = queryParams['entorgGerarchiaSearchId'];
      this.dataRif = queryParams['dataRif'] ? new Date(queryParams['dataRif']) : new Date();
      this.back = queryParams['back'];
    });
    if (this.entorgGerarchiaSearchId) {
      return this.entitaOrganizzativaService.getById(this.entorgGerarchiaSearchId).pipe(switchMap((entity) => {
        this.entorgGerarchiaSearch = entity;
        this.navigationService.resetStatus(this.service.getRoute());
        return of(null);
      }));
    } else {
      return of(null);
    }
  }

  public setItems(items: Persona[]) {
    this.items = items;
  }

  public getItems(): Persona[] {
    return this.items;
  }

  public buildFilterForm(): FormGroup {
    return new FormGroup({
      term: new FormControl(''),
      entitaorganizzativa: new FormControl(this.entorgGerarchiaSearch),
      data: new FormControl(this.dataRif),
      tipocontratto: new FormControl(''),
      dipendente: new FormControl('')
    });
  }

  public getBack(): String {
    const backRoute = this.showBackRoute() ? this.showBackRoute() : '../..';
    return backRoute;
  }
  
  public showBackRoute() {
    return '/anagrafica/gerarchia-tree';
  }

  public showBackFragment() {
    return GerarchiaTreeComponent.handleBackFragment(this.back, this.entorgGerarchiaSearch);
  }

  /** filtri secondari impostati (per il contatore del pulsante "Filtri" su smartphone) */
  filtriAttivi(): number {
    if (!this.filterForm) {
      return 0;
    }
    return ['entitaorganizzativa', 'dipendente', 'tipocontratto']
      .filter(nome => {
        const valore = this.filterForm.controls[nome]?.value;
        return valore !== null && valore !== undefined && valore !== '';
      }).length;
  }

  iniziali(persona): string {
    const iniziale = (testo: string) => (testo || '').trim().charAt(0).toUpperCase();
    return (iniziale(persona.cognome) + iniziale(persona.nome)) || '?';
  }

  getFilterFormValueData() {
    return this.filterForm.value.data;
 }
}
