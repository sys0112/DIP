import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders} from '@angular/common/http';
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class DataRequestService {

  constructor(private httpClient: HttpClient) { }

  public requestGet(url: string):Observable<any> {
    return this.httpClient.get<any>(url);
  }

  public requestGetWithHeader(url: string, header: any):Observable<any> {
    return this.httpClient.get<any>(url,
      {
        headers : header
      }
    );
  }

  public requestGetWithParams(url: string, params: any):Observable<any> {
    return this.httpClient.get<any>(url,
      {
        params : params
      }
    );
  }

  public requestGetWithHeaderAndParams(url: string, header: any, params: any):Observable<any> {
    return this.httpClient.get<any>(url,
      {
        headers : header,
        params : params
      }
    );
  }

  public requestPost(url: string):Observable<any> {
    return this.httpClient.get<any>(url);
  }

  public requestPostWithHeader(url: string, header: any):Observable<any> {
    return this.httpClient.get<any>(url,
      {
        headers : header
      }
    );
  }

  public requestPostWithHeaderAndParams(url: string, header: any, params: any):Observable<any> {
    return this.httpClient.get<any>(url,
      {
        headers : header,
        params : params
      }
    );
  }
}
