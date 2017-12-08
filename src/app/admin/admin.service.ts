import {Injectable} from '@angular/core';
import {HttpClient, HttpErrorResponse, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs/Observable';
import 'rxjs/add/observable/of';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';

import {EntitaOrganizzativa} from './entita-organizzative/entitaorganizzative.model';
import {TipoGerarchia} from './entita-organizzative/gerarchia/tipogerarchia.model';

import {TreeView} from 'ng-treeview';
import {environment} from '../../environments/environment';
import {ApiMessageService, MessageType} from '../core/api-message.service';
import {TreeViewNodeAce} from './modules/ng-treeview/tree-view-node-ace.model';
import {Ruolo} from './ruoli/ruolo.model';
import {ResponseError} from '../shared/model/rest-error.model';

@Injectable()
export class AdminService {

    // Urls
    static URL_ENTITA_ORGANIZZATIVE = environment.zuul_uri + '/api/ace/v1/entitaorganizzativa';
    static URL_GERARCHIA = environment.zuul_uri + '/api/ace/v1/entitaorganizzativa/tree';
    static URL_TIPI_GERARCHIE = environment.zuul_uri + '/api/ace/v1/tipogerarchia/list';
    static URL_RUOLI = environment.zuul_uri + '/api/ace/v1/ruoli';

    // Data
    private entitaOrganizzative: EntitaOrganizzativa[] = null;

    public constructor(private httpClient: HttpClient, private apiMessageService: ApiMessageService) {}

    static formatDate(date) {
        return date.getUTCFullYear() + '-' + date.getUTCMonth() + '-' + date.getUTCDate();
    }

    /**
     * Trasformazione da dto a gerarchia utilizzata nel tree-view.
     * @param item
     * @param level
     * @param focusedId
     * @returns {TreeViewNode}
     */
    public static buildForEntitaorganizzativa(item, level, focusedId): TreeViewNodeAce {

        const node = new TreeViewNodeAce();

        node.setId(item.entitaOrganizzativa.id);

        node.code1 = item.entitaOrganizzativa.cdsuo;

        // la descripion dipende da che livello sono
        if (level === 0 || level === 1) {
            node.title = item.entitaOrganizzativa.sigla;
            node.description = item.entitaOrganizzativa.denominazione;
        } else {
            node.description = item.entitaOrganizzativa.denominazionebreve;
            node.code2 = item.entitaOrganizzativa.idnsip;
        }

        node.date1 = item.entitaOrganizzativa.iniziovalidita;
        node.date2 = item.entitaOrganizzativa.finevalidita;

        node.setChildren(item.children.map( child =>
            AdminService.buildForEntitaorganizzativa(child, level + 1, focusedId)));

        node.setShowRoute('/admin/entitaorganizzative/show/' + item.entitaOrganizzativa.id);
        node.setEditRoute('/admin/entitaorganizzative/edit/' + item.entitaOrganizzativa.id);

        node.setFiltered(true);

        node.getChildren().forEach( child => {
            if (child.isExpanded()) {
                node.setExpanded(true);
            }
        })

        if (focusedId === node.getId()) {
            node.setExpanded(true);
        }

        return node;
    }

    /**
     * Le entità organizzative.
     * @param force forza lo scarico dei valori eventualmente in cache.
     * @returns {any}
     */
    public getEntitaOrganizzative(force: Boolean = false): Observable<EntitaOrganizzativa[]> {

        if (this.entitaOrganizzative != null && !force) {
            return Observable.of(this.entitaOrganizzative);
        }

        this.apiMessageService.onLoad.next(true);
        return this.httpClient.get<EntitaOrganizzativa[]>(AdminService.URL_ENTITA_ORGANIZZATIVE).map(
            (entitaorganizzative) => {
                // this.entitaOrganizzative = entita-organizzative;
                this.apiMessageService.sendMessage(MessageType.SUCCESS, 'Dati ricevuti correttamente');
                this.apiMessageService.onLoad.next(false);
                // return this.entitaOrganizzative;
                return entitaorganizzative;
            }
        ).catch( (error: HttpErrorResponse) => {
            this.apiMessageService.onLoad.next(false);
            return Observable.of(this.entitaOrganizzative);
        });

    }

    /**
     * Entita organizzativa.
     * @param {number} id
     * @returns {Observable<EntitaOrganizzativa>}
     */
    public getEntitaOrganizzativa(id: number): Observable<EntitaOrganizzativa> {

        this.apiMessageService.onLoad.next(true);
        return this.httpClient.get<EntitaOrganizzativa>(AdminService.URL_ENTITA_ORGANIZZATIVE + '/' + id).map(
            (entitaorganizzativa) => {
                this.apiMessageService.sendMessage(MessageType.SUCCESS, 'Dati ricevuti correttamente');
                this.apiMessageService.onLoad.next(false);
                return entitaorganizzativa;
            }
        );
        //   .catch( (error: HttpErrorResponse) => {
        //     this.apiMessageService.onLoad.next(false);
        //     // se decido di cachare posso restituire la copia cachata
        // });

    }

    /**
     * La gerarchia delle entità organizzative. Più che un albero è una foresta!.
     * @param tipoGerarchiaId
     * @param forcenpm
     * @param id
     * @returns {Observable<R|T>}
     */
    public getTree(tipoGerarchiaId: number, dataRif: Date, force: Boolean = false, selectedId): Observable<TreeView> {
        let params = new HttpParams();
        if (tipoGerarchiaId) {
            params = new HttpParams().set('tipo', tipoGerarchiaId + '').set('dateRif', AdminService.formatDate(dataRif));
        }

        this.apiMessageService.onLoad.next(true);
        return this.httpClient.get<Node[]>(AdminService.URL_GERARCHIA, { params: params })
            .map( (rootsDto) => {
                this.apiMessageService.sendMessage(MessageType.SUCCESS, 'Dati ricevuti correttamente');
                this.apiMessageService.onLoad.next(false);
                return rootsDto;
            })
            .map( (rootsDto) => {
                const tree = new TreeView();
                tree.withNodes(rootsDto.map(root => AdminService.buildForEntitaorganizzativa(root, 0, selectedId)));
                return tree;
            });
            // .catch( (error: HttpErrorResponse) => {
            // this.apiMessageService.onLoad.next(false);
            // // return Observable.of([]);
            // });

    }

    /**
     * I tipi gerarchia.
     * @returns {Observable<R>}
     */
    public getTipiGerarchia(): Observable<TipoGerarchia[]> {
        return this.httpClient.get<TipoGerarchia[]>(AdminService.URL_TIPI_GERARCHIE).map(
            (tipigerarchia) => {
                return tipigerarchia;
            }
        );
    }

  /**
   * Ruoli.
   * @returns {any}
   */
  public getRuoli(): Observable<Ruolo[]> {

    this.apiMessageService.onLoad.next(true);
    return this.httpClient.get<Ruolo[]>(AdminService.URL_RUOLI).map(
      (ruoli) => {
        // this.apiMessageService.sendMessage(MessageType.SUCCESS, 'Dati ricevuti correttamente');
        this.apiMessageService.onLoad.next(false);
        // return this.entitaOrganizzative;
        return ruoli;
      }
    );
  }


  public createRole(descrizione: string): any {

    return this.httpClient.post<Ruolo>(AdminService.URL_RUOLI, {'descr': descrizione}).map((ruolo) => {
      this.apiMessageService.sendMessage(MessageType.SUCCESS, 'Ruolo ' + descrizione + ' creato correttamente.');
      return ruolo;
    }).catch((responseError: HttpErrorResponse) => {
      const restError = ResponseError.build(responseError).getRestError();
      this.apiMessageService.sendMessage(MessageType.ERROR, restError.error);
      console.log(restError.errors);
      return Observable.throw(restError.errors);
    });
  }

  /***
   *
   * @param {number} id
   * @returns {Observable<Ruolo>}
   */
  public getRuolo(id: number): Observable<Ruolo> {

    this.apiMessageService.onLoad.next(true);
    return this.httpClient.get<Ruolo>(AdminService.URL_RUOLI + '/' + id).map(
      (ruolo) => {
        // this.apiMessageService.sendMessage(MessageType.SUCCESS, 'Dati ricevuti correttamente');
        this.apiMessageService.onLoad.next(false);
        return ruolo;
      }
    );
    //   .catch( (error: HttpErrorResponse) => {
    //     this.apiMessageService.onLoad.next(false);
    //     // se decido di cachare posso restituire la copia cachata
    // });

  }

  /***
   *
   * @param {number} id
   * @returns {Observable<Ruolo>}
   */
  public deleteRuolo(id: number): any {

    this.apiMessageService.onLoad.next(true);
    return this.httpClient.delete<any>(AdminService.URL_RUOLI + '/delete/' + id).map(
      (ruolo) => {
        this.apiMessageService.sendMessage(MessageType.SUCCESS, 'Ruolo eliminato correttamente');
        this.apiMessageService.onLoad.next(false);
        return;
      }
    );
  }


}
