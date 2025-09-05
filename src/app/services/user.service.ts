import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface User {
  id: number;
  userName: string;
  email: string;
  passwordHash: string;
  role: string;
}
@Injectable({
  providedIn: 'root'
})
export class UserService {


   private apiKey = '9aef36951592a4fbe3cfca62e15b68b0';
   private wetherUrl = 'https://api.openweathermap.org/data/2.5/weather';  
  private apiUrl = "https://localhost:7148/api/User";

  constructor(private http: HttpClient) { }

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

  getUser(id: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${id}`);
  }

  addUser(user: User): Observable<User> {
    return this.http.post<User>(this.apiUrl, user);
  }

  updateUser(id: number, user: User): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/${id}`, user);
  }

  deleteUser(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  getwether(city:string):Observable<any>{
    return this.http.get(`${this.wetherUrl}?q=${city}&appid=${this.apiKey}&units=metric`);
  }
}
