import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  taskArray: Array<{ id: number, text: string, completed: boolean }> = [];

  addTask(task: string) {
    const newTask = {
      id: this.taskArray.length + 1,
      text: task,
      completed: false
    }
    this.taskArray.push(newTask);
  }

  onToggleComplete(id: number) {
    const findTask = this.taskArray.find(task => task.id === id);
    if (findTask) {
      findTask.completed = !findTask.completed;
    }
  }

  deleteTaskFromArray(id: number) {
    this.taskArray = this.taskArray.filter(task => task.id !== id);
  }
}
