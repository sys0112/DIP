// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  server :  'http://203.245.2.252',
  vworldAPIKey: 'B02C4260-6747-3DFF-BC31-39F203092038',
  geoserver : 'http://182.213.27.103:50011/geoserver',
  apiserver : 'http://203.245.2.252/api',
  cctvAPIKey : 'a1b4f4e498ca4b92befa27e4e79302eb',
  basePath: 'http://localhost:4200',
  SECURITY_MODULE_URL: 'http://${DHUB_SECURITY_MODULE_IP}:30000',
  CLIENT_ID: '${YOUR_CLIENT_ID}',
  CLIENT_SECRET: '${YOUR_CLIENT_SECRET}',
  REDIRECT_URI: 'http://${YOUR_APP_URL}/auth-callback'
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
