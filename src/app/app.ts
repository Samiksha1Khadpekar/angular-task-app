import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { User } from './user/user';
import { Tasks } from './tasks/tasks';
import { DUMMY_USERS } from './dummy-users';

type UserType = { avatar: string; name: string; id: string };
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, User, Tasks],
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('angular-study-app');
  users: UserType[] = DUMMY_USERS;
  selectedUserid!: string;

  get selectedUser() {
    return this.users.find((user) => user.id === this.selectedUserid)
  }

  onSelectUser(id: string) {
    console.log(`user clicked data ${id}`);
    this.selectedUserid = id;
  }
}
