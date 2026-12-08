version: '3'

services:

  ace:
    image: docker.si.cnr.it/##{CONTAINER_ID}##
    security_opt:
      - seccomp:unconfined
    environment:
      API_URL: 'https://zuul-server.test.si.cnr.it'
      OIDC_AUTHORITY: 'https://sso.test.si.cnr.it/auth/realms/cnr/.well-known/openid-configuration'
    network_mode: bridge
    tmpfs:
    - /tmp/

  nginx:
    image: nginx:1.13-alpine
    network_mode: bridge
    environment:
    - 'FASTCGI_READ_TIMEOUT=300s'
    links:
    - ace:ace
    labels:
      SERVICE_NAME: ##{SERVICE_NAME}##
    read_only: true
    volumes:
    - ./conf.d/:/etc/nginx/conf.d/
    - /var/cache/nginx/
    - /var/run/
