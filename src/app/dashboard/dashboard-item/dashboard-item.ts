import { Component } from '@angular/core';
import { Traffic } from "../traffic/traffic";
import { ServerStatus } from "../server-status/server-status";
import { Wrapper } from "./wrapper/wrapper";
import { Tickets } from "../ticket/tickets/tickets";

@Component({
  selector: 'app-dashboard-item',
  imports: [Traffic, ServerStatus, Wrapper, Tickets],
  templateUrl: './dashboard-item.html',
  styleUrl: './dashboard-item.css',
})
export class DashboardItem {

}
