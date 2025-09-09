import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Login } from './auth/login/login';
import { authGuard } from './auth/auth-guard';
import { examRoutes } from './exam/exam.routes';
import { Premium } from './exam/premium/premium';
import { Profile } from './profile/profile';
import { UserList } from './user-list/user-list';
import { QuestionForm } from './exam/question-form/question-form';
import { QuestionList } from './question-list/question-list';
import { ExamPage } from './exam/exam-page/exam-page';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'dashboard', component: Dashboard, canActivate: [authGuard] },
  { path: 'profile', component: Profile},
  { path: 'user-list', component: UserList},
  { path: 'exam', children: examRoutes },
  { path: 'premium', component: Premium },
  
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'dashboard' }
];
