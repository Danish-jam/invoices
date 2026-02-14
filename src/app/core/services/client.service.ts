import { Injectable } from '@angular/core';
import { Client } from '../models/client.model';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ClientService {


  constructor(private http: HttpClient) { }


  // json-server --watch db.json --port 4100

  private apiUrl: string = 'http://localhost:4100/'

  // http://localhost:4100/clients?phone=12345678920

  getClientsPaginated(page: number, limit: number) {
    return this.http.get<any[]>(`http://localhost:4100/clients`, {
      params: {
        _page: page.toString(),
        _per_page: limit.toString()
      },
      observe: 'response' // to get total count from headers
    });
  }

searchClientByPhone(phone: string) {
  return this.http.get<any[]>(`http://localhost:4100/clients?phone=${phone}`);
}

  // https://www.npmjs.com/package/jspdf


  getClient(): Observable<Client[]> {
    return this.http.get<Client[]>(this.apiUrl + 'clients')
  }

  getClientWithInvoices(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}clients/${id}?_embed=invoices`);
  }

  postClient(newClient: Client): Observable<Client[]> {
    return this.http.post<Client[]>(`${this.apiUrl}clients`, newClient)
  }

  deleteClient(clientId: number): Observable<Client[]> {
    return this.http.delete<Client[]>(`${this.apiUrl}clients/${clientId}`)
  }

  getClientId(id: number): Observable<Client> {
    return this.http.get<Client>(`${this.apiUrl}clients/${id}`)
  }

  updateClient(Id: number, updateClient: Client) {
    return this.http.put<Client>(`${this.apiUrl}clients/${Id}`, updateClient);
  }
  getClientByPhone(phone: string): Observable<Client[]> {
    return this.http.get<Client[]>(`${this.apiUrl}clients?q=${phone}`);
  }




  getInvoicesByClientPaginated(page: number, limit: number, clientId: string) {
    return this.http.get<any[]>(`http://localhost:4100/invoices`, {
      params: {
        clientId: clientId,
        _page: page.toString(),
        _per_page: limit.toString()  // using _per_page instead of _limit to match
      },
      observe: 'response'  // To get X-Total-Count from headers
    });
  }







}
