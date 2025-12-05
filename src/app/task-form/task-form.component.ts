import {Component, EventEmitter, Output} from '@angular/core';

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.scss']
})
export class TaskFormComponent {
  taskText: string = '';
  @Output() newTask = new EventEmitter();
  addNewTask(): void {
  if(this.taskText.trim()){
    this.newTask.emit(this.taskText);
    this.taskText = ''
  }
  }
}
