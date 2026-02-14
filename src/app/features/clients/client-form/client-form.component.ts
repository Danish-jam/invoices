import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ClientService } from 'src/app/core/services/client.service';

@Component({
  selector: 'app-client-form',
  templateUrl: './client-form.component.html',
  styleUrls: ['./client-form.component.css']
})
export class ClientFormComponent implements OnInit {
  userForm!: FormGroup;

  totalClients: number = 50
  currentPage = 1;
  pageSize = 3;
  lastPage: number = 0
  firstPage: number = 0
  id: number = 0

  constructor(private fb: FormBuilder,
    private clientSer: ClientService
  ) {

  }

  ngOnInit(): void {

    this.loadClients()
    this.setupClientForm()
  }



  loadClients() {
    this.clientSer.getClientsPaginated(1, 1).subscribe((response: any) => {
      this.id = response.body.items
     String( this.id++)
      console.log("getClientsPaginated", this.id);
      // this.userForm.controls.id.setValue
      // this.userForm.controls.id.setValue('12345');
      //  this.userForm.get('id')?.setValue('12345');
        this.userForm.patchValue({ id: this.id });
    })

  }

  setupClientForm() {
    this.userForm = this.fb.group({
      name: ['', Validators.required],
      id: [''],
      email: ['', [Validators.required, Validators.email]],
      address: ['', [Validators.required, Validators.max(220)]],
      phone: ['', [Validators.required, Validators.max(11)]]
    });
  }



  onSubmit() {
    this.clientSer.postClient(this.userForm.value).subscribe((res) => {
      console.log(res);
      window.location.reload();
    })
  }

  // Filter by client/date/status


}
