import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { LoadingComponent } from "../../shared/loading/loading.component";

@Component({
  selector: 'app-reset-password',
  imports: [ReactiveFormsModule, CommonModule, RouterModule, LoadingComponent],
  templateUrl: './reset-password.component.html',
  styleUrl: './reset-password.component.css'
})
export class ResetPasswordComponent implements OnInit {
  form:FormGroup
  token: string;
  email: string;
  message: string|null=null;
  error: string|null=null;
  loading:boolean=false
  constructor(
    private route:ActivatedRoute ,
    private fb:FormBuilder,
    private authService:AuthService
  ){
    this.form=this.fb.group({
       password: ['', [Validators.required, Validators.minLength(8)]],
      password_confirmation: ['', Validators.required]
    })
    this.token=''
    this.email=''
  }


  ngOnInit(): void {
       this.token = this.route.snapshot.paramMap.get('token') || '';
    this.email = this.route.snapshot.queryParamMap.get('email') || '';
  }
  resetPassword(){
    this.loading=true
    const formData = {
      token: this.token,
      email: this.email,
      password: this.form.value.password,
      password_confirmation: this.form.value.password_confirmation
    };
    this.authService.resetPassword(formData).subscribe({
      next:(res)=>{
        this.loading=false
        this.message = res.message || 'Mot de passe réinitialisé avec succès';
        this.error = null;
      },
      error:(err)=>{
        this.loading=false
         this.error = err.error?.message || 'Une erreur est survenue';
         this.message = null;
      }
    })

  }
}
