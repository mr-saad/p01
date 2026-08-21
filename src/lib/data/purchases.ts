export const purchases = [
	{
		id: "bill_001",
		billNumber: "BILL-2026-018",
		vendorId: "ven_07",
		vendorName: "Shree Textiles",
		billDate: "2026-08-19",
		dueDate: "2026-09-18",
		status: "partially_paid",
		items: [
			{
				id: "item_01",
				productId: "prod_12",
				description: "Cotton Fabric",
				quantity: 100,
				unitCost: 350,
				discount: 0,
				taxRate: 18,
				taxAmount: 6300,
				total: 41300
			}
		],
		subtotal: 35000,
		discount: 0,
		tax: 6300,
		shipping: 0,
		total: 41300,
		amountPaid: 20000,
		amountDue: 21300,
		currency: "INR",
		notes: "Received in good condition.",
		createdAt: "2026-08-19T10:00:00Z",
		updatedAt: "2026-08-21T09:00:00Z"
	}
]