import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { ForgotPasswordComponent } from './components/forgot-password/forgot-password.component';
import { LayoutComponent } from './components/shared/layout/layout.component';

// Director components
import { DirectorDashboardComponent } from './components/director/dashboard/dashboard.component';
import { DirectorSubscriptionsComponent } from './components/director/subscriptions/subscriptions.component';
import { DirectorRevenueComponent } from './components/director/revenue/revenue.component';
import { DirectorStatisticsComponent } from './components/director/statistics/statistics.component';
import { DirectorCoachesComponent } from './components/director/coaches/coaches.component';
import { DirectorEquipmentComponent } from './components/director/equipment/equipment.component';
import { DirectorEntriesComponent } from './components/director/entries/entries.component';
import { DirectorProfileComponent } from './components/director/profile/profile.component';

// User components
import { UserDashboardComponent } from './components/user/dashboard/dashboard.component';
import { UserSubscriptionComponent } from './components/user/subscription/subscription.component';
import { UserScheduleComponent } from './components/user/schedule/schedule.component';
import { UserBookingsComponent } from './components/user/bookings/bookings.component';
import { UserProgressComponent } from './components/user/progress/progress.component';
import { UserProgramsComponent } from './components/user/programs/programs.component';
import { UserChatComponent } from './components/user/chat/chat.component';
import { UserProfileComponent } from './components/user/profile/profile.component';

// Coach components
import { CoachDashboardComponent } from './components/coach/dashboard/dashboard.component';
import { CoachSessionsComponent } from './components/coach/sessions/sessions.component';
import { CoachProgramsComponent } from './components/coach/programs/programs.component';
import { CoachClientsComponent } from './components/coach/clients/clients.component';
import { CoachAvailabilityComponent } from './components/coach/availability/availability.component';
import { CoachChatComponent } from './components/coach/chat/chat.component';
import { CoachProfileComponent } from './components/coach/profile/profile.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    RegisterComponent,
    ForgotPasswordComponent,
    LayoutComponent,
    // Director
    DirectorDashboardComponent,
    DirectorSubscriptionsComponent,
    DirectorRevenueComponent,
    DirectorStatisticsComponent,
    DirectorCoachesComponent,
    DirectorEquipmentComponent,
    DirectorEntriesComponent,
    DirectorProfileComponent,
    // User
    UserDashboardComponent,
    UserSubscriptionComponent,
    UserScheduleComponent,
    UserBookingsComponent,
    UserProgressComponent,
    UserProgramsComponent,
    UserChatComponent,
    UserProfileComponent,
    // Coach
    CoachDashboardComponent,
    CoachSessionsComponent,
    CoachProgramsComponent,
    CoachClientsComponent,
    CoachAvailabilityComponent,
    CoachChatComponent,
    CoachProfileComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    CommonModule
  ],
  providers: [
    provideClientHydration()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
