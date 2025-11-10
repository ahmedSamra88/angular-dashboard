import { Component, input } from '@angular/core';
import { Task as TicketModel } from './task.model';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-ticket',
  imports: [DatePipe],
  templateUrl: './ticket.html',
  styleUrl: './ticket.css',
})
export class Ticket {

   ticket=input.required<TicketModel>();
   toggleStatus() {
     this.ticket().status = this.ticket().status === 'open' ? 'closed' :  'open';
    }
}
