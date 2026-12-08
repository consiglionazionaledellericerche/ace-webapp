import {AbstractControl, ValidationErrors, ValidatorFn} from '@angular/forms';

/** Chiave dell'errore (tradotta nel pipe translate). */
export const TELEFONO_NON_VALIDO = 'telefonoNonValido';

/**
 * Numero di telefono: "+" iniziale facoltativo, poi cifre con eventuali spazi, punti, trattini, barre e parentesi;
 * da 4 cifre (interni) a 15 (massimo E.164). Il campo vuoto è valido: l'obbligatorietà resta a Validators.required.
 */
export function telefonoValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value;
  if (value === null || value === undefined || String(value).trim() === '') {
    return null;
  }
  const text = String(value).trim();
  const digits = text.replace(/\D/g, '').length;
  if (!/^\+?[0-9(][0-9 ().\/-]*$/.test(text) || digits < 4 || digits > 15) {
    return {[TELEFONO_NON_VALIDO]: true};
  }
  return null;
}

export const TELEFONO_VALIDATOR: ValidatorFn = telefonoValidator;

/** Valore per un link tel: (solo "+" e cifre). */
export function telefonoHref(value: string): string {
  const text = (value || '').trim();
  const plus = text.startsWith('+') ? '+' : '';
  return 'tel:' + plus + text.replace(/\D/g, '');
}
