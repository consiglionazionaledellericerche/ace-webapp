import {Injectable} from '@angular/core';
import {HttpClient, HttpErrorResponse, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs/Observable';
import 'rxjs/add/observable/of';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';

import {EntitaOrganizzativa} from './entitaorganizzativa/entitaorganizzativa.model';

import {TreeView} from 'ng-treeview';
import {environment} from '../../environments/environment';
import {ApiMessageService, MessageType} from '../core/api-message.service';
import {TreeViewNodeAce} from './modules/ng-treeview/tree-view-node-ace.model';
import {Helpers} from '../common/helpers';

@Injectable()
export class AdminService {

    // Urls
    static URL_ENTITA_ORGANIZZATIVE = environment.zuul_uri + '/api/ace/v1/entitaorganizzative';
    static URL_GERARCHIA = environment.zuul_uri + '/api/ace/v1/gerarchia/tree';

    // Data
    private entitaOrganizzative: EntitaOrganizzativa[] = null;

    public constructor(private httpClient: HttpClient, private apiMessageService: ApiMessageService) {}

    /**
     * Trasformazione da dto a gerarchia-tree utilizzata nel tree-view.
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

        node.setShowRoute('/anagrafica/entitaorganizzative/show/' + item.entitaOrganizzativa.id);
        node.setEditRoute('/anagrafica/entitaorganizzative/edit/' + item.entitaOrganizzativa.id);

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
                // this.entitaOrganizzative = entitaorganizzativa;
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
     * La gerarchia-tree delle entità organizzative. Più che un albero è una foresta!.
     * @param tipoGerarchiaId
     * @param forcenpm
     * @param id
     * @returns {Observable<R|T>}
     */
    public getTree(tipoGerarchiaId: number, dataRif: Date, force: Boolean = false, selectedId): Observable<TreeView> {
        let params = new HttpParams();
        if (tipoGerarchiaId) {
            params = new HttpParams().set('dateRif', Helpers.formatDate(dataRif));
        }
        this.apiMessageService.onLoad.next(true);
        return this.httpClient.get<Node[]>(AdminService.URL_GERARCHIA + '/' + tipoGerarchiaId, { params: params })
            .map( (rootsDto) => {
                // this.apiMessageService.sendMessage(MessageType.SUCCESS, 'Dati ricevuti correttamente');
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




}
