import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Client } from 'src/app/core/models/client.model';
import { Invoice } from 'src/app/core/models/invoice.model';
import { ClientService } from 'src/app/core/services/client.service';

@Component({
  selector: 'app-view-invoices',
  templateUrl: './view-invoices.component.html',
  styleUrls: ['./view-invoices.component.css']
})
export class ViewInvoicesComponent implements OnInit {

  clientInvoice: Invoice[] = []
  totalClients: number = 50
  currentPage = 1;
  pageSize = 3;
  totalPages: number = 0
  numbers: number[] = [];
  lastPage: number = 0
  firstPage: number = 0
  clientid: string = ''
  clientData: Client | undefined
  constructor(
    private activeRoute: ActivatedRoute,
    private clientSer: ClientService,
   
  ) {

  }

  ngOnInit(): void {

    this.clientid = this.activeRoute.snapshot.paramMap.get("clientid") || ""
    this.clientSer.getClientId(Number(this.clientid)).subscribe((res) => {
      this.clientData = res
    })
    this.loadClients()

  
  }

  loadClients() {
    this.clientSer.getInvoicesByClientPaginated(this.currentPage, this.pageSize, this.clientid).subscribe((response: any) => {
      this.clientInvoice = response.body.data || []
      console.log("getClientsPaginated", this.clientInvoice);
      this.firstPage = response.body.first
      this.lastPage = response.body.last
      this.totalPages = response.body.pages

      this.numbers = Array.from({ length: this.totalPages }, (_, i) => i + 1);
    })
  }



  nextPage() {
    this.currentPage++
    this.loadClients()
  }

  prePage() {
    this.currentPage--
    this.loadClients()
  }

  changePage(num: number) {
    this.currentPage = num;
    this.loadClients()
  }





}
