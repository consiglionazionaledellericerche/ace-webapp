import {Injectable} from '@angular/core';
import {HttpClient, HttpHeaders, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs/Observable';
import 'rxjs/add/observable/of';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';

import {Helpers} from '../../common/helpers/helpers';
import {JsonBaseBuilder} from '../../common/builder/json-base-builder';
import {TreeViewNodeAce} from './tree-view-node-ace.model';
import {ConfigService} from '../../core/config.service';
import {TreeView} from './tree-view/model/tree-view-default.model';
import {Gerarchia} from '../gerarchia/gerarchia.model';
import {EntitaOrganizzativa} from '../entitaorganizzativa/entitaorganizzativa.model';
import {TipoGerarchia} from '../../+configurazione/tipogerarchia/tipogerarchia.model';

@Injectable()
export class GerarchiaTreeService {

  public static INTERNAL_ROUTE = 'gerarchia-tree';
  public static ROUTE = 'gerarchia/tree';

  // Urls
  static URL_GERARCHIA = '/api/ace/v1/gerarchia/tree';
  static URL_GERARCHIA_ENTITA_ORGANIZZATIVA = '/api/ace/v1/gerarchia/tree/entitaorganizzativa';

  public constructor(private httpClient: HttpClient,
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
    node.gerarchiaFrom = item.from ? new Date(item.from) : null;
    node.gerarchiaTo = item.to ? new Date(item.to) : null;
    node.gerarchiaId = item.gerarchiaId;
    node.figlioGuida = item.figlioGuida;

    node.structError = item.structError;
    node.dateError = item.dateError;
    node.eoPathBottom = item.eoPathBottom;
    node.eoPathTop = item.eoPathTop;
    node.eoNode = item.eoNode;

    node.entity = JsonBaseBuilder.jsonToEntitaOrganizzativa(item.entitaOrganizzativa);

    node.setId(item.entitaOrganizzativa.id);

    node.setChildren(item.children.map( child =>
      GerarchiaTreeService.buildForEntitaorganizzativa(child, level + 1, focusedId, tipoGerarchiaId, dataRif)));

    // node.setShowRoute('/anagrafica/entitaorganizzative/show/' + item.entitaOrganizzativa.id);
    // node.setEditRoute('/anagrafica/entitaorganizzative/edit/' + item.entitaOrganizzativa.id);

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
   * @param force
   * @param id
   * @returns {Observable<R|T>}
   */
  public getTree(tipoGerarchiaId: number, rootNode: Gerarchia,
                 dataRif: Date, force: Boolean = false, selectedId, filter): Observable<TreeView> {

    let path = GerarchiaTreeService.URL_GERARCHIA;
    if (rootNode) {
      path = path + '/' + tipoGerarchiaId + '/' + rootNode.getId();
    }

    let params = new HttpParams();
    if (tipoGerarchiaId) {
      params = new HttpParams().set('tipo', tipoGerarchiaId + '').set('dateRif', Helpers.formatDate(dataRif));
    }

    return this.configService.getGateway().switchMap( gateway => {

      return this.httpClient.get<Node[]>(gateway + path, { params: params }).map( (rootsDto) => {
        const tree = new TreeView();
        tree.withNodes(rootsDto.map(root => GerarchiaTreeService
          .buildForEntitaorganizzativa(root, 0, selectedId, tipoGerarchiaId, dataRif)));
        if (filter) {
          tree.onFilterInput(filter);
        }
        return tree;
      });
    });
  }

  /**
   * La gerarchia-tree delle entità organizzative. Più che un albero è una foresta!.
   * @param tipoGerarchiaId
   * @param force
   * @param id
   * @returns {Observable<R|T>}
   */
  public treeByEntitaOrganizzativa(entitaOrganizzativa: EntitaOrganizzativa,
                                   dataRif: Date, tipoGerarchia: TipoGerarchia): Observable<TreeView> {
    let params = new HttpParams();
    if (tipoGerarchia) {
      params = new HttpParams().set('dateRif', Helpers.formatDate(dataRif)).set('tipo', tipoGerarchia.getId() + '');
    } else {
      params = new HttpParams().set('dateRif', Helpers.formatDate(dataRif));
    }

    return this.configService.getGateway().switchMap( gateway => {
      const path = GerarchiaTreeService.URL_GERARCHIA_ENTITA_ORGANIZZATIVA + '/' + entitaOrganizzativa.getId();
      return this.httpClient.get<Node[]>(gateway + path, { params: params }).map( (rootsDto) => {
        const tree = new TreeView();
        tree.withNodes(rootsDto.map(root => GerarchiaTreeService.buildForEntitaorganizzativa(
          root, 0, null, null, dataRif)));
        return tree;
      });
    });
  }

  /**
   * Tree pCheck.
   * @returns {Observable<boolean>}
   */
  public pCheck(): Observable<boolean> {

    const requestOptions = {
      headers: new HttpHeaders({
        'permission-check': 'true'
      }),
    };

    return this.configService.getGateway().switchMap((gateway) => {
      return this.httpClient.get<void>(gateway + GerarchiaTreeService.URL_GERARCHIA, requestOptions).map( () => {
          return true;
        }).catch( (result) => {
        return Observable.of(result.status === 200);
      });
    });

  }

}
