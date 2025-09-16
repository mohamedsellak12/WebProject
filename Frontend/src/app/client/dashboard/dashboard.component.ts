import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { LogoutComponent } from '../../pages/logout/logout.component';
import { RouterModule } from '@angular/router';
import { SidebarComponent } from '../../shared/sidebar/sidebar.component';

@Component({
  selector: 'app-dashboard',
  imports: [RouterModule, SidebarComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  user:any;
  constructor(private authService:AuthService){}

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
