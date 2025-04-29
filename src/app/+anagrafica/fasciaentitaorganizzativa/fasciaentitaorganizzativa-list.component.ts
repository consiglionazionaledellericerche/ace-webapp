import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {CommonListComponent} from '../../common/controller/common-list.component';
import {ActivatedRoute} from '@angular/router';
import {FormControl, FormGroup} from '@angular/forms';
import {FasciaEntitaOrganizzativa} from './fasciaentitaorganizzativa.model';
import {FasciaEntitaOrganizzativaService} from './fasciaentitaorganizzativa.service';
import {Select2Template} from '../../common/template/select2-template';
import {JsonBaseBuilder} from '../../common/builder/json-base-builder';
import {NavigationService} from '../../core/navigation.service';
import {FasciaService} from '../../+configurazione/fascia/fascia.service';
import {EntitaOrganizzativaService} from '../entitaorganizzativa/entitaorganizzativa.service';
import {Fascia} from '../../+configurazione/fascia/fascia.model';
import {switchMap} from 'rxjs/operators';
import {Observable, of} from 'rxjs';
import { ApiMessageService } from '../../core/api-message.service';

@Component({
    selector: 'app-fasciaentitaorganizzativa',
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './fasciaentitaorganizzativa-list.component.html',
    standalone: false
})
export class FasciaEntitaOrganizzativaListComponent extends CommonListComponent<FasciaEntitaOrganizzativa> implements OnInit {

  public items: FasciaEntitaOrganizzativa[] = [];
  public fasce: Fascia[];


  public entitaOrganizzativaSelect2 = Select2Template.entitaOrganizzativa;
  public entitaOrganizzativaBuilder = JsonBaseBuilder.jsonToEntitaOrganizzativa;
  public fasciaSelect2 = Select2Template.persona;
  public fasciaBuilder = JsonBaseBuilder.jsonToFascia;

  public constructor(public service: FasciaEntitaOrganizzativaService,
                     protected entitaOrganizzativaService: EntitaOrganizzativaService,
                     protected fasciaService: FasciaService,
                     protected route: ActivatedRoute,
                     protected changeDetector: ChangeDetectorRef,
                     protected navigationService: NavigationService,
                     protected apiMessageService: ApiMessageService) {
    super(service, route, changeDetector, navigationService, apiMessageService);
  }

  public setItems(items: FasciaEntitaOrganizzativa[]) {
    this.items = items;
  }

  public getItems(): FasciaEntitaOrganizzativa[] {
    return this.items;
  }

  public isFilterPresent(): Boolean {
    let filter = this.filterFormValue();
    return filter.fascia || filter.entitaorganizzativa;
  }

  public buildFilterForm(): FormGroup {
    return new FormGroup({
      fascia: new FormControl(null),
      entitaorganizzativa: new FormControl(null),
      data: new FormControl(new Date()),
    });
  }

  public beforeOnInit(): Observable<any> {
    return this.fasciaService.getAll().pipe(switchMap((result) => {
      this.fasce = result;
      return of(null);
    }));
  }
}
