import { Component } from '@angular/core';
import { Task as TicketModel } from '../task.model';
import { NewTicket } from "../new-ticket/new-ticket";
import { Ticket } from "../ticket";

@Component({
  selector: 'app-tickets',
  imports: [NewTicket, Ticket],
  templateUrl: './tickets.html',
  styleUrl: './tickets.css',
})
export class Tickets {
tickets:TicketModel[] = [];
  isOpenDialog = false;
  openDialog() {
    this.isOpenDialog = !this.isOpenDialog;
  }
  onAddTicketed(task:any) {
    console.log('New Task Added:', task);
    this.tickets.push(task);
    this.isOpenDialog = false;
  }
   
}
