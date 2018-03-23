import {Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs/Observable';
import 'rxjs/add/observable/of';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';

import {EntitaOrganizzativa} from '../entitaorganizzativa/entitaorganizzativa.model';

import {ApiMessageService} from '../../core/api-message.service';
import {Helpers} from '../../common/helpers/helpers';
import {JsonBaseBuilder} from '../../common/builder/json-base-builder';
import {TreeViewNodeAce} from './tree-view-node-ace.model';
import {ConfigService} from '../../core/config.service';
import {TreeView} from './tree-view/model/tree-view-default.model';

@Injectable()
export class GerarchiaTreeService {

    // Urls
    static URL_GERARCHIA = '/api/ace/v1/gerarchia/tree';

    // Data
    private entitaOrganizzative: EntitaOrganizzativa[] = null;

    public constructor(private httpClient: HttpClient,
                       private apiMessageService: ApiMessageService,
                       private configService: ConfigService) {}

    /**
     * Trasformazione da dto a gerarchia-tree utilizzata nel tree-view.
     * @param item
     * @param level
     * @param focusedId
     * @returns {TreeViewNode}
     */
    public static buildForEntitaorganizzativa(item, level, focusedId, tipoGerarchiaId, dataRif): TreeViewNodeAce {

        const node = new TreeViewNodeAce();

        node.tipoGerarchiaId = tipoGerarchiaId;
        node.dataRif = dataRif;
        node.from = item.from ? new Date(item.from) : null;
        node.to = item.to ? new Date(item.to) : null;
        node.gerarchiaId = item.gerarchiaId;

        node.entity = JsonBaseBuilder.jsonToEntitaOrganizzativa(item.entitaOrganizzativa);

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

        node.date1 = item.entitaOrganizzativa.inizioValidita;
        node.date2 = item.entitaOrganizzativa.fineValidita;

        node.setChildren(item.children.map( child =>
            GerarchiaTreeService.buildForEntitaorganizzativa(child, level + 1, focusedId, tipoGerarchiaId, dataRif)));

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
        return this.httpClient.get<Node[]>(this.configService.getGateway()
          + GerarchiaTreeService.URL_GERARCHIA + '/' + tipoGerarchiaId, { params: params })
            .map( (rootsDto) => {
                const tree = new TreeView();
                tree.withNodes(rootsDto.map(root => GerarchiaTreeService
                  .buildForEntitaorganizzativa(root, 0, selectedId, tipoGerarchiaId, dataRif)));
                return tree;
            });
    }




}
