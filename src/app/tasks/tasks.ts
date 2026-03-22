import { Component, Output, Input } from '@angular/core';
import { NewTask } from './new-task/NewTask';
import { Task } from './task/task';
import { dummyTasks } from './dummy-tasks';
import { TaskType,submittedTask } from './task.model';
@Component({
  selector: 'app-tasks',
  imports: [Task, NewTask],
  standalone: true,
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {
  @Input({ required: true }) userId!: string;
  @Input({ required: true }) name!: string;
  isAddTaskClicked: boolean = false;
  tasks: TaskType[] = dummyTasks;

  get selectedUserTasks(): TaskType[] {
    return this.tasks.filter((task) => task.userId === this.userId);
  }
  onTaskCompeletion(id: string) {
    this.tasks = this.tasks.filter((task) => task.id !== id);
  }

  onStartNewAddTask() {
    this.isAddTaskClicked = true;
  }
  onCancelAddTask(){ this.isAddTaskClicked = false;}

  onSubmitNewTask(task:submittedTask){
    this.tasks.push({
      id: new Date().getTime().toString(),
      userId: this.userId,
      dueDate: task.duedate,
      summary: task.summary,
      title: task.title
    })
    this.isAddTaskClicked = false
  }
}
