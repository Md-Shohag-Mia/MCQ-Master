import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private storageKey = 'users';
  private currentUserKey = 'currentUser';

  
  constructor(private router: Router){}

  getUsers(): User[]{
    return JSON.parse(localStorage.getItem(this.storageKey)||'[]');
  }

  saveUser(user: User){
    const users = this.getUsers();
    users.push(user);
    localStorage.setItem(this.storageKey, JSON.stringify(users));
  }
  
  login(userName: string, password: string): boolean{
    const users = this.getUsers();
    const found = users.find(
      u=>u.userName === userName && u.password === password
    );
    if(found){
      localStorage.setItem(this.currentUserKey, JSON.stringify(found));
      return true;
    }
    return false;
  }
  getCurrentUser(): User|null{
    const user = localStorage.getItem(this.currentUserKey);
    return user?JSON.parse(user):null;
  }
  isLoggedIn(): boolean{
    return !!localStorage.getItem(this.currentUserKey);
  }
  logout() {
    localStorage.removeItem(this.currentUserKey);
    this.router.navigate(['/login']);
  }
}
