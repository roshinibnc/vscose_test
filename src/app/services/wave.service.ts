import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WaveService {

  private baseUrl = 'https://api.wave.com/v1';
  private headers: HttpHeaders;

  constructor(private http: HttpClient) {
    this.headers = new HttpHeaders({
      'Authorization': `Bearer YOUR_API_KEY_HERE`, 
      'Content-Type': 'application/json'
    });
  }

  getBalance(): Observable<any> {
    return this.http.get(`${this.baseUrl}/balance`, { headers: this.headers });
  }


  sendPayout(mobile: string, amount: number, currency: string): Observable<any> {
    const body = {
      mobile,  
      amount,  
      currency 
    };
    return this.http.post(`${this.baseUrl}/payout`, body, { headers: this.headers });
  }
}
