
import {map} from 'rxjs/operators';
import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {EntitaOrganizzativa} from './entitaorganizzativa.model';
import {EntitaOrganizzativaService} from './entitaorganizzativa.service';
import {ActivatedRoute} from '@angular/router';
import {FormControl, FormGroup} from '@angular/forms';
import {TipoEntitaOrganizzativa} from '../../+configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.model';
import {TipoEntitaOrganizzativaService} from '../../+configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.service';
import {Helpers} from '../../common/helpers/helpers';
import {NavigationService} from '../../core/navigation.service';
import {Observable} from 'rxjs';
import {TipoGerarchia } from '../../+configurazione/tipogerarchia/tipogerarchia.model';
import {TipoGerarchiaService } from '../../+configurazione/tipogerarchia/tipogerarchia.service';
import {ConfigService} from '../../core/config.service';
import { HttpClient } from '@angular/common/http';
import {ApiMessageService} from '../../core/api-message.service';
import { CommonListComponent } from '../../common/controller/common-list.component';
import { CommonListCsvInterface } from '../../common/controller/common-csv-list.interface';

@Component({
    selector: 'app-entitaorganizzativa',
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './entitaorganizzativa-list.component.html',
    standalone: false
})
export class EntitaOrganizzativaListComponent extends CommonListComponent<EntitaOrganizzativa> implements OnInit, CommonListCsvInterface<EntitaOrganizzativa> {

  public items: EntitaOrganizzativa[] = [];

  public tipientitaorganizzativa: TipoEntitaOrganizzativa[];

  public tipigerarchia: TipoGerarchia[];

  public dataRif = new Date();

  public constructor(public service: EntitaOrganizzativaService,
                     private tipoService: TipoEntitaOrganizzativaService,
                     private tipoGerarchiaService: TipoGerarchiaService,
                     protected route: ActivatedRoute,
                     protected changeDetector: ChangeDetectorRef,
                     protected navigationService: NavigationService,
                     protected configService: ConfigService,
                     protected httpClient: HttpClient,
                     protected apiMessageService: ApiMessageService) {
    super(service, route, changeDetector, navigationService, apiMessageService);
  }

  public setItems(items: EntitaOrganizzativa[]) {
    this.items = items;
  }

  public getItems(): EntitaOrganizzativa[] {
    return this.items;
  }

  public buildFilterForm(): FormGroup {
    const fg = new FormGroup({
      term: new FormControl(''),
      data: new FormControl(new Date()),
      tipo: new FormControl(null),
      tipoGerarchia: new FormControl(null)
    });
    return fg;
  }

  /**
   * Quando cambia il valore della data devo scaricare i nuovi tipi attivi.
   */
  public filterFormOnChangeHook() {
    this.dataRif = this.filterForm.value.data;
    this.tipoService.forSelect({'data': this.dataRif}).subscribe((items) => {
      this.tipientitaorganizzativa = items;
    });
    this.tipoGerarchiaService.forSelect({'data': this.dataRif}).pipe(map((items) => {
      this.tipigerarchia = items;
    }));
  }

  /**
   * Se ho selezionato un tipo non attivo alla data non devo inviarlo.
   */
  filterFormValue() {
    if (!this.filterForm.value.tipo || this.filterForm.value.tipo.belongToPeriod(this.dataRif)) {
      return this.filterForm.value;
    }
    const value = this.filterForm.value;
    value['tipo'] = null;
    return value;
  }

  /**
   * Inizializzo i valori sync delle select.
   * @returns {Observable<any>}
   */
  filterFormFetchOptions(): Observable<any> {
    return this.tipoService.forSelect({'data': this.dataRif}).pipe(map((items) => {
      this.tipientitaorganizzativa = items;
    })) && this.tipoGerarchiaService.forSelect({'data': this.dataRif}).pipe(map((items) => {
      this.tipigerarchia = items;
    }));
  }

  getDataRif() {
     return Helpers.formatDate(this.dataRif);
  }
}
