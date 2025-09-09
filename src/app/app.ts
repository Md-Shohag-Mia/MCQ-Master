// app.component.ts
import { Component } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { Profile } from './profile/profile';
import { Header } from './header/header';
import { NgIf } from '@angular/common';



@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Header, NgIf],
  templateUrl: '../app/app.html',
    styles: '../app/app.css'
})
export class App {
    isLoginPage = false;

    constructor(private router:Router){
      this.router.events.subscribe(event=>{
        if (event instanceof NavigationEnd){
          this.isLoginPage = event.url =='/login';
        }
      });
    }

}


