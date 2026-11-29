# Notifiche push dei ruoli provvisori

Quando viene creato un **ruolo provvisorio** (assegnazione ruolo a persona con stato `P`), ACE invia una
notifica a chi ha il permesso **Gestione Assegnazione Ruolo Provvisorio** (`ruoloPersonaProvv`, voce di menu
`/anagrafica/ruolopersona/provv`) **e** ha abilitato le notifiche su quel dispositivo.

Le notifiche sono Web Push standard (VAPID): arrivano anche ad applicazione chiusa, sui browser che le supportano
(Chrome, Edge, Firefox, Safari su macOS; su iPhone/iPad solo con ACE installata sulla schermata Home, iOS 16.4+).

## Frontend (ace-webapp) — già implementato

- `src/app/core/push/push-notification.service.ts`: chiede il permesso al browser, iscrive il dispositivo con il
  service worker di Angular (`SwPush`) e registra l'iscrizione nel backend; cancella l'iscrizione alla
  disattivazione.
- Pannello utente → sezione **Notifiche** → interruttore *Nuovi ruoli provvisori*. Compare solo a chi ha il
  permesso; è per dispositivo (ogni browser si iscrive a parte).
- Il service worker è attivo solo nelle build di produzione servite in HTTPS (o su `localhost`).

## Backend (da implementare) — contratto delle API

Prefisso come le altre API: `{api.url}/api/ace-webapp/v1/push`. Tutte le chiamate sono autenticate (token OIDC).

| Metodo | Percorso | Descrizione |
|---|---|---|
| `GET` | `/v1/push/vapid-public-key` | Chiave pubblica VAPID (testo semplice, Base64 URL-safe). |
| `POST` | `/v1/push/subscriptions` | Registra o aggiorna l'iscrizione del dispositivo dell'utente corrente. |
| `DELETE` | `/v1/push/subscriptions?endpoint=…` | Cancella l'iscrizione con quell'endpoint (solo se dell'utente corrente). |

Corpo della `POST`:

```json
{
  "endpoint": "https://fcm.googleapis.com/fcm/send/…",
  "p256dh": "BOr…",
  "auth": "k2…",
  "topics": ["ruolo-provvisorio"],
  "userAgent": "Mozilla/5.0 …"
}
```

- Se l'utente **non** ha il permesso `ruoloPersonaProvv` rispondere `403`.
- `endpoint` è univoco: una `POST` con un endpoint già presente lo aggiorna (chiavi, utente, argomenti).

Tabella suggerita:

```sql
CREATE TABLE push_subscription (
  id          BIGSERIAL PRIMARY KEY,
  username    VARCHAR(100)  NOT NULL,
  endpoint    VARCHAR(1000) NOT NULL UNIQUE,
  p256dh      VARCHAR(200)  NOT NULL,
  auth        VARCHAR(100)  NOT NULL,
  topics      VARCHAR(200)  NOT NULL,          -- es. 'ruolo-provvisorio'
  user_agent  VARCHAR(500),
  created_at  TIMESTAMP     NOT NULL DEFAULT now(),
  last_used   TIMESTAMP
);
```

### Invio alla creazione del ruolo provvisorio

Dopo il salvataggio (a transazione conclusa, ad esempio con `@TransactionalEventListener(phase = AFTER_COMMIT)`)
di un `RuoloPersona` con stato `P`:

1. leggere le iscrizioni con argomento `ruolo-provvisorio`;
2. tenere solo quelle di utenti che **oggi** hanno ancora il permesso `ruoloPersonaProvv` (stesso controllo di
   `/v1/pcheck`) ed escludere l'utente che ha creato il ruolo;
3. inviare la notifica in modo asincrono; se il push service risponde `404` o `410` cancellare l'iscrizione.

Il payload deve avere la forma attesa dal service worker di Angular (che mostra la notifica e, al clic, apre ACE
sulla pagina indicata anche ad applicazione chiusa):

```json
{
  "notification": {
    "title": "Nuovo ruolo provvisorio",
    "body": "Rossi Mario · Responsabile amministrativo · IBBA00 - Istituto di biologia e biotecnologia agraria",
    "icon": "/icons/icon-192x192.png",
    "badge": "/icons/icon-96x96.png",
    "tag": "ruolo-provvisorio-12345",
    "data": {
      "url": "/anagrafica/ruolopersona/provv",
      "onActionClick": {
        "default": { "operation": "navigateLastFocusedOrOpen", "url": "/anagrafica/ruolopersona/provv" }
      }
    }
  }
}
```

Esempio di invio in Java con la libreria `nl.martijndwars:web-push` (richiede BouncyCastle):

```java
PushService pushService = new PushService(vapidPublicKey, vapidPrivateKey, "mailto:helpdesk@cnr.it");

for (PushSubscription s : destinatari) {
    Subscription subscription = new Subscription(s.getEndpoint(), new Subscription.Keys(s.getP256dh(), s.getAuth()));
    HttpResponse response = pushService.send(new Notification(subscription, payloadJson));
    int status = response.getStatusLine().getStatusCode();
    if (status == 404 || status == 410) {
        repository.delete(s);              // iscrizione scaduta o revocata
    }
}
```

Le chiavi VAPID si generano una volta (`npx web-push generate-vapid-keys`) e vanno nella configurazione del
backend (la privata non deve mai arrivare al frontend).
