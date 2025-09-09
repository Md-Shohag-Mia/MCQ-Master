import { Routes } from '@angular/router';
import { ExamList } from './exam-list/exam-list';
import { ExamCategory } from './exam-category/exam-category';
import { ExamDetails } from './exam-details/exam-details';
import { Routine } from './routine/routine';
import { Results } from './results/results';
import { QuestionList } from '../question-list/question-list';
import { QuestionForm } from './question-form/question-form';
import { ExamPage } from './exam-page/exam-page';

export const examRoutes: Routes = [
    {
        path: '',
        component: ExamList // /exam
    },
    {
        path: ':categoryId',
        component: ExamCategory
    },
    {
        path: ':categoryId/:examId',
        component: ExamDetails,
        children: [
            { path: 'add-questions', component: QuestionForm },
            { path: 'question', component: QuestionList },
            { path: 'add-question', component: QuestionForm },
            { path: 'take-exam', component: ExamPage },
            { path: 'routine', component: Routine},
            { path: 'results', component: Results }
        ]
    }
];
