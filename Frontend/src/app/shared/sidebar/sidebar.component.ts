import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import {  Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LogoutComponent } from '../../pages/logout/logout.component';

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule,RouterModule ,LogoutComponent],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent implements OnInit {
  user: any;
  checkToken: boolean=false;

  constructor(private authService:AuthService , private router:Router) {
    this.authService.getUser().subscribe(user => {
        this.user = user;
      });
}

ngOnInit(): void {

  this.authService.isAuthenticated$.subscribe((state) => {
      this.checkToken = state;
    });
  
   
}
goToDashBoard():string{
  if(this.user.role==='client'){
    return '/client'
  }else if(this.user.role==='organisateur'){
    return '/organisateur'
  }else{
    return '/admin'
  }
}
 goToUserInfos():string{
    if(this.user.role === 'client'){
      return '/client/profile';
    }else if(this.user.role === 'organisateur'){
      return '/organisateur/profile'
    }
    return'/admin/profile'
  }
  goToUserPassword():string{
    if(this.user.role === 'client'){
      return '/client/password';
    }else if(this.user.role === 'organisateur'){
      return '/organisateur/password';
    }
    return'/admin/password';
  }
    isActiveRoute(route: string): boolean {
  return this.router.url===route;
}

}
