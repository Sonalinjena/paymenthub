import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './Modules/home/home.component';
import { LoginComponent } from './Modules/login/login.component';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout.component';
import { AppLayoutComponent } from './layouts/app-layout/app-layout.component';

const routes: Routes = [
  {
    path: '',
    component: AuthLayoutComponent,
    children: [
      { path: 'login', component: LoginComponent },
      { path: '', redirectTo: 'login', pathMatch: 'full' }
    ]
  },
  {
    path: '',
    component: AppLayoutComponent,
    children: [
      {
        path: 'billing',
        loadChildren: () => import('./Modules/billing/billing.module').then((m) => m.BillingModule),
        data: { breadcrumb: 'Billing' },
      },
      {
        path: 'configuration',
        loadChildren: () => import('./Modules/configuration/configuration.module').then((m) => m.ConfigurationModule),
        data: { breadcrumb: 'Configuration' },
      },
      {
        path: 'reports',
        loadChildren: () => import('./Modules/reports/reports.module').then((m) => m.ReportsModule),
        data: { breadcrumb: 'Reports' },
      },
      {
        path: 'transactions',
        loadChildren: () => import('./Modules/transactions/transactions.module').then((m) => m.TransactionsModule),
        data: { breadcrumb: 'Transactions' },
      },
      {
        path: 'payments',
        loadChildren: () => import('./Modules/payments/payments.module').then((m) => m.PaymentsModule),
        data: { breadcrumb: 'Payments' },
      },
      {
        path: 'user-mgmt',
        loadChildren: () => import('./Modules/user-mgmt/user-mgmt.module').then((m) => m.UserMgmtModule),
        data: { breadcrumb: 'User Management' },
      },
       {
        path: 'merchant',
        loadChildren: () => import('./Modules/merchant-mgmt/merchant-mgmt.module').then((m) => m.MerchantMgmtModule),
        data: { breadcrumb: 'Merchant Management' },
      },
      {
        path: 'program-creation',
        loadChildren: () => import('./Modules/program/program.module').then((m) => m.ProgramModule),
        data: { breadcrumb: 'Program' },
      },
      {
        path: 'rental',
        loadChildren: () => import('./Modules/rental/rental.module').then((m) => m.RentalModule),
        data: { breadcrumb: 'Rental' },
      },
      {
        path: 'home',
        component: HomeComponent,
        data: { breadcrumb: 'HOME' }
      },

    ]
  },


];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
