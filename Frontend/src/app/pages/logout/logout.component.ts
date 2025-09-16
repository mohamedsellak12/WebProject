import { Component, inject } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { LoadingComponent } from "../../shared/loading/loading.component";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-logout',
  imports: [LoadingComponent ,CommonModule],
  templateUrl: './logout.component.html',
  styleUrl: './logout.component.css'
})
export class LogoutComponent {
  private authService=inject(AuthService)
  private router=inject(Router)
  loading:boolean=false

  logout(){
    this.loading=true
    this.authService.logout().subscribe({
      next:()=>{
        this.loading=false
        this.router.navigate(['/login'])
      },
      error:(err)=>{
        console.log(err)
        this.loading=false
      }
    })

  }
}
