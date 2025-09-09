import { Component } from '@angular/core';
import { QuestionService } from '../../service/question-service';
import { Question } from '../../models/question';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-exam-page',
  imports: [NgFor,FormsModule, NgIf],
  templateUrl: './exam-page.html',
  styleUrl: './exam-page.css'
})
export class ExamPage {
  questions: Question[] = [];
  userAnswers: number[] = [];
  showResult = false;
  score = 0;
  constructor(private route: ActivatedRoute, private questionService: QuestionService){}

  ngOnInit() {
  const category = this.route.snapshot.paramMap.get('category');
  this.questions = this.questionService.getQuestions()
    .filter(q => q.category.toLowerCase() === category?.toLowerCase());
  this.userAnswers = new Array(this.questions.length).fill(-1);
}

  submitExam(){
    let correctCount = 0;
    this.questions.forEach((q,i)=>{
      if(this.userAnswers[i]===q.correct){
        correctCount++;
      }
    });
    this.score = correctCount;
    this.showResult = true;
  }
  
}
