import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-server-status',
  imports: [],
  templateUrl: './server-status.html',
  styleUrl: './server-status.css',
})
export class ServerStatus implements OnInit {
  Status = {
    online: 'text-white bg-green-500',
    offline: 'text-white bg-red-500',
  };
  currentStatus= this.Status.offline;
  loadPercentage = 70;
  statusMessage = 'Online';
  constructor(){
  }
  ngOnInit(){
    
    setInterval(() => {
      const random = Math.random();
      this.loadPercentage = Math.floor(random * 100);
      if(random > 0.5) {
        this.currentStatus = this.Status.online;
        this.statusMessage = 'Online';
      }else {
        this.currentStatus = this.Status.offline;
        this.statusMessage = 'Offline';
      }
    }, 3000);
  }
}
