export const sales = [{
  id: "inv_001",
  invoiceNumber: "INV-2026-0042",
  customerId: "cus_018",
  customerName: "ABC Traders",
  issueDate: "2026-08-21",
  dueDate: "2026-09-20",
  status: "partially_paid",
  items: [
    {
      id: "item_01",
      productId: "prod_12",
      description: "Cotton Fabric",
      quantity: 20,
      unitPrice: 500,
      discount: 0,
      taxRate: 18,
      taxAmount: 1800,
      total: 11800
    }
  ],
  subtotal: 10000,
  discount: 0,
  tax: 1800,
  shipping: 0,
  total: 11800,
  amountPaid: 5000,
  amountDue: 6800,
  currency: "INR",
  notes: "Thank you for your business.",
  terms: "Payment due within 30 days.",
  createdAt: "2026-08-21T10:30:00Z",
  updatedAt: "2026-08-21T10:30:00Z"
}]