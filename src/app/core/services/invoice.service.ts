import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Invoice } from '../models/invoice.model';
import { HttpClient } from '@angular/common/http';
import { Client } from '../models/client.model';
@Injectable({
  providedIn: 'root'
})
export class InvoiceService {

  constructor(private http: HttpClient) { }

  private baseUrl: string = 'http://localhost:4100/invoices'
  // 🔍 READ: Get all invoices (optionally with client expanded)
  getAllInvoices(): Observable<Invoice[]> {
    return this.http.get<Invoice[]>(`${this.baseUrl}?_expand=client`);
  }


  // 🔍 READ: Get invoices for a specific client
  getInvoicesByClient(clientId: number): Observable<Invoice[]> {
    return this.http.get<Invoice[]>(`${this.baseUrl}?clientId=${clientId}`);
  }


  // 🔍 READ: Get invoices for a specific client
  searchInvoices(clientId: string, date: string, dueDate: string, status: string): Observable<Invoice[]> {
    return this.http.get<Invoice[]>(
      `http://localhost:4100/invoices?clientId=${clientId}&date=${date}&dueDate=${dueDate}&status=${status}`
    );
  }

  getInvoicesByClientId(phone: string): Observable<Invoice[]> {
    return this.http.get<Invoice[]>(`http://localhost:4100/?Phone=${phone}&_expand=client`);
  }

  getTop10PaidInvoices(): Observable<Invoice[]> {
    return this.http.get<Invoice[]>(
      `${this.baseUrl}?status=paid&_expand=client&_limit=10&_sort=id&_order=desc`
    );
  }

  // 🔍 READ: Get one invoice by ID
  getInvoiceById(id: string): Observable<Invoice> {
    return this.http.get<Invoice>(`${this.baseUrl}/${id}`);
  }

  // ➕ CREATE: Add new invoice
  createInvoice(invoice: Omit<Invoice, 'id'>): Observable<Invoice> {
    return this.http.post<Invoice>(this.baseUrl, invoice);
  }

  // ✏️ UPDATE: Update invoice
  updateInvoice(invoiceid: string, invoice: Invoice): Observable<Invoice> {
    return this.http.put<Invoice>(`${this.baseUrl}/${invoiceid}`, invoice);
  }

  // ❌ DELETE: Remove invoice
  deleteInvoice(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }


  getInvoicesPaginated(page: number, limit: number) {
    return this.http.get<any[]>(`http://localhost:4100/invoices`, {
      params: {
        _page: page.toString(),
        _per_page: limit.toString()  // Or _limit if your backend expects that
      },
      observe: 'response'  // To access headers like X-Total-Count
    });
  }



}
