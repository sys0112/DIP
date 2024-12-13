import { Injectable, Output, EventEmitter } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  @Output() noti = new EventEmitter<any>();

  private apiUrl = 'http://182.213.27.103:50016/docs';

  constructor(private http: HttpClient) {}

  // Method to fetch email from the server
  getEmail(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }
}
