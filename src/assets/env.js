(function(window) {
    window['env'] = window['env'] || {};
    window['env']['api.url'] = 'https://zuul-server.test.si.cnr.it';
  
    // Environment variables
    window['env']['oidc.enable'] = 'true';
    window['env']['oidc.authority'] = 'https://traefik.test.si.cnr.it/auth/realms/cnr/.well-known/openid-configuration';
    window['env']['oidc.redirectUrl'] = 'http://localhost:4200';
    window['env']['oidc.clientId'] = 'angular-public';
    window['env']['oidc.postLogoutRedirectUri'] = 'https://apps.cnr.it';
  })(this);