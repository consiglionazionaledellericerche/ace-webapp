import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {CommonListComponent} from '../../common/controller/common-list.component';
import {ActivatedRoute} from '@angular/router';
import {FormControl, FormGroup} from '@angular/forms';
import {RuoloUtente} from './ruoloutente.model';
import {RuoloUtenteService} from './ruoloutente.service';
import {Ruolo} from '../ruolo/ruolo.model';
import {RuoloService} from '../ruolo/ruolo.service';
import {Select2Template} from '../../common/template/select2-template';
import {EntitaOrganizzativaService} from '../../+anagrafica/entitaorganizzativa/entitaorganizzativa.service';
import {JsonBaseBuilder} from '../../common/builder/json-base-builder';
import {NavigationService} from '../../core/navigation.service';
import {Observable} from 'rxjs';
import { map } from 'rxjs/operators';
import { ApiMessageService } from '../../core/api-message.service';

@Component({
    selector: 'app-ruoloutente',
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './ruoloutente-list.component.html',
    standalone: false
})
export class RuoloUtenteListComponent extends CommonListComponent<RuoloUtente> implements OnInit {

  public entitaOrganizzativaBuilder = JsonBaseBuilder.jsonToEntitaOrganizzativa;
  public entitaOrganizzativaSelect2 = Select2Template.entitaOrganizzativa;

  public items: RuoloUtente[] = [];
  public ruoli: Ruolo[];

  public constructor(public service: RuoloUtenteService,
                     protected ruoloService: RuoloService,
                     protected entitaOrganizzativaService: EntitaOrganizzativaService,
                     protected route: ActivatedRoute,
                     protected changeDetector: ChangeDetectorRef,
                     protected navigationService: NavigationService,
                     protected apiMessageService: ApiMessageService) {
    super(service, route, changeDetector, navigationService, apiMessageService);
    this.ruoloService.getAll().subscribe((items) => {
      this.ruoli = items;
    });
  }

  public setItems(items: RuoloUtente[]) {
    this.items = items;
  }

  public getItems(): RuoloUtente[] {
    return this.items;
  }

  public buildFilterForm(): FormGroup {
    return new FormGroup({
      ruolo: new FormControl(null),
      persona: new FormControl(null),
      entitaorganizzativa: new FormControl(null),
      includiSottostrutture: new FormControl(false),
      data: new FormControl(new Date()),
      fromGerarchia: new FormControl(false)
    });
  }

  filterFormFetchOptions(): Observable<any> {
    return this.ruoloService.getAll().pipe(map((items) => {
      this.ruoli = items;
    }));
  }

}
