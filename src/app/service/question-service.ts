import { Injectable } from '@angular/core';
import { Question } from '../models/question';

@Injectable({
  providedIn: 'root'
})
export class QuestionService {
  private storageKey = 'questions';

  constructor(){}

  getQuestions(): Question[]{
    return JSON.parse(localStorage.getItem(this.storageKey) ||'[]');
  }

  addQuestion(question: Question){
    const questions = this.getQuestions();
    questions.push(question);
    localStorage.setItem(this.storageKey, JSON.stringify(questions));
  }
  updateQuestion(index: number, updateQuestion: Question){
    const questions = this.getQuestions();
    questions[index] = updateQuestion;
    localStorage.setItem(this.storageKey, JSON.stringify(questions));
  }
  deleteQuestion(index: number){
    const questions = this.getQuestions();
    questions.splice(index, 1);
    localStorage.setItem(this.storageKey, JSON.stringify(questions));
  }
}
