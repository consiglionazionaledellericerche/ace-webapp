import {NgControl, ValidationErrors} from '@angular/forms';

export class ValidationHelper {

  /**
   * Utility per recuperare ogni errore dal control, sia sincrono che asyncrono.
   * A oggi Angular mette a disposizione il solo metodo control.hasError() dove andrebbe fornita a priori la chiave.
   * Noi vogliamo che il componente sia generico.
   * @param {NgControl} control
   * @returns {string[]}
   */
  public static getValidationErrors(control: NgControl): string[] {

    const errors: string[] = [];

    const controlErrors: ValidationErrors = control.errors;
    if (controlErrors != null) {
      Object.keys(controlErrors).forEach(keyError => {

        // FIXME: questo check dei valori andrebbe perfezionato
        if (keyError === '_isScalar' || keyError === 'scheduler') {

        } else if (keyError === 'value') {
          // validatore asincrono
          const value = controlErrors[keyError]; // value = {value: {mustBeUnique: true}}
          Object.keys(value).forEach(errorName => { // errorName = 'mustBeUnique'
            if (value[errorName]) { // true
              errors.push(errorName);
            }
          });
        } else if (controlErrors[keyError]) {
          // validatore sincrono
          errors.push(keyError);       // keyError = 'required' // controlErrors[keyError] = true
        }

      });
    }
    return errors;
  }

}

