import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth-service';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { User } from '../../models/user.model';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  userName: string = '';
  password: string = '';

  newUser: User = {
      fullName: '',
      userName: '',
      password: '',
      address: '',
      mobile: ''
    };

  errorMessage = '';
  showPassword: boolean = false;
  registerMode: boolean = false;

  constructor(private authService: AuthService, private router: Router){}

  onLogin(){
    const success = this.authService.login(this.userName, this.password);
    if(success){
      this.router.navigate(['/dashboard']);
    }else{
      this.errorMessage = "Invalid username or password";
    }
  }
  onRegister(): void{ 
    this.authService.saveUser(this.newUser);
      this.newUser = {
      fullName: '',
      userName: '',
      password: '',
      address: '',
      mobile: ''
    };
    this.registerMode = false;
    this.errorMessage = '';
    alert('Registration successful. You can login now');
  }
  toggleregisterMode(): void{
    this.registerMode = !this.registerMode;
    this.errorMessage = '';
  }
 }
