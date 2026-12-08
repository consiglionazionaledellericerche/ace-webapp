import { Injectable, NgZone, signal } from '@angular/core';

/** Evento di Chromium (Chrome, Edge, Samsung Internet, Android) che permette di proporre l'installazione. */
interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

/**
 * Installazione della PWA.
 * - Browser Chromium: si conserva l'evento beforeinstallprompt (catturato già in index.html, prima dell'avvio di
 *   Angular) e lo si usa al clic su "Installa".
 * - Safari su iPhone/iPad: non esiste un'installazione da codice, si mostrano le istruzioni ("Condividi" →
 *   "Aggiungi alla schermata Home").
 * - Altri browser (es. Firefox desktop) non permettono l'installazione: l'avviso non compare.
 * Se l'utente sceglie "Non ora" l'avviso non ricompare per 30 giorni.
 */
@Injectable({ providedIn: 'root' })
export class PwaInstallService {

  private static readonly DISMISS_KEY = 'ace_pwa_install_dismissed';
  private static readonly DISMISS_DAYS = 30;

  /** Si può proporre l'installazione con il pulsante (Chromium). */
  readonly canPrompt = signal(false);
  /** L'applicazione è già installata o aperta come app. */
  readonly installed = signal(false);
  /** L'utente ha scelto "Non ora" in questa visita. */
  readonly dismissedNow = signal(false);

  private deferredPrompt: BeforeInstallPromptEvent | null = null;

  constructor(private zone: NgZone) {
    if (typeof window === 'undefined') {
      return;
    }
    this.installed.set(this.isStandalone());
    const early = (window as any).__aceInstallPrompt as BeforeInstallPromptEvent | undefined;
    if (early) {
      this.deferredPrompt = early;
      this.canPrompt.set(true);
    }
    window.addEventListener('beforeinstallprompt', (event: Event) => {
      event.preventDefault();
      this.zone.run(() => {
        this.deferredPrompt = event as BeforeInstallPromptEvent;
        this.canPrompt.set(true);
      });
    });
    window.addEventListener('appinstalled', () => this.zone.run(() => {
      this.deferredPrompt = null;
      this.canPrompt.set(false);
      this.installed.set(true);
    }));
    window.matchMedia?.('(display-mode: standalone)').addEventListener?.('change', event => {
      this.zone.run(() => this.installed.set(event.matches || this.isStandalone()));
    });
  }

  /** Safari su iPhone/iPad (anche iPadOS che si presenta come Mac), non in un'altra app. */
  isIosSafari(): boolean {
    const ua = navigator.userAgent;
    const ios = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const safari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);
    return ios && safari;
  }

  /** L'avviso va mostrato: app non installata, installazione possibile, avviso non rimandato di recente. */
  shouldShowBanner(): boolean {
    return !this.installed() && !this.recentlyDismissed() && (this.canPrompt() || this.isIosSafari());
  }

  async install(): Promise<boolean> {
    if (!this.deferredPrompt) {
      return false;
    }
    const promptEvent = this.deferredPrompt;
    this.deferredPrompt = null;
    this.canPrompt.set(false);
    await promptEvent.prompt();
    const choice = await promptEvent.userChoice;
    if (choice.outcome === 'dismissed') {
      this.dismiss();
    }
    return choice.outcome === 'accepted';
  }

  dismiss(): void {
    try {
      localStorage.setItem(PwaInstallService.DISMISS_KEY, String(Date.now()));
    } catch {
      // archiviazione non disponibile (navigazione privata): l'avviso ricomparirà alla prossima visita
    }
    this.dismissedNow.set(true);
  }

  private recentlyDismissed(): boolean {
    if (this.dismissedNow()) {
      return true;
    }
    try {
      const value = Number(localStorage.getItem(PwaInstallService.DISMISS_KEY));
      return !!value && Date.now() - value < PwaInstallService.DISMISS_DAYS * 24 * 60 * 60 * 1000;
    } catch {
      return false;
    }
  }

  private isStandalone(): boolean {
    return window.matchMedia?.('(display-mode: standalone)').matches
      || window.matchMedia?.('(display-mode: minimal-ui)').matches
      || (navigator as any).standalone === true;
  }
}
