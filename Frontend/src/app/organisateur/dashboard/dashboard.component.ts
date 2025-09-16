import { Component, inject, OnInit } from '@angular/core';
import { LogoutComponent } from '../../pages/logout/logout.component';
import { AuthService } from '../../services/auth.service';
import { SidebarComponent } from "../../shared/sidebar/sidebar.component";
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [SidebarComponent , SidebarComponent,RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  user: any;
  private authService=inject(AuthService)
  ngOnInit(): void {
      this.fetchUser()
  }
  fetchUser(){
    this.authService.getUser().subscribe({
      next:(res) =>{
          this.user=res
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }

}
