### STAGE 1: Build ###
# Immagine Debian (glibc) e non Alpine: su Alpine (musl) il build di Angular 21 va in SIGSEGV, perché il
# compilatore Sass gira in un worker thread e lo stack dei thread di musl (128 KB) non basta per gli SCSS
# di Bootstrap Italia.
FROM node:22-bookworm-slim AS builder

WORKDIR /ng-app

# CI=true: niente cache persistente su disco (lmdb) e niente domande interattive della CLI
ENV CI=true \
    NG_CLI_ANALYTICS=false

## Le dipendenze in un layer separato: vengono reinstallate solo se cambia package-lock.json
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .

## Build di produzione (con service worker per la PWA)
RUN npx ng build --configuration production

### STAGE 2: Setup ###
FROM nginx:alpine

COPY nginx/default.conf /etc/nginx/conf.d/default.conf
COPY nginx/security-headers.conf /etc/nginx/security-headers.conf
RUN rm -rf /usr/share/nginx/html/*
COPY --from=builder /ng-app/dist /usr/share/nginx/html

ENV API_URL=http://localhost:5555

ENV OIDC_ENABLE=true
ENV OIDC_AUTHORITY=http://dockerwebtest02.si.cnr.it:8110/auth/realms/cnr/.well-known/openid-configuration
ENV OIDC_CLIENTID=angular-public
ENV OIDC_REDIRECTURL=
ENV OIDC_POSTLOGOUTREDIRECTURL=https://apps.cnr.it

# All'avvio del container env.js viene generato dalle variabili d'ambiente
CMD ["/bin/sh",  "-c",  "envsubst < /usr/share/nginx/html/assets/env.template.js > /usr/share/nginx/html/assets/env.js && exec nginx -g 'daemon off;'"]
