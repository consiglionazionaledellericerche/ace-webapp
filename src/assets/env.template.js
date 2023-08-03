var window;
(window=this).env=window.env||{},
window.env['api.url']="${API_URL}",
window.env["oidc.enable"]="${OIDC_ENABLE}",
window.env["oidc.authority"]="${OIDC_AUTHORITY}",
window.env["oidc.redirectUrl"]="${OIDC_REDIRECTURL}",
window.env["oidc.clientId"]="${OIDC_CLIENTID}",
window.env["oidc.postLogoutRedirectUri"]="${OIDC_POSTLOGOUTREDIRECTURL}";