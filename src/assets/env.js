(function(window) {
    window['env'] = window['env'] || {};
    window['env']['api.url'] = 'http://localhost:5555';
  
    // Environment variables
    window['env']['oidc.enable'] = 'true';
    window['env']['oidc.authority'] = 'http://dockerwebtest02.si.cnr.it:8110/auth/realms/cnr/.well-known/openid-configuration';
    window['env']['oidc.redirectUrl'] = 'http://localhost:4200';
    window['env']['oidc.clientId'] = 'angular-public';
    window['env']['oidc.postLogoutRedirectUri'] = 'https://apps.cnr.it';
  })(this);