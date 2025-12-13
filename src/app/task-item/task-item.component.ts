import {Component, EventEmitter, Input, Output} from '@angular/core';

@Component({
  selector: 'app-task-item',
  templateUrl: './task-item.component.html',
  styleUrls: ['./task-item.component.scss']
})
export class TaskItemComponent {
  @Input() task: any;
  @Output() toggleComplete = new EventEmitter();
  @Output() deleteTask = new EventEmitter();

  markCompleted() {
    this.toggleComplete.emit(this.task.id);
  }

  deleteTaskArray() {
    this.deleteTask.emit(this.task.id);
  }
}
