import { Component, Input } from '@angular/core';
import { User } from '../../models/user';

@Component({
  selector: 'user-details-component', 
  imports: [],
  templateUrl: './user-details-component.html',
  styleUrl: './user-details-component.scss',
  standalone: true,  // Default is true from v19.0.0 but I set it anyways. Found on angular.dev :)
})
export class UserDetailsComponent {
  @Input() 
  user: User | null = null
}
