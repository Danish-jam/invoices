import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit{

  spinner : boolean = true
constructor(){

}


ngOnInit(): void {
    setTimeout(() => {
       this.spinner = false
    }, 3000);
}
}
