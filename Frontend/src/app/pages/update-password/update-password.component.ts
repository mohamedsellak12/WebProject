import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LoadingComponent } from "../../shared/loading/loading.component";

@Component({
  selector: 'app-update-password',
  imports: [CommonModule, FormsModule, LoadingComponent],
  templateUrl: './update-password.component.html',
  styleUrl: './update-password.component.css'
})
export class UpdatePasswordComponent {
  data:{
    current_password:string,
    new_password:string,
    new_password_confirmation:string}={
      current_password:'',
    new_password:'',
    new_password_confirmation:''
    }
    loading:boolean=false
    message:string|null=null
    constructor(private authService:AuthService){}


    onSubmit(){
      this.loading=true
      this.authService.updateUserPassword(this.data).subscribe({
        next:(res)=>{
          this.loading=false
          console.log(res)
          this.message=res.message
        },
        error:(err)=>{
          this.loading=false
          console.log(err)
        }
      })
    }
    closeModal(){
      this.message=null
    }

}
