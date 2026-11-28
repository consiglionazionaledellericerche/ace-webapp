import { Component, computed, inject, signal } from '@angular/core';
import { PwaInstallService } from './pwa-install.service';

/**
 * Avviso in home per installare ACE come applicazione (PWA), se non è già installata.
 * Su Chromium il pulsante apre la richiesta del browser; su iPhone/iPad mostra come aggiungerla alla schermata Home.
 */
@Component({
  selector: 'app-pwa-install-banner',
  standalone: true,
  template: `
    @if (visible()) {
      <section class="pwa-banner" aria-labelledby="pwa-banner-title">
        <img class="pwa-banner-icon" src="icons/icon-192x192.png" alt="" width="56" height="56">
        <div class="pwa-banner-body">
          <h2 id="pwa-banner-title" class="pwa-banner-title">Installa ACE sul tuo dispositivo</h2>
          @if (ios && !pwa.canPrompt()) {
            <p class="pwa-banner-text">
              Tocca <svg class="icon icon-xs align-text-bottom" aria-hidden="true"><use href="/bootstrap-italia/dist/svg/sprites.svg#it-upload"></use></svg>
              <strong>Condividi</strong> nella barra di Safari, poi <strong>Aggiungi alla schermata Home</strong>.
            </p>
          } @else {
            <p class="pwa-banner-text">Aprila dall'icona come un'app, a schermo intero e più velocemente.</p>
          }
        </div>
        <div class="pwa-banner-actions">
          @if (pwa.canPrompt()) {
            <button type="button" class="btn btn-primary btn-sm" (click)="install()" [disabled]="busy()">Installa</button>
          }
          <button type="button" class="btn btn-link btn-sm" (click)="pwa.dismiss()">Non ora</button>
        </div>
      </section>
    }
  `,
  styles: [`
    .pwa-banner {
      display: flex; align-items: center; gap: 1rem; flex-wrap: wrap;
      margin: 0 0 2rem; padding: 1rem 1.25rem;
      border: 1px solid var(--app-primary-light); border-left: 4px solid var(--app-primary); border-radius: 6px;
      background: var(--app-primary-lighter);
    }
    .pwa-banner-icon { width: 56px; height: 56px; border-radius: 12px; flex-shrink: 0; }
    .pwa-banner-body { flex: 1 1 16rem; min-width: 0; }
    .pwa-banner-title { font-size: 1.05rem; font-weight: 700; color: #17324d; margin: 0 0 .2rem; }
    .pwa-banner-text { font-size: .95rem; line-height: 1.45; color: #455b71; margin: 0; }
    .pwa-banner-actions { display: flex; align-items: center; gap: .5rem; margin-left: auto; }
    .pwa-banner-actions .btn-link { color: #455b71; box-shadow: none; }
    @media (max-width: 575.98px) {
      .pwa-banner { align-items: flex-start; }
      .pwa-banner-icon { width: 44px; height: 44px; border-radius: 10px; }
      .pwa-banner-body { flex: 1 1 calc(100% - 44px - 1rem); }
      .pwa-banner-actions { width: 100%; justify-content: flex-end; }
    }
  `]
})
export class PwaInstallBannerComponent {
  readonly pwa = inject(PwaInstallService);
  readonly ios = this.pwa.isIosSafari();
  readonly busy = signal(false);
  readonly visible = computed(() => {
    // lettura dei signal, così l'avviso si aggiorna da solo (evento del browser, installazione, "Non ora")
    this.pwa.canPrompt(); this.pwa.installed(); this.pwa.dismissedNow();
    return this.pwa.shouldShowBanner();
  });

  async install(): Promise<void> {
    this.busy.set(true);
    try {
      await this.pwa.install();
    } finally {
      this.busy.set(false);
    }
  }
}
