// The file contents for the current environment will overwrite these during build.
// The build system defaults to the dev config which uses `config.ts`, but if you do
// `ng build --env=prod` then `config.prod.ts` will be used instead.
// The list of which env maps to which file can be found in `.angular-cli.json`.

export const environment = {
  production: false,
//  zuul_uri: 'https://zuul-server.test.si.cnr.it:443'
//  zuul_uri: 'http://as4dock.si.cnr.it:5555'
  zuul_uri: 'http://localhost:5555'
};
