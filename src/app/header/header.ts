import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth/auth-service';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [NgIf],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header implements OnInit {
  user = {
    fullName: '',
    userName: '',
    password: '',
    address: '',
    mobile: ''
  }
  isSidebarOpen = false;

  selectedItem: 'profile' | 'homePage' = 'profile';

  selectItem(item: 'profile' | 'homePage') {
    this.selectedItem = item;
  }

  constructor(public authService: AuthService, public router: Router) {}

  currentUser: any = null;  
   ngOnInit() {
    this.currentUser = this.authService.getCurrentUser();
  }
   toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }
  goToHome() {
    this.router.navigate(['/home']);
    this.selectedItem = 'homePage';
  }

  goToProfile() {
    this.router.navigate(['/profile']);
  }
  onLogout() {
    this.authService.logout();
    this.currentUser = null;
    this.router.navigate(['/login']);
  }

  goToUserList() {
    this.router.navigate(['/user-list']);
  }
}
