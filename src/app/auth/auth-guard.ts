import { CanActivateFn, Router, CanLoadFn } from '@angular/router';
import { inject, Inject } from '@angular/core';
import { AuthService } from './auth-service';


 
  const checkLogin = (): boolean =>{
    const authService = inject(AuthService);
  const router = inject(Router);
    if(!authService.isLoggedIn()){
    router.navigate(['/login']);
    return false;
  }  
  return true;
};
export const authGuard: CanActivateFn & CanLoadFn = () => checkLogin();

