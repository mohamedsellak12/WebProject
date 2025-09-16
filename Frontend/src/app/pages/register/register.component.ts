import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Route, Router, RouterModule } from '@angular/router';
import { LoadingComponent } from "../../shared/loading/loading.component";

@Component({
  selector: 'app-register',
  imports: [FormsModule, CommonModule, RouterModule, LoadingComponent],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  constructor(private authService:AuthService ){}
  private router=inject(Router)


  formData:any={
    username:'',
    email:'',
    password:'',
    password_confirmation:'',
    role:''
  }
  errors:any=null
  loading:boolean=false

  onSubmit(){
    this.loading=true

    console.log(this.formData)
    this.authService.registre(this.formData).subscribe({
      next: (res)=>{
        this.router.navigate(['/login'])
      },
      error: (err) =>{
        this.errors=err.error;
        this.loading=false
        console.error('Erreur lors de l’inscription', err.error, this.errors);
      } 

        
    })
  }

}
