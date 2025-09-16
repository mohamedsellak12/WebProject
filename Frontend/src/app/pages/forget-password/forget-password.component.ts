import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-forget-password',
  imports: [FormsModule,CommonModule ,RouterModule],
  templateUrl: './forget-password.component.html',
  styleUrl: './forget-password.component.css'
})
export class ForgetPasswordComponent {
  email:string=''
  message:string|null=null
  error:string|null=null
  loading:boolean=false
  constructor(private authService:AuthService ,private router:Router){}



  
  onSubmit(){
    this.loading=true
    this.authService.forgetPassword(this.email).subscribe({
      next:(res)=>{
        this.loading=false
        this.message=res.message
        this.error=null
        console.log(res.message)
        console.log(this.email)
      },
      error:(err)=>{
        this.loading=false
        this.message=null
        this.error=err.error?.message
        console.log(err)
      }
    })
  }

}
