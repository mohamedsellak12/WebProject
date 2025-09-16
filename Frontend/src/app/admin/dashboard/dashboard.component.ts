import { Component, OnInit } from '@angular/core';
import { LogoutComponent } from '../../pages/logout/logout.component';
import { AuthService } from '../../services/auth.service';
import { RouterModule } from '@angular/router';
import { SidebarComponent } from '../../shared/sidebar/sidebar.component';

@Component({
  selector: 'app-dashboard',
  imports: [RouterModule,SidebarComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit{
  admin:any

  constructor(private authService:AuthService){ }
  ngOnInit(): void {
      this.authService.getUser().subscribe({
        next:(res)=>{
          this.admin=res
        }
      })
  }
}
