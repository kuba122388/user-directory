import { Component, computed, inject, signal, Signal, WritableSignal } from '@angular/core';
import { UserService } from '../../services/user-service';
import { User } from '../../models/user';
import { toSignal } from '@angular/core/rxjs-interop';
import { UserDetailsComponent } from "../user-details-component/user-details-component";
import { BehaviorSubject, catchError, debounceTime, distinctUntilChanged, of } from 'rxjs';

@Component({
  selector: 'user-list-component',
  imports: [UserDetailsComponent],
  templateUrl: './user-list-component.html',
  styleUrl: './user-list-component.scss',
  standalone: true,
})
export class UserListComponent {
  private userService = inject(UserService)
  private searchSubject = new BehaviorSubject("")

  errorMessage = signal<string | null>(null);

  allUsers: Signal<User[] | undefined> = toSignal(this.userService.getUsers().pipe(
    catchError((err) => {
      this.errorMessage.set(err.message)
      return of([]);
    })
  ))
  chosenUser: WritableSignal<User | null> = signal(null)
  isLoading = computed(() => this.allUsers() === undefined);

  searchQuery = toSignal(
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged(),
    ),
    { initialValue: '' })

  filteredUsers = computed(() => {
    const query = this.searchQuery().toLowerCase()
    
    return this.allUsers()?.filter(
      user => user.name.toLowerCase().includes(query)
    ) ?? []
  })


  selectUser(user: User): void {
    this.chosenUser.set(user)
  }

  onSearch(value: string): void {
    this.searchSubject.next(value)
  }

}

