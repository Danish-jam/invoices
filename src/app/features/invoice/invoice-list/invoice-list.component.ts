import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Client } from 'src/app/core/models/client.model';
import { Invoice } from 'src/app/core/models/invoice.model';
import { InvoiceService } from 'src/app/core/services/invoice.service';
import { jsPDF } from 'jspdf'
import { autoTable } from 'jspdf-autotable'

@Component({
  selector: 'app-invoice-list',
  templateUrl: './invoice-list.component.html',
  styleUrls: ['./invoice-list.component.css']
})
export class InvoiceListComponent implements OnInit {
  searchForm !: FormGroup;
  invoiceData!: Invoice[]
  clients: Client | undefined;
  totalClients: number = 50
  currentPage = 1;
  pageSize = 5;
  totalPages: number = 0
  numbers: number[] = [];
  lastPage: number = 0
  firstPage: number = 0
  pagnation: boolean = true
  invoiceId: number | null = null;
  showConfirm: boolean = false;

  constructor(private invoiceSer: InvoiceService,
    private fb: FormBuilder
  ) {

  }


  ngOnInit(): void {
    this.loadClients()
    this.searchForm = this.fb.group({
      date: [''],
      dueDate: [''],
      status: [''],
      clientId: ['']
    });


  }



  loadClients() {
    this.invoiceSer.getInvoicesPaginated(this.currentPage, this.pageSize).subscribe((response: any) => {
      this.invoiceData = response.body.data || []
      console.log("getClientsPaginated", this.invoiceData);
      this.firstPage = response.body.first
      this.lastPage = response.body.last
      this.totalPages = response.body.pages
      this.numbers = Array.from({ length: this.totalPages }, (_, i) => i + 1);
    })
  }

  get visiblePages(): number[] {
    const maxPages = 5;
    let start = Math.max(this.currentPage - Math.floor(maxPages / 2), 1);
    let end = start + maxPages - 1;

    if (end > this.totalPages) {
      end = this.totalPages;
      start = Math.max(end - maxPages + 1, 1);
    }

    const pages = [];
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  }

  nextPage() {
    this.currentPage++;
    this.loadClients();
  }

  prePage() {
    this.currentPage--;
    this.loadClients();
  }

  changePage(num: number) {
    this.currentPage = num;
    this.loadClients();
  }

  // deleteInvoice(invoice: any) {
  //   this.invoiceSer.deleteInvoice(invoice.id).subscribe((res) => {
  //     console.log(res);
  //     window.location.reload()
  //   })
  // }
  deleteInvoice(id: number) {
    this.invoiceId = id;
    this.showConfirm = true;
  }

  confirmDelete() {
    if (this.invoiceId !== null) {
      this.invoiceSer.deleteInvoice(this.invoiceId).subscribe((res) => {
        console.log(res);
        this.invoiceId = null;
        this.showConfirm = false;
        window.location.reload()
      })


    }
  }

  cancelDelete() {
    this.invoiceId = null;
    this.showConfirm = false;
  }


  onSearch() {
    const { date, dueDate, status, clientId } = this.searchForm.value;
    this.invoiceSer.searchInvoices(clientId, date, dueDate, status).subscribe((res: Invoice[]) => {
      this.invoiceData = res;
      this.pagnation = false
    });
  }



  generatePDF(invoice: Invoice) {
    if (!this.invoiceData || this.invoiceData.length === 0) {
      console.warn('No invoices to export');
      return;
    }

    const doc = new jsPDF();

    // Invoice header info
    doc.setFontSize(14);
    doc.text(`Invoice #${invoice.id}`, 14, 15);
    doc.setFontSize(10);
    doc.text(`Date: ${invoice.date}`, 14, 22);
    doc.text(`Due: ${invoice.dueDate}`, 14, 28);
    doc.text(`Status: ${invoice.status}`, 14, 34);

    // Build table body from invoice items
    const tableBody = invoice.items.map(item => [
      item.category,
      item.quantity,
      item.unitPrice.toFixed(2),
      (item.quantity * item.unitPrice).toFixed(2)
    ]);

    // Generate AutoTable with increased row height
    autoTable(doc, {
      head: [['Category', 'Qty', 'Price', 'Total']],
      body: tableBody,
      theme: 'grid',
      headStyles: {
        fillColor: [41, 128, 185],
        textColor: 255,
        fontStyle: 'bold',
        minCellHeight: 10,// header row height
        halign: 'center',
        valign: 'middle'
      },
      bodyStyles: {
        fontSize: 10,
        minCellHeight: 10,// body row height
        halign: 'center',
        valign: 'middle'
      },
      startY: 40,
      styles: { halign: 'center' }
    });

    doc.save(`invoice_${new Date().toISOString().slice(0, 10)}.pdf`);
  }



}