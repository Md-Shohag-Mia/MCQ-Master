import { Component } from '@angular/core';
import { Question } from '../models/question';
import { QuestionService } from '../service/question-service';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-question-list',
  imports: [NgFor,NgIf,FormsModule],
  templateUrl: './question-list.html',
  styleUrl: './question-list.css'
})
export class QuestionList {
    questions: Question[] = [];
    selectedQuestion: Question | null =null;
    selectedIndex: number | null =null;

    constructor(private questionService: QuestionService){}

    ngOnInit(){
      this.questions = this.questionService.getQuestions();
    }
    
    deleteQuestion(index: number){
      if(confirm('Are you sure to delete this question.')){
        this.questionService.deleteQuestion(index);
        this.questions = this.questionService.getQuestions();
      }
    }
    editQuestion(index: number){
        this.selectedIndex = index;

        this.selectedQuestion = {
          ...this.questions[index], options:[...this.questions[index].options]
        };
    }
    updateQuestionInList(){
      if(this.selectedIndex !=null && this.selectedQuestion){
        this.questionService.updateQuestion(this.selectedIndex, this.selectedQuestion);
        this.questions = this.questionService.getQuestions();
        this.cancelEdit();
      }
    }
    cancelEdit(){
      this.selectedQuestion = null;
      this.selectedIndex = null;
    }
}
