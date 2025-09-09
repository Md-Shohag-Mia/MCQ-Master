import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { OnInit } from '@angular/core';
import { AuthService } from '../auth/auth-service';


@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile {
  user = {
    fullName: '',
    userName: '',
    password: '',
    address: '',
    mobile: '',
  };
  constructor( private authService: AuthService, private router: Router){}
  
  onSubmit() {
    this.authService.saveUser(this.user);
    alert('Profile created successfully!');
    this.router.navigate(['/dashboard']);
  }
  goHome(){
    this.router.navigate(['/dashboard']);
  }
}
