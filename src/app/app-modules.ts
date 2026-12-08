/**
 * Nomi dei moduli (primo segmento delle rotte). Stanno in un file a sé perché li importano anche i servizi:
 * importarli da app-routing.module creerebbe un ciclo (routing → home → menu → servizi → routing).
 */
export const MODULE_ANAGRAFICA = 'anagrafica';
export const MODULE_CONFIGURAZIONE = 'configurazione';
export const MODULE_GEO = 'geo';
export const MODULE_SIPER = 'siper';
