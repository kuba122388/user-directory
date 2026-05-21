import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root',
})
export class UserService {

  private http = inject(HttpClient)
  private url = "https://jsonplaceholder.typicode.com/users"

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.url).pipe(
      catchError((err) => throwError(() => {
        console.log(err)
        return new Error("Problem with fetching data")
      }))
    )
  }
}
