import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { CustomerInfoComponent } from './customer-info/customer-info.component';
import { AddCustomerComponent } from './add-customer/add-customer.component';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';

const routes: Routes = [
  {path:"",component:LoginComponent , pathMatch: 'full' },
  {path:"customerInfo",component:CustomerInfoComponent},
  {path:"addCustomer",component:AddCustomerComponent},
  {path:"addCustomer/:customerId",component:AddCustomerComponent},
  {path:"forgot-password",component:ForgotPasswordComponent},
  {path:"reset-password",component:ResetPasswordComponent},
  {path:"sign-up",component:SignupComponent},
  { path: 'dashboard', component: DashboardComponent },
  { path: 'profile', component: ProfileComponent }
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
