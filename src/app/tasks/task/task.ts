import { Component, Input, Output, EventEmitter } from '@angular/core';
import { TaskType } from '../task.model';
import { Card } from "../../shared/card/Card";
@Component({
  selector: 'app-task',
  templateUrl: './task.html',
  styleUrl: './task.css',
  standalone: true,
  imports: [Card],
})
export class Task {
  @Input({ required: true }) task!: TaskType;
  @Output() completed = new EventEmitter<string>();


  taskCompleted(){
    this.completed.emit(this.task.id)
  }
}
