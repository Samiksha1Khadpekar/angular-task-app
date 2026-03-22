import { Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {submittedTask} from '../task.model'
@Component({
  selector: 'app-new-task',
  templateUrl: './NewTask.html',
  styleUrl: './NewTask.css',
  standalone: true,
  imports: [FormsModule],
})
export class NewTask {
  @Output() cancel = new EventEmitter<void>();
  @Output() add = new EventEmitter<submittedTask>();
  title: string = '';
  duedate: string = '';
  // with Signals
  summary = signal('');

  onCancel() {
    this.cancel.emit();
  }

  onSubmit() {
    this.add.emit({
      title: this.title,
      duedate: this.duedate,
      summary: this.summary(),
    });
  }
}
