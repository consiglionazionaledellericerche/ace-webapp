import {HttpErrorResponse} from '@angular/common/http';
import {ValidationHelper} from '../validation/validation-helper';

/**
 * Spring ritorna un messaggio di errore che Angular wrappa in un oggetto HttpErrorResponse.
 *
 * Questa classe fornisce una astrazione sugli errori ritornati da Spring.
 */
export class SpringError {

  public restError: SpringRestError;

  public constructor(public httpErrorResponse: HttpErrorResponse) {
    this.restError = new SpringRestError(this.httpErrorResponse.error.timestamp,
      this.httpErrorResponse.error.error, this.httpErrorResponse.error.path, this.httpErrorResponse.error.errors);
  }

  public getRestError(): SpringRestError {
    return this.restError;
  }

  /**
   * Se la risposta ha ritornato codice 400 Bad Request.
   * @returns {boolean}
   */
  public badRequest() {
    return this.httpErrorResponse.status === 400;
  }

  /**
   * Lo status della risposta.
   * @returns {number}
   */
  public getStatus() {
    return this.httpErrorResponse.status;
  }

  /**
   * Il messaggio di errore al livello della risposta.
   * @returns {string}
   */
  public getRestErrorMessage(): string {
    return this.getRestError().getMessage();
  }

  /**
   * Gli errori di validazione per quel field.
   * @param {string} field
   * @returns {string[]}
   */
  public getFieldValidationCodes(field: string): string[] {
    const codes = [];
    for (const v of this.getRestError().getValidationErrors()) {
      if ( v.field === field) {
        let code = v.code;
        if (ValidationHelper.CONVERSION_ANGULAR_SPRING[code]) {
          code = ValidationHelper.CONVERSION_ANGULAR_SPRING[code];
        }
        codes.push(code);
      }
    }
    return codes;
  }

  /**
   * Gli errori di validazione a livello form.
   * @returns {string[]}
   */
  public getFormValidationMessages(): string[] {
    const messages = [];
    for (const v of this.getRestError().getValidationErrors()) {
      if (!v.code) {
        messages.push(v.message);
      }
    }
    return messages;
  }

}

/**
 * Response error Spring Rest.
 */
class SpringRestError {

    constructor(public timestamp: string,
                private message: string,
                private path: string,
                private errors: SpringValidationError[]
    ) {}

    public getMessage() {
      return this.message;
    }

    public getPath() {
      return this.path;
    }

    public getValidationErrors(): SpringValidationError[] {
      return this.errors;
    }
}

/**
 * Validation error Spring Rest.
 */
class SpringValidationError {

  constructor(public field: string,             // descr
              public rejectedValue: string,     // null
              public object: string,            // ruolo
              public message: string,           // must be unique
              public code: string) {}           // NotBlank

}
