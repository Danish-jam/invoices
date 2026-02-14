import { Component, OnInit } from '@angular/core';
import { Invoice } from 'src/app/core/models/invoice.model';
import { InvoiceService } from 'src/app/core/services/invoice.service';

@Component({
  selector: 'app-search-invoice',
  templateUrl: './search-invoice.component.html',
  styleUrls: ['./search-invoice.component.css']
})
export class SearchInvoiceComponent implements OnInit {

  searchInvoiceId: any | null = null;
  filteredInvoice: Invoice | null = null;
  invoiceData: any
  spinner : boolean = true
  constructor(private invoiceSer: InvoiceService) { }



  ngOnInit(): void {

  }



  searchInvoice() {

    // this.invoiceSer.getClientByPhone(this.searchInvoiceId).subscribe((res) => {
    //   this.invoiceData = res
    // });
  }

   onSearchChange(value: any): void {
    this.spinner = true;
    const trimmedValue = String(value).trim();
    console.log(trimmedValue);
    
    if (trimmedValue == '') {
      this.invoiceData = [];
      return;
    }
   this.invoiceSer.getInvoicesByClientId("0304586559").subscribe((res) =>  {
      this.invoiceData = res;
      console.log(res);
      
      this.spinner = false;
    });
   }


  deleteInvoice(id: any) {
    
  }

}
