declare const Cesium: any;
import {HttpClient, HttpHeaders, HttpXhrBackend} from "@angular/common/http";

export class DataProcess {

  constructor() { }

  jsonData: any = {};
  data: any = {};

  async requestData(): Promise<any> {
    // const requestUrl = `${environment.server}` + '/assets/data/stream-line/stream-line-fix.json';
    const requestUrl = '/assets/data/stream-line/stream-line-fix.json';
    const options = {
      responseType: 'json' as const,
      headers: new HttpHeaders ({ 'Access-Control-Allow-Origin':'*' })
    };
    const httpClient = new HttpClient(new HttpXhrBackend({ build: () => new XMLHttpRequest() }));
    // httpClient.get('test').subscribe(r => console.log(r));
    return await (httpClient.get<any>(requestUrl, options)).toPromise();
  }

  zero2UndifinedValue(array:any) {
    let newArray = array.map((value: any) => {
      if( value == 0) return undefined;
      else return value;
    });
    return newArray;
  }

  async loadData() {

    this.jsonData = await this.requestData();

    this.data.dimensions = {};
    this.data.dimensions.lon = this.jsonData.lon.size;
    this.data.dimensions.lat = this.jsonData.lat.size;
    this.data.dimensions.lev = 1;

    this.data.lon = {};
    this.data.lon.array = new Float32Array(this.jsonData.lon.array);
    this.data.lon.min = this.jsonData.lon.min;
    this.data.lon.max = this.jsonData.lon.max;

    this.data.lat = {};
    this.data.lat.array = new Float32Array(this.jsonData.lat.array);
    this.data.lat.min = this.jsonData.lat.min;
    this.data.lat.max = this.jsonData.lat.max;

    this.data.lev = {};
    this.data.lev.array = [1];
    // this.data.lev.array = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18];
    this.data.lev.min = 1;
    this.data.lev.max = 1;

    this.data.U = {};
    // this.data.U.array = this.zero2UndifinedValue(new Float32Array(this.jsonData.U.array));
    this.data.U.array = new Float32Array(this.jsonData.U.array);
    this.data.U.min = this.jsonData.U.min;
    this.data.U.max = this.jsonData.U.max;

    this.data.V = {};
    // this.data.V.array = this.zero2UndifinedValue(new Float32Array(this.jsonData.V.array));
    this.data.V.array = new Float32Array(this.jsonData.V.array);
    this.data.V.min = this.jsonData.V.min;
    this.data.V.max = this.jsonData.V.max;

    return this.data;
  }

  static randomizeParticles(maxParticles: any, viewerParameters: any, data: any) {
    let array = new Float32Array(4 * maxParticles);
    for (let i = 0; i < maxParticles; i++) {
      array[4 * i] = Cesium.Math.randomBetween(viewerParameters.lonRange.x, viewerParameters.lonRange.y);
      array[4 * i + 1] = Cesium.Math.randomBetween(viewerParameters.latRange.x, viewerParameters.latRange.y);
      array[4 * i + 2] = Cesium.Math.randomBetween(data.lev.min, data.lev.max);
      array[4 * i + 3] = 0.0;
    }
    return array;
  }

}
