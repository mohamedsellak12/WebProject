import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LoadingComponent } from "../../shared/loading/loading.component";

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule, RouterModule, LoadingComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginForm: FormGroup;
  errorMessage: string = '';
  loading:boolean=false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }
  onSubmit(){
    this.loading=true
    if(this.loginForm.invalid)return
    this.authService.login(this.loginForm.value).subscribe({
                next: () => {
          this.authService.loadUser().subscribe(user => {
      this.loading = false;
      if (!user) {
        this.errorMessage = "Impossible de récupérer l'utilisateur";
        return;
      }

      const role = user.role;

      if (role === 'admin') {
        this.router.navigate(['/admin']);
      } else if (role === 'client') {
        this.router.navigate(['/client']);
      } else if (role === 'organisateur') {
        this.router.navigate(['/organisateur']);
      } else {
        this.router.navigate(['/']);
      }
    });
  },
  error: () => {
    this.loading = false;
    this.errorMessage = 'Email ou mot de passe incorrect';
  }
});

  }
}
