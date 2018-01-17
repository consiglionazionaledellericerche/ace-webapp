import { Router } from '@angular/router';
import { Token } from '../shared/model/token.model';
import { Subject } from 'rxjs/Subject';
import { User } from '../shared/model/user.model';
import { Authority } from '../shared/model/authority.model';
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/observable/of';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import {ApiMessageService, MessageType} from '../core/api-message.service';
import { environment } from '../../environments/environment';
import {Injectable} from '@angular/core';


@Injectable()
export class AuthService {

    static URL_OAUTH = environment.zuul_uri + '/api/authentication/auth/oauth/token';

    static tokenHeaders = new HttpHeaders()
        .set('Content-Type', 'application/x-www-form-urlencoded')
        .set('Authorization', 'Basic YWNlOnRoaXNpc3NlY3JldA==');

    // Emesso quando l'utente effettua login
    public userActivated = new Subject<User>();

    // Stored Token
    private token: Token;

    constructor(private router: Router,
                private httpClient: HttpClient,
                private apiMessageService: ApiMessageService) {}

    private setToken(token: Token) {
        this.token = token;
        if (this.token == null) {
            localStorage.removeItem('ace_token');
        } else {
            localStorage.setItem('ace_token', JSON.stringify(this.token));
        }
    }

    /**
     * Il token.
     * @returns {Token}
     */
    public getToken(): Token {
        if (this.token) {
            return this.token;
        }
        this.token = JSON.parse(localStorage.getItem('ace_token'));
        if (this.token) {
            return this.token;
        }
        return null;
    }

    /**
     * Se il token è scaduto.
     * @returns {Boolean}
     */
    public isTokenExpired(): Boolean {
        return this.getToken().valid_until <= new Date().getTime();
    }

    /**
     * Login.
     * In caso positivo ritorna il token, altrimenti l'errore.
     * @param username
     * @param password
     */
    public signinUser(username: string, password: string): Observable<any> {
        const post = 'grant_type=password&scope=webclient&username=' + username + '&password=' + password;

        return this.httpClient.post<Token>(AuthService.URL_OAUTH, post, {headers: AuthService.tokenHeaders})
            .map(
                (token) => {
                    token.valid_until = new Date().getTime() + (token.expires_in * 1000);
                    this.setToken(token);
                    this.userActivated.next(this.token.user); // ex. per notifica all'headerComponent.
                    return this.getToken();
                }
            )
            .catch(
                (error: HttpErrorResponse) => {
                  this.apiMessageService.sendMessage(MessageType.ERROR, error.error.error_description);
                    return Observable.throw(error);
                }
            );
    }

    private refreshToken(): Observable<Token> {

        console.log('preparo il nuovo token');

        const post = 'grant_type=refresh_token&scope=webclient&refresh_token=' + this.getToken().refresh_token;

        return this.httpClient.post<Token>(AuthService.URL_OAUTH, post, {headers: AuthService.tokenHeaders})
            .map(
                (token) => {
                    // this.apiMessageService.sendMessage(MessageType.WARNING, 'Token ricaricato');
                    token.valid_until = new Date().getTime() + (token.expires_in * 1000);
                    this.setToken(token);
                    return this.getToken();
                }
            )
            .catch(
                (error: HttpErrorResponse) => {
                    return Observable.throw(error);
                }
            );
    }

    /**
     * Logout.
     */
    public logout() {
        this.setToken(null);
        this.userActivated.next(null);
        this.router.navigate(['']);
    }

    /**
     * Recupera il token (refreshato in caso di bisogno).
     * @returns {Observable<Token>}
     */
    public getRefreshedToken(): Observable<Token> {
        if (this.getToken() == null) {
            return Observable.of(null);
        }
        if (!this.isTokenExpired()) {
            return Observable.of(this.getToken());
        }
        // return Observable.of(this.getToken());
        return this.refreshToken();
    }

    /**
     * If User is autenticated.
     * @returns {boolean}
     */
    public isAuthenticated() {
        return this.getToken() != null;
    }

    /**
     * Authenticated User
     * @returns {any}
     */
    public getUser(): User {
        if (this.getToken() == null) {
            return null;
        }
        return this.getToken().user;
    }

    /**
     * Authenticated User's authorities.
     * @returns {any}
     */
    public getAuthorities(): Authority[] {
        if (this.getToken() == null) {
            return null;
        }
        return this.getToken().auth;
    }
}
