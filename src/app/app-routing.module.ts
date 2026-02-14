import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ClientFormComponent } from './features/clients/client-form/client-form.component';
import { InvoiceFormComponent } from './features/invoice/invoice-form/invoice-form.component';
import { ClientListComponent } from './features/clients/client-list/client-list.component';
import { InvoiceListComponent } from './features/invoice/invoice-list/invoice-list.component';
import { ViewInvoicesComponent } from './features/clients/view-invoices/view-invoices.component';
import { SearchInvoiceComponent } from './features/invoice/search-invoice/search-invoice.component';
import { DashboardComponent } from './features/dashboard/dashboard/dashboard.component';
import { SignupFormComponent } from './admin/signup-form/signup-form.component';
import { LoginFormComponent } from './admin/login-form/login-form.component';


const routes: Routes = [
  {
    path:'',
    component: DashboardComponent
  },
  {
    path:"client-form",
    component: ClientFormComponent
  },
   {
    path:"invoice-form",
    component: InvoiceFormComponent
  },{
    path: "client-list",
    component : ClientListComponent
  },{
    path: "invoice-list",
    component: InvoiceListComponent
  },{
    path: "client-invoices/:clientid",
    component:ViewInvoicesComponent
  },
  {
    path : "client/invoice-form/:invoiceid",
    component:InvoiceFormComponent
  },{
    path:"add-invoice/:id",
    component:InvoiceFormComponent
  },{
    path: "search-invoice",
    component: SearchInvoiceComponent
  },
  {
    path : "dashboard",
    component : DashboardComponent
  },{
    path: 'signup-form',
    component: SignupFormComponent
  },{
    path: 'login-form',
    component: LoginFormComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
