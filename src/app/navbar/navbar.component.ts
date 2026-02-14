import { Component, OnInit } from '@angular/core';
import { AuthService } from '../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
user : boolean = false 
  constructor(private authSer : AuthService) {

  }
 ngOnInit(): void {
   this.user = this.authSer.isLoggedIn()
   console.log(this.user);
   
 }

  logout() {
      this.authSer.logout()
  }

}
