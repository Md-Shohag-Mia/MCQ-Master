import { Component } from '@angular/core';
import { QuestionService } from '../../service/question-service';
import { Question } from '../../models/question';
import { FormsModule } from '@angular/forms';
import { NgFor } from '@angular/common';
;

@Component({
  selector: 'app-question-form',
  imports: [FormsModule, NgFor],
  templateUrl: './question-form.html',
  styleUrl: './question-form.css'
})
export class QuestionForm {
    title = '';
    category = '';
    options = [{ text: '' }, { text: '' }, { text: '' }, { text: '' }];

    correct = 0;
    categories = ['Math', 'English', 'Gk', 'Bangla'];

    constructor(private questionService: QuestionService){}

    submitForm(){
      const newQuestion: Question = {
        title: this.title,
        category: this.category,
        options: this.options,
        correct: this.correct
      }
      this.questionService.addQuestion(newQuestion);

      this.title = '';
      this.category = '';
      this.options = [{ text: '' }, { text: '' }, { text: '' }, { text: '' }];

      this.correct = 0;
      alert('Question Saved');
    }
}
