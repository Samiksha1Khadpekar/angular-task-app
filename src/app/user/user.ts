import { Component, Input, Output, EventEmitter, output } from '@angular/core';
import { type UserType } from './user.model';
import { Card } from '../shared/card/Card';

@Component({
  selector: 'app-user',
  imports: [Card],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  // // gives angular solid idea that the property is necessary for the comp and must be assigned wherever its declared
  // @Input({ required: true }) avatar!: string;
  // @Input({ required: true }) name!: string;
  // @Input({required: true}) id!: string;

  @Input({required: true}) user!: UserType;
  @Input({required: true}) selected!: boolean;
  @Output() userSelected = new EventEmitter();

  // signal functions
  // avatar = input.required<string>();
  // name = input.required<string>();
  // selectedUser = output<string>();

  onSelectUser() {
    this.userSelected.emit(this.user.id);
  }
}
