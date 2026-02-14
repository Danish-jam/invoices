import { Component, OnInit } from '@angular/core';
import { Client } from 'src/app/core/models/client.model';
import { ClientService } from 'src/app/core/services/client.service';


@Component({
  selector: 'app-client-list',
  templateUrl: './client-list.component.html',
  styleUrls: ['./client-list.component.css']
})
export class ClientListComponent implements OnInit {

  clientData: Client[] | undefined
  clients: Client | undefined;
  totalClients: number = 50
  currentPage = 1;
  pageSize = 10;
  totalPages: number = 0
  numbers: number[] = [];
  lastPage: number = 0
  firstPage: number = 0
  searchText: any
  constructor(private clientSer: ClientService,

  ) { }

  ngOnInit(): void {
    this.loadClients()
  }





  loadClients() {
    this.clientSer.getClientsPaginated(this.currentPage, this.pageSize).subscribe((response: any) => {
      this.clientData = response.body.data || []
      console.log("getClientsPaginated", response);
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

  deleteClient(id: number) {
    this.clientSer.deleteClient(id).subscribe((res) => {
      console.log(res);
      window.location.reload();
    })
  }

  filterClients() {

  }


  onSearchChange(value: any): void {
    if (value.trim() === '') {
      this.clientSer.getClientsPaginated(this.currentPage, this.pageSize).subscribe((response: any) => {
        this.clientData = response.body.data || []
      })
      return;
    }
    console.log(value.trim());

    this.clientSer.searchClientByPhone(value.trim()).subscribe((res) => {
      this.clientData = res
      console.log(res);
    });
  }

}
