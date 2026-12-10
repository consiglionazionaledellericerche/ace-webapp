import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { of as observableOf, Observable } from 'rxjs';

import { HelpDeskService } from './helpdesk.service';
import { IProblem, Problem } from './problem.model';
import { AuthService } from '../../auth/auth.service';
import { UtenteService } from '../utente/utente.service';
import { Utente } from '../utente/utente.model';
import { CommonEditComponent } from '../../common/controller/common-edit.component';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { map, switchMap } from 'rxjs/operators';
import { Category } from './category.model';
import { ApiMessageService, MessageType } from '../../core/api-message.service';
import { Select2Template } from '../../common/template/select2-template';
import { saveAs } from 'file-saver';

@Component({
    selector: 'helpdesk',
    templateUrl: './helpdesk.component.html',
    standalone: false
})
export class HelpDeskComponent extends CommonEditComponent<Problem> implements OnInit {
    private _problem: IProblem;
    allegatoFileName: string;
    allegatoContentType: string;
    allegato: string;
    isSaving: boolean;
    utente: Utente;
    public categories: Category[];
    public categoryTemplate = HelpDeskComponent.categoryTemplateSelect;

    constructor(
        protected authService: AuthService,
        protected utenteService: UtenteService,
        protected helpdeskService: HelpDeskService,
        protected router: Router,
        protected route: ActivatedRoute,
        protected apiMessageService: ApiMessageService
    ) {
        super(helpdeskService, router, route)
    }

    public beforeFormCreation(): Observable<any> {
        return this.authService.getUsername().pipe(switchMap((username:string) => {
            return this.utenteService.byUsername(username).pipe(switchMap(
                (utente: Utente) => {
                    console.log('1');
                this.utente = utente;
                return this.helpdeskService.getAllCategories().pipe(switchMap((allCategories) => {
                    const items: Category[] = allCategories.map((item) => {
                        const instance: Category = new Category(item.id, item.idPadre, item.nome, item.descrizione);
                        return instance;
                    });
                    this.categories = items;
                    return observableOf(null);
                }));
            }));    
        }));
    }
    
    public static categoryTemplateSelect(entity, selection: boolean, placeholder: string): string {

        if (entity instanceof Array) {
          return placeholder;
        }
    
        const descrizione = Select2Template.escapeHtml(entity.descrizione);
        if (selection) {
          return descrizione;
        } else {
    
          let html =
            '<div class=\"d-sm-flex align-items-start\">'
            +   '<div class=\"me-1\">'
            +    '</div><div>';
          html = html + '<span><small> ' + descrizione + '</small></span>';
          html = html + '</div></div>';
          return html;
        }
    }

    public setEntity(entity: Problem) {
        this._problem = entity;
    }

    public buildUpdateForm(id: number, entity: Problem) {
    }

    public buildCreateForm() {
        this.form = new FormGroup({
            firstName: new FormControl({
                value: this.utente.persona ? this.utente.persona.nome : this.utente.username, 
                disabled: true
            }, [Validators.required]),
            lastName: new FormControl({
                value: this.utente.persona ? this.utente.persona.cognome : this.utente.username, 
                disabled: true
            }, [Validators.required]),
            email: new FormControl({value:this.utente.email, disabled: true}, [Validators.required]),
            titolo: new FormControl('', [Validators.required]),
            descrizione: new FormControl('', [Validators.required]),
            categoria: new FormControl('', [Validators.required]),
        });
    }

    public buildInstance(): Problem {
        return new Problem(
            undefined,
            this.utente.persona ? this.utente.persona.nome: this.utente.username,
            this.utente.persona ? this.utente.persona.cognome: this.utente.username,
            this.utente.email,
            this.utente.username,
            this.form.value.titolo,
            this.form.value.descrizione,
            this.form.value.categoria.id,
            this.form.value.categoria.descrizione,
            'n',
            undefined,
            undefined,
            this.allegato
        );
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        this.subscribeToSaveResponse(this.helpdeskService.post(this.buildInstance(), this.allegatoContentType, this.allegatoFileName));
    }

    private subscribeToSaveResponse(result: Observable<HttpResponse<IProblem>>) {
        result.subscribe((res: HttpResponse<IProblem>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError(res));
    }

    private onSaveSuccess() {
        this.isSaving = false;
        this.apiMessageService.sendMessage(MessageType.SUCCESS, 'Segnalazione aperta correttamente.');
        this.previousState();
    }

    private onSaveError(res) {
        this.isSaving = false;
        this.apiMessageService.sendMessage(MessageType.ERROR, res.error.message);
    }

    get problem() {
        return this._problem;
    }

    set problem(problem: IProblem) {
        this._problem = problem;
    }

    endsWith (suffix, str) {
        return str.indexOf(suffix, str.length - suffix.length) !== -1;
    };

    paddingSize (value) {
        if (this.endsWith('==', value)) {
            return 2;
        }
        if (this.endsWith('=', value)) {
            return 1;
        }
        return 0;
    };

    size (value) {
        return value.length / 4 * 3 - this.paddingSize(value);
    };

    formatAsBytes (size) {
        return size.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' bytes';
    };

    byteSize(field) {
        return this.formatAsBytes(this.size(field));
    }


    /**
     * Apre l'allegato (base64) in una nuova scheda tramite un Blob URL.
     * Il content type viene validato: i tipi che il browser eseguirebbe come pagina (HTML, SVG, XML...) vengono
     * scaricati invece che aperti, così un allegato non può eseguire script nell'origine di ACE.
     */
    openFile(contentType, data) {
        const byteCharacters = atob(data);
        const byteArray = new Uint8Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
            byteArray[i] = byteCharacters.charCodeAt(i);
        }
        const type = /^[\w.+-]+\/[\w.+-]+$/.test(contentType || '') ? contentType.toLowerCase() : 'application/octet-stream';
        const viewable = /^(image\/(png|jpe?g|gif|webp|bmp)|application\/pdf|text\/plain)$/.test(type);
        const blob = new Blob([byteArray], {type: viewable ? type : 'application/octet-stream'});
        if (viewable) {
            const url = URL.createObjectURL(blob);
            window.open(url, '_blank', 'noopener');
            setTimeout(() => URL.revokeObjectURL(url), 60000);
        } else {
            saveAs(blob, this.allegatoFileName || 'allegato');
        }
    }

    toBase64(file, cb) {
        var fileReader = new FileReader();
        fileReader.readAsDataURL(file);
        fileReader.onload = function (e) {
            var base64Data = fileReader.result.toString().substr(fileReader.result.toString().indexOf('base64,') + 'base64,'.length);
            cb(base64Data);
        };
    };

    setAllegato(allegato: string) {
        this.allegato = allegato;
    }

    setFileData(event, entity, field, isImage) {
        this.allegatoFileName = event.target.files[0].name;
        this.allegatoContentType = event.target.files[0].type;
        var that = this;
        if (event && event.target.files && event.target.files[0]) {
            var file_1 = event.target.files[0];
            if (isImage && !/^image\//.test(file_1.type)) {
                return;
            }
            this.toBase64(file_1, function (base64Data) {
                that.setAllegato(base64Data);
            });
        }
    }
}
