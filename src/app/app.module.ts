import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SearchBarComponent } from './shared/search-bar/search-bar.component';
import { TableComponent } from './shared/table/table.component';
import { StatusBadgeComponent } from './shared/status-badge/status-badge.component';
import { DashboardComponent } from './features/dashboard/dashboard/dashboard.component';
import { ClientListComponent } from './features/clients/client-list/client-list.component';
import { ClientFormComponent } from './features/clients/client-form/client-form.component';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ViewInvoicesComponent } from './features/clients/view-invoices/view-invoices.component';
import { ClientInfoComponent } from './client-info/client-info.component';
import { InvoiceFormComponent } from './features/invoice/invoice-form/invoice-form.component';
import { InvoiceListComponent } from './features/invoice/invoice-list/invoice-list.component';
import { SearchInvoiceComponent } from './features/invoice/search-invoice/search-invoice.component';
import { NavbarComponent } from './navbar/navbar.component';
import { LoginFormComponent } from './admin/login-form/login-form.component';
import { SignupFormComponent } from './admin/signup-form/signup-form.component';
import { enviroment } from 'src/enviroment/enviroment';
import { AngularFireAuthModule } from '@angular/fire/compat/auth';
import { AngularFireModule } from '@angular/fire/compat'
@NgModule({
  declarations: [
    AppComponent,
    SearchBarComponent,
    TableComponent,
    StatusBadgeComponent,
    DashboardComponent,
    ClientListComponent,
    ClientFormComponent,
    ViewInvoicesComponent,
    ClientInfoComponent,
    InvoiceFormComponent,
    InvoiceListComponent,
    SearchInvoiceComponent,
    NavbarComponent,
    LoginFormComponent,
    SignupFormComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    RouterModule,
    ReactiveFormsModule,
    HttpClientModule,
    CommonModule,
    FormsModule,
    AngularFireAuthModule,
    AngularFireModule,
    AngularFireModule.initializeApp(enviroment.firebase)
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
