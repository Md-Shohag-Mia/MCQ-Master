import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../auth/auth-service';


@Component({
  selector: 'app-exam-list',
  imports: [RouterLink, NgFor],
  templateUrl: './exam-list.html',
  styleUrl: './exam-list.css'
})
export class ExamList {
  exams = [
    { id: 1, name: '৪৭তম বিসিএস প্রস্তুতি' },
    { id: 2, name: 'নতুনদের বিসিএস প্রস্তুতি' },
    { id: 3, name: 'সাবজেক্ট কেয়ার' },
    { id: 4, name: 'জব সল্যুশন' }
  ];

  constructor(private authService: AuthService, private router: Router) {}

  goBack(){
    this.router.navigate(['/dashboard']);
  }
}