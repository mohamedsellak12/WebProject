import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ChangeDetectorRef, Component, ElementRef, HostListener, Inject, OnInit, PLATFORM_ID, ViewChild } from '@angular/core';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { LogoutComponent } from '../../pages/logout/logout.component';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule,RouterModule,LogoutComponent],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit {
menuOpen:boolean = false;
checkToken: boolean=false;
  @ViewChild('menu') menuRef!: ElementRef;
  @ViewChild('menuButton') menuButtonRef!: ElementRef;
  user:any=null
 constructor(public authService:AuthService , private router:Router , private cdr: ChangeDetectorRef) {
  this.authService.getUser().subscribe(user => {
      this.user = user;
    });
 
 }

ngOnInit(): void {

  this.authService.isAuthenticated$.subscribe((state) => {
    console.log("auth state" ,state ,this.checkToken)
      this.checkToken = state;
      this.cdr.detectChanges()
    });
  
   this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.menuOpen = false;
      }
    });
}
getInitial():string{
     if (this.user.role === 'client' && this.user?.client?.prenom) {
      const char:string=this.user?.client.nom.charAt(0).toUpperCase()+this.user?.client.prenom.charAt(0).toUpperCase()
    return char ;
  } else if (this.user.role === 'organisateur' && this.user?.organisateur?.entreprise) {
    return this.user.organisateur.entreprise.charAt(0).toUpperCase();
  }
  return  this.user?.username.charAt(0).toUpperCase() ;
  }


  goToUserInfos():string{
    if(this.user.role === 'client'){
      return '/client/profile';
    }else if(this.user.role === 'organisateur'){
      return '/organisateur/profile'
    }
    return'/admin/profile'
  }
  goToUserPassword():string{
    if(this.user.role === 'client'){
      return '/client/password';
    }else if(this.user.role === 'organisateur'){
      return '/organisateur/password';
    }
    return'/admin/password';
  }
  goToDashboard():string{
  if(this.user.role==='client'){
    return '/client'
  }else if(this.user.role==='organisateur'){
    return '/organisateur'
  }else{
    return '/admin'
  }
}


  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }
   closeMenu() {
    this.menuOpen = false;
  }
  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent) {
    const clickedInsideMenu = this.menuRef?.nativeElement.contains(event.target);
    const clickedMenuButton = this.menuButtonRef?.nativeElement.contains(event.target);
    
    if (!clickedInsideMenu && !clickedMenuButton) {
      this.closeMenu();
    }
  }
}
