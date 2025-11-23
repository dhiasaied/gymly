import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';
import { UserRole } from './models/user.model';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { ForgotPasswordComponent } from './components/forgot-password/forgot-password.component';
import { LayoutComponent } from './components/shared/layout/layout.component';
import { DirectorDashboardComponent } from './components/director/dashboard/dashboard.component';
import { DirectorSubscriptionsComponent } from './components/director/subscriptions/subscriptions.component';
import { DirectorRevenueComponent } from './components/director/revenue/revenue.component';
import { DirectorStatisticsComponent } from './components/director/statistics/statistics.component';
import { DirectorCoachesComponent } from './components/director/coaches/coaches.component';
import { DirectorEquipmentComponent } from './components/director/equipment/equipment.component';
import { DirectorEntriesComponent } from './components/director/entries/entries.component';
import { DirectorProfileComponent } from './components/director/profile/profile.component';
import { UserDashboardComponent } from './components/user/dashboard/dashboard.component';
import { UserSubscriptionComponent } from './components/user/subscription/subscription.component';
import { UserScheduleComponent } from './components/user/schedule/schedule.component';
import { UserBookingsComponent } from './components/user/bookings/bookings.component';
import { UserProgressComponent } from './components/user/progress/progress.component';
import { UserProgramsComponent } from './components/user/programs/programs.component';
import { UserChatComponent } from './components/user/chat/chat.component';
import { UserProfileComponent } from './components/user/profile/profile.component';
import { CoachDashboardComponent } from './components/coach/dashboard/dashboard.component';
import { CoachSessionsComponent } from './components/coach/sessions/sessions.component';
import { CoachProgramsComponent } from './components/coach/programs/programs.component';
import { CoachClientsComponent } from './components/coach/clients/clients.component';
import { CoachAvailabilityComponent } from './components/coach/availability/availability.component';
import { CoachChatComponent } from './components/coach/chat/chat.component';
import { CoachProfileComponent } from './components/coach/profile/profile.component';

const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'forgot-password', component: ForgotPasswordComponent },
  
  // Director routes
  {
    path: 'director',
    component: LayoutComponent,
    canActivate: [AuthGuard],
    data: { role: UserRole.DIRECTOR },
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DirectorDashboardComponent },
      { path: 'subscriptions', component: DirectorSubscriptionsComponent },
      { path: 'revenue', component: DirectorRevenueComponent },
      { path: 'statistics', component: DirectorStatisticsComponent },
      { path: 'coaches', component: DirectorCoachesComponent },
      { path: 'equipment', component: DirectorEquipmentComponent },
      { path: 'entries', component: DirectorEntriesComponent },
      { path: 'profile', component: DirectorProfileComponent }
    ]
  },
  
  // User routes
  {
    path: 'user',
    component: LayoutComponent,
    canActivate: [AuthGuard],
    data: { role: UserRole.USER },
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: UserDashboardComponent },
      { path: 'subscription', component: UserSubscriptionComponent },
      { path: 'schedule', component: UserScheduleComponent },
      { path: 'bookings', component: UserBookingsComponent },
      { path: 'progress', component: UserProgressComponent },
      { path: 'programs', component: UserProgramsComponent },
      { path: 'chat', component: UserChatComponent },
      { path: 'profile', component: UserProfileComponent }
    ]
  },
  
  // Coach routes
  {
    path: 'coach',
    component: LayoutComponent,
    canActivate: [AuthGuard],
    data: { role: UserRole.COACH },
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: CoachDashboardComponent },
      { path: 'sessions', component: CoachSessionsComponent },
      { path: 'programs', component: CoachProgramsComponent },
      { path: 'clients', component: CoachClientsComponent },
      { path: 'availability', component: CoachAvailabilityComponent },
      { path: 'chat', component: CoachChatComponent },
      { path: 'profile', component: CoachProfileComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
