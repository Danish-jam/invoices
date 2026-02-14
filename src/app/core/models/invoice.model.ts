export interface Invoice {
  id: number;
  clientId: string;
  date: string;
  dueDate: string;
  status: 'Paid' | 'Unpaid' | 'Overdue';
 items: InvoiceItem[];
  notes?: string;
}

export interface InvoiceItem {
  category: string;
  quantity: number;
  unitPrice: number;
}

// 🔗 4. Available Endpoints
// GET /invoices

// GET /invoices/:id

// POST /invoices

// PUT /invoices/:id

// DELETE /invoices/:id