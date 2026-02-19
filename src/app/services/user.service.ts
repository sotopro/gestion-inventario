import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { User } from '../interfaces/users.interface';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private http = inject(HttpClient); // inject() moderno - sin contructor
  private apiUrl = 'https://jsonplaceholder.typicode.com/users';

  getUsers() {
    return this.http.get<User[]>(this.apiUrl);
  }

  createUser(user: Omit<User, 'id'>) {
    return this.http.post<Omit<User, 'id'>>(this.apiUrl, user);
  }
}
