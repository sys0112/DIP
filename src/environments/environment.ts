// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
 // production: false,
 // vworldAPIKey: 'D1F1A2F2-F5B4-37FE-9E9E-61AD63511717',
  //http://www.utic.go.kr/guide/utisRefCctv.do
  //policeAPIKey: 'vz77VQkmBqPEzvdCpgeZafTWPdZHd6kMB3mlhrzbBVLgdyGh6ApQHuhIu5S31ds'
  production: false,
  server :  'http://203.245.2.252',
  geoserver : 'http://182.213.27.103:50005/geoserver',
  // server : 'http://localhost:4200',
  // geoserver : 'http://localhost:4200/geoserver',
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
