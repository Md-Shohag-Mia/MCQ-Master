import { Component, OnInit } from '@angular/core';
import { CommonModule, NgFor } from '@angular/common';
import { AuthService } from '../auth/auth-service';
import { User } from '../models/user.model';
import { Router } from '@angular/router';


@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [NgFor],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css'
})
export class UserList implements OnInit{
  users: User[] = [];
  constructor(private authService: AuthService, private router: Router){}

  ngOnInit(): void {
    this.users = this.authService.getUsers();
  }
  goBack(){
    this.router.navigate(['/dashboard']);
  }
}
