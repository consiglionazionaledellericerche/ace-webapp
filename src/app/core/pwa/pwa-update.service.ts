import { ApplicationRef, Injectable, NgZone, signal } from '@angular/core';
import { SwUpdate, VersionReadyEvent } from '@angular/service-worker';
import { concat, filter, first, interval } from 'rxjs';

/**
 * Aggiornamenti della PWA.
 * Il service worker di Angular scarica la nuova versione in background ma la usa solo quando tutte le schede
 * vengono chiuse: senza questo servizio l'utente continua a vedere la versione vecchia senza saperlo.
 * - controlla subito, ogni 30 minuti e quando l'app torna in primo piano (importante per l'app installata,
 *   che resta aperta a lungo);
 * - quando la nuova versione è pronta (VERSION_READY) espone updateReady() e il toast propone "Aggiorna";
 * - se il service worker non può più servire la versione in uso (unrecoverable) ricarica la pagina.
 */
@Injectable({ providedIn: 'root' })
export class PwaUpdateService {

  private static readonly CHECK_INTERVAL_MS = 30 * 60 * 1000;

  /** Una nuova versione è stata scaricata ed è pronta. */
  readonly updateReady = signal(false);
  /** L'utente ha scelto "Più tardi". */
  readonly postponed = signal(false);

  constructor(private swUpdate: SwUpdate, private appRef: ApplicationRef, private zone: NgZone) {
    if (!swUpdate.isEnabled) {
      return;
    }

    swUpdate.versionUpdates
      .pipe(filter((evt): evt is VersionReadyEvent => evt.type === 'VERSION_READY'))
      .subscribe(() => {
        this.updateReady.set(true);
        this.postponed.set(false);
      });

    swUpdate.unrecoverable.subscribe(() => document.location.reload());

    // primo controllo quando l'app è stabile, poi a intervalli regolari
    const stable$ = appRef.isStable.pipe(first(stable => stable));
    concat(stable$, interval(PwaUpdateService.CHECK_INTERVAL_MS)).subscribe(() => this.check());

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        this.zone.run(() => this.check());
      }
    });
  }

  check(): void {
    if (!this.swUpdate.isEnabled) {
      return;
    }
    this.swUpdate.checkForUpdate().catch(err => console.warn('Controllo aggiornamenti non riuscito', err));
  }

  /** Attiva la nuova versione e ricarica la pagina. */
  async update(): Promise<void> {
    try {
      await this.swUpdate.activateUpdate();
    } finally {
      document.location.reload();
    }
  }

  postpone(): void {
    this.postponed.set(true);
  }
}
