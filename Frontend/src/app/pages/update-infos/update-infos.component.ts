import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { LoadingComponent } from "../../shared/loading/loading.component";


@Component({
  selector: 'app-update-infos',
  imports: [CommonModule, FormsModule, LoadingComponent],
  templateUrl: './update-infos.component.html',
  styleUrl: './update-infos.component.css'
})
export class UpdateInfosComponent  {
  user:any={}
  role:string='';
  message:string|null=null
  loading:boolean=false

  constructor(private authService:AuthService){
     authService.getUser().subscribe({
      next:(res)=>{
        this.user=res;
        this.role=res.role
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }
  onSubmit() {
    this.loading=true
    this.authService.updateUserInfos(this.user).subscribe({
      next: (res) => {
        this.loading=false
        console.log(res);
        this.message=res.message
      },
      error:( err) =>{
        this.loading=false
        console.error(err)

      } 
    });
  }
  getInitial():string{
     if (this.role === 'client' && this.user?.client?.prenom) {
    return this.user.client.prenom.charAt(0).toUpperCase();
  } else if (this.role === 'organisateur' && this.user?.organisateur?.entreprise) {
    return this.user.organisateur.entreprise.charAt(0).toUpperCase();
  }
  return '?';
  }
  closeModal(){
    this.message=null
  }

}