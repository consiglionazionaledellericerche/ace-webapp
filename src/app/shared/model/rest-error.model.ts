import {HttpErrorResponse, HttpHeaders} from '@angular/common/http';

/**
 * Response error Angular.
 */
export class ResponseError {

  public static build(httpResponseError: HttpErrorResponse): ResponseError {
    return new ResponseError(httpResponseError.ok,
      httpResponseError.status, httpResponseError.url, httpResponseError.headers, httpResponseError.error);
  }

  constructor(private ok: boolean,
              private status: number,
              private url: string,
              private headers: HttpHeaders,
              private error: RestError
              ) {}

  public isOk() {
    return this.isOk();
  }

  public getStatus() {
    return this.status;
  }

  public getRestError() {
    return this.error;
  }

  public getRestErrorMessage() {
    return this.getRestError().error;
  }

  public getRestValidationErrors() {
    return this.getRestError().getValidationErrors();
  }
}

/**
 * Response error Spring Rest.
 */
export class RestError {

    constructor(public timestamp: string,
                public error: string,
                public path: string,
                public errors: ValidationError[]
    ) {}

    public getValidationErrors() {
      return this.errors;
    }
}

/**
 * Validation error Spring Rest.
 */
export class ValidationError {
  constructor(public defaultMessage: string, public field: string) {}

  public getMessage() {
    return this.defaultMessage;
  }

  public getField() {
    return this.field;
  }
}
