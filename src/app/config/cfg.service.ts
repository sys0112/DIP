import { Injectable } from '@angular/core';
import {Observable} from "rxjs";
import {HttpClient} from "@angular/common/http";

@Injectable({
  providedIn: 'root',
})
export class CfgService {
  constructor(private http: HttpClient) { }
  static IP_ADDRESS1 = `http://1.221.237.243:32766/web/api`;
  static IP_ADDRESS2 = `http://1.221.237.243:32766/web/api`;
  // static IP_ADDRESS1 = `http://localhost:8080/web/api`;
  // static IP_ADDRESS2 = `http://localhost:8080/web/api`;

  public getJSON(file: string): Observable<any> {
    return this.http.get("./assets/configs/" + file + ".json");
  }

  public getSettings(): void {
    this.getJSON(`setting`).subscribe( p => {
      CfgService.IP_ADDRESS1 = p;
      CfgService.IP_ADDRESS2 = p;
    });
  }
}
