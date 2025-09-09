import { CommonModule, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { Route, Router, RouterLink, RouterOutlet } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from '../../auth/auth-service';


@Component({
  selector: 'app-exam-category',
  imports: [RouterLink,CommonModule],
  templateUrl: './exam-category.html',
  styleUrl: './exam-category.css'
})
export class ExamCategory {
  categoryId: number = 0;
  examTypes: any[] = [];

  constructor(private route: ActivatedRoute, private router: Router, private authService: AuthService) { }

  ngOnInit() {
    this.categoryId = + this.route.snapshot.paramMap.get('categoryId')!;

    // Example: load different exam types depending on category
    if (this.categoryId === 1) {
      this.examTypes = [
        { id: 101, name: 'ফ্রি সাপ্তাহিক মডেল টেস্ট', live: true },
        { id: 102, name: '৪৭তম বিসিএস ফাইনাল মডেল টেস্ট ও রিভিশন' },
        { id: 103, name: 'ডেইলি কুইজ [১৪০ দিনের রুটিনের অংশ]' }
      ];
    }
    // Example: load different exam types depending on category
    if (this.categoryId === 2) {
      this.examTypes = [
        { id: 101, name: 'ডেইলি কুইজ' },
        { id: 102, name: 'ডেইলি কুইজ রিভিশন' },
        { id: 103, name: 'নতুনদের বিসিএস (১৮০ দিন)' }
      ];
    }
    // Example: load different exam types depending on category
    if (this.categoryId === 3) {
      this.examTypes = [
        { id: 101, name: 'প্রাইমারি জব সলুশন' },
        { id: 102, name: 'NTRCA জব সলুশন' },
        { id: 103, name: 'বিসিএস জব সলুশন' }
      ];
    }
    // Example: load different exam types depending on category
    if (this.categoryId === 4) {
      this.examTypes = [
        { id: 101, name: 'প্রাইমারি ডেইলি কুইজ' },
        { id: 102, name: 'NTRCA ডেইলি কুইজ' },
        { id: 103, name: 'প্রাইমারি ও NTRCA মডেল টেস্ট' }
      ];
    }
  } 
  goBack() {
    this.router.navigate(['/dashboard']);
  }
}
