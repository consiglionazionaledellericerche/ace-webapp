# ACE - Anagrafica Centralizzata del CNR (webapp)

Frontend di ACE: persone, entità organizzative, sedi, ruoli e gerarchie del Consiglio Nazionale delle Ricerche.

Realizzato con **Angular 21** e il design system della Pubblica Amministrazione:
[design-angular-kit](https://github.com/italia/design-angular-kit) e [Bootstrap Italia](https://italia.github.io/bootstrap-italia/),
con la stessa impostazione grafica di [Selezioni online](https://github.com/consiglionazionaledellericerche/selezioni-online)
e il primario rosso.

> Angular 22 è già disponibile, ma design-angular-kit (21.x) richiede Angular 21: l'aggiornamento seguirà il kit.

## Requisiti

- Node.js 22.12 o successivo
- npm 10

## Sviluppo

```bash
npm install
npm start          # http://localhost:4200
```

Le variabili d'ambiente (indirizzo delle API, OIDC) sono in `src/assets/env.js`:

| Variabile | Descrizione |
|---|---|
| `api.url` | indirizzo del gateway delle API (es. `https://zuul-server.test.si.cnr.it`) |
| `oidc.enable` | `true` per l'accesso con SSO CNR (Keycloak), `false` per il login con utente e password |
| `oidc.authority` | realm Keycloak o URL della sua `.well-known/openid-configuration` |
| `oidc.clientId` | client pubblico OIDC |
| `oidc.redirectUrl` / `oidc.postLogoutRedirectUri` | pagine di ritorno dopo l'accesso e l'uscita |

## Build

```bash
npm run build      # produzione, in dist/ (con service worker)
```

## PWA

Nella build di produzione l'applicazione è installabile (manifest in `public/manifest.webmanifest`, icone in
`public/icons`, cache configurata in `ngsw-config.json`). Il service worker è disattivato in sviluppo.
`assets/env.js` non viene mai messo in cache, così le variabili del container valgono sempre.

## Elenchi

Tutti gli elenchi (`app-list-layout`) caricano le pagine successive scorrendo (scroll infinito, ngx-infinite-scroll);
il pulsante «Carica altre occorrenze» resta disponibile per chi usa la tastiera.

## Docker

```bash
docker build -t ace-webapp .
docker run -p 8080:80 -e API_URL=https://zuul-server.test.si.cnr.it -e OIDC_ENABLE=true ace-webapp
```

All'avvio del container `assets/env.js` viene generato da `assets/env.template.js` con le variabili
`API_URL`, `OIDC_ENABLE`, `OIDC_AUTHORITY`, `OIDC_CLIENTID`, `OIDC_REDIRECTURL`, `OIDC_POSTLOGOUTREDIRECTURL`.

### Aggiornamento container in produzione

```bash
docker-compose rm -f -s -v webapp
docker pull docker.si.cnr.it/ace/ace-webapp:latest
docker-compose up -d webapp
docker-compose logs -f webapp
```
