import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Task } from '../task.model';

@Component({
  selector: 'app-new-ticket',
  imports: [FormsModule],
  templateUrl: './new-ticket.html',
  styleUrl: './new-ticket.css',
})
export class NewTicket {
  task:Task={
    id: 0,
    title: '',
    request: '',
    status: 'open',
    createdAt: new Date(),
    updatedAt: new Date(),
  };
    addTask=output<Task>();
    submitTask() {
      this.addTask.emit(this.task);
    }

}
