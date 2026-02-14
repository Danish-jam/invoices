import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Invoice } from 'src/app/core/models/invoice.model';
import { ClientService } from 'src/app/core/services/client.service';
import { InvoiceService } from 'src/app/core/services/invoice.service';

@Component({
  selector: 'app-invoice-form',
  templateUrl: './invoice-form.component.html',
  styleUrls: ['./invoice-form.component.css']
})
export class InvoiceFormComponent implements OnInit {
  invoiceForm!: FormGroup;
  updateInvoice: any
  invoiceId: any
  clientid: any
  invoiceBtnText: string = "Add Invoice"
  today: string = '';
  client: any
  constructor(private fb: FormBuilder,
    private invoiceSer: InvoiceService,
    private activeRoute: ActivatedRoute,
    private router: Router,
    private clientSer: ClientService
  ) {

  }


  categories: string[] = ['Iphone', 'Sumsung', 'Lenevo']


  ngOnInit(): void {
    this.setupInvoiceForm()
    this.invoiceId = this.activeRoute.snapshot.paramMap.get("id")
    console.log(this.invoiceId)
    this.clientid = this.activeRoute.snapshot.paramMap.get("id")
    console.log(this.clientid);
    const now = new Date();
    this.today = now.toISOString().split('T')[0];
    if (this.invoiceId) {
      this.invoiceBtnText = "Update Invoice"
      this.invoiceSer.getInvoiceById(this.invoiceId).subscribe((res) => {
        this.updateInvoice = res
        console.log(res);
        this.invoiceForm.patchValue({
          clientId: this.updateInvoice.clientId,
          date: this.updateInvoice.date,
          dueDate: this.updateInvoice.dueDate,
          status: this.updateInvoice.status,
          notes: this.updateInvoice.notes,

        })

        this.items.clear(); // Clear existing form array

        (this.updateInvoice.items || []).forEach((item: any) => {

          const category = item.category?.trim();
          if (category && !this.categories.includes(category)) {
            this.categories.push(category);
          }

          this.items.push(this.fb.group({
            category: [category, Validators.required],
            quantity: [item.quantity, Validators.required],
            unitPrice: [item.unitPrice, Validators.required]
          }));
        });

      })
      this.invoiceForm.patchValue({
        clientId: this.invoiceId,
      })

      this.clientSer.getClientId(this.invoiceId).subscribe((res) => {
        this.client = res
      })

    }

    if (this.clientid) {
      this.invoiceForm.patchValue({
        clientId: this.clientid,
      })

      this.clientSer.getClientId(this.clientid).subscribe((res) => {
        this.client = res
      })

    }


  }





  setupInvoiceForm() {
    this.invoiceForm = this.fb.group({
      clientId: [{ value: '', disabled: true }],
      date: ['', [Validators.required]],
      dueDate: ['', Validators.required],
      status: ['', [Validators.required]],
      notes: ['', [Validators.required]],
      items: this.fb.array([this.createItem()])
    })
  }


  get items(): FormArray {
    return this.invoiceForm.get('items') as FormArray;
  }


  createItem(item?: any): FormGroup {
    return this.fb.group({
      category: ['', Validators.required],
      quantity: ['', Validators.required],
      unitPrice: ['', Validators.required]
    });
  }


  addItem() {
    this.items.push(this.createItem());
  }

  removeItem(index: any) {
    this.items.removeAt(index);
  }


  onSubmit() {
    if (this.invoiceId) {

      this.invoiceSer.updateInvoice(this.invoiceId, this.invoiceForm.value).subscribe((res) => {
        console.log(res);
        this.router.navigate(['/invoice-list'])
      });
    } else if (this.clientid) {

      this.invoiceSer.updateInvoice(this.clientid, this.invoiceForm.value).subscribe((res) => {
        console.log(res);
        this.router.navigate(['/invoice-list'])
      });
    } else {

      this.invoiceSer.createInvoice(this.invoiceForm.value).subscribe((res) => {
        console.log(res);
        this.router.navigate(['/invoice-list'])
      });
    }
  }


}
