import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IProblem, Problem } from './problem.model';
import { ConfigService } from '../../core/config.service';
import { switchMap } from 'rxjs/operators';
import { CommonService } from '../../common/controller/common.service';
import { ApiMessageService } from '../../core/api-message.service';
import { Router } from '@angular/router';
import {MODULE_CONFIGURAZIONE} from '../../app-routing.module';
import { Category } from './category.model';

type EntityResponseType = HttpResponse<IProblem>;

@Injectable()
export class HelpDeskService extends CommonService<Problem>{
    
    public static ROUTE = 'api';
    public static RESOURCE_URL = '/api/oil/problem';
    public static CATEGORIES_URL = '/api/oil/acceptcategories';

    constructor(
        protected httpClient: HttpClient,
        protected apiMessageService: ApiMessageService,
        protected router: Router,
        protected configService: ConfigService) {
        super(httpClient, apiMessageService, router, configService);
    }

    public buildInstance(json: any): Problem {
        throw new Error('Method not implemented.');
    }

    public getModule(): string {
        return MODULE_CONFIGURAZIONE;
    }

    public getRoute(): string {
        return HelpDeskService.ROUTE;
    }

    public getApiService(): string {
        return ConfigService.ACE;
    }
    
    post(problem: IProblem, allegatoContentType: string, allegatoFileName: string): Observable<EntityResponseType> {
        return this.configService.getApiBase()
        .pipe(
          switchMap((apiBase) => {
            return this.httpClient.post<IProblem>(apiBase + this.getApiService() + HelpDeskService.RESOURCE_URL, problem, {
                observe: 'response',
                params: {
                    'allegatoContentType': allegatoContentType,
                    'allegatoFileName': allegatoFileName
                }
            });
        }));
    }

    public getAllCategories(): Observable<Category[]> {
        return this.configService.getApiBase()
        .pipe(
          switchMap((apiBase) => {
            return this.httpClient.get<Category[]>(apiBase + this.getApiService() + HelpDeskService.CATEGORIES_URL);
        }));
    }
    
}
