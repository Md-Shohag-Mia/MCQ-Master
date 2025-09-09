import { Component } from '@angular/core';
import { ActivatedRoute, Router, RouterModule, RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-exam-details',
  standalone: true,
  imports: [RouterModule,RouterOutlet],
  templateUrl: '../exam-details/exam-details.html',
  styleUrls: ['../exam-details/exam-details.css'],
})  
export class ExamDetails{
    examId: number | null = 0;

  constructor(private route: ActivatedRoute, private router: Router) {}
  ngOnInit(): void{
      const id = this.route.snapshot.paramMap.get('examId');
      this.examId = id ? Number(id) : null;
  }
  goBack(){
    this.router.navigate(['\dashboard']);
  }
}
