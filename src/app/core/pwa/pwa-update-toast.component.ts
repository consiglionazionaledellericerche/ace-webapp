import { Component, computed, inject, signal } from '@angular/core';
import { PwaUpdateService } from './pwa-update.service';

/** Avviso in basso quando è disponibile una nuova versione di ACE. */
@Component({
  selector: 'app-pwa-update-toast',
  standalone: true,
  template: `
    @if (visible()) {
      <div class="pwa-update" role="status" aria-live="polite">
        <svg class="icon icon-sm icon-primary flex-shrink-0" aria-hidden="true">
          <use href="/bootstrap-italia/dist/svg/sprites.svg#it-refresh"></use>
        </svg>
        <span class="pwa-update-text"><strong>Nuova versione di ACE disponibile.</strong> Aggiorna per usarla.</span>
        <div class="pwa-update-actions">
          <button type="button" class="btn btn-link btn-sm" (click)="updates.postpone()">Più tardi</button>
          <button type="button" class="btn btn-primary btn-sm" (click)="update()" [disabled]="busy()">Aggiorna</button>
        </div>
      </div>
    }
  `,
  styles: [`
    .pwa-update {
      position: fixed; left: 50%; bottom: 1rem; transform: translateX(-50%); z-index: 1080;
      display: flex; align-items: center; gap: .75rem; flex-wrap: wrap;
      width: min(40rem, calc(100% - 2rem)); padding: .75rem 1rem;
      background: #fff; border-left: 4px solid var(--app-primary, #b81c2a); border-radius: 6px;
      box-shadow: 0 6px 24px rgba(0, 0, 0, .18);
    }
    .pwa-update-text { flex: 1 1 14rem; font-size: .95rem; color: #17324d; }
    .pwa-update-actions { display: flex; gap: .5rem; margin-left: auto; }
    .pwa-update-actions .btn-link { color: #455b71; box-shadow: none; }
  `]
})
export class PwaUpdateToastComponent {
  readonly updates = inject(PwaUpdateService);
  readonly busy = signal(false);
  readonly visible = computed(() => this.updates.updateReady() && !this.updates.postponed());

  update(): void {
    this.busy.set(true);
    this.updates.update();
  }
}
