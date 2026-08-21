import type { IconSvgElement } from "@hugeicons/svelte"
import type { Snippet } from "svelte"
import type { HTMLAnchorAttributes, HTMLButtonAttributes } from "svelte/elements"

// nav
export type NavItem = {
	icon: IconSvgElement
	title: string
	route: string
}

// button
type ButtonAsButton = HTMLButtonAttributes & {
	href?: never
}
type ButtonAsAnchor = HTMLAnchorAttributes & {
	href: string
}
export type ButtonProps = (ButtonAsButton | ButtonAsAnchor) & {
	variant?: "primary" | "secondary" | "ghost"
}


// invoice types
export type Invoice = {
	id: string
	invoiceNumber: string
	customerId: string
	customerName: string
	issueDate: string
	dueDate: string
	status: "draft" | "sent" | "paid" | "partially_paid" | "overdue" | "cancelled"
	items: InvoiceItem[]
	subtotal: number
	discount: number
	tax: number
	shipping: number
	total: number
	amountPaid: number
	amountDue: number
	currency: string
	notes?: string
	terms?: string
	createdAt: string
	updatedAt: string
}
type InvoiceItem = {
	id: string
	productId?: string
	description: string
	quantity: number
	unitPrice: number
	discount: number
	taxRate: number
	taxAmount: number
	total: number
}


// purchases types
export type PurchaseBill = {
	id: string
	billNumber: string
	vendorId: string
	vendorName: string
	billDate: string
	dueDate: string
	status:
	| "draft"
	| "received"
	| "paid"
	| "partially_paid"
	| "overdue"
	| "cancelled"
	items: PurchaseItem[]
	subtotal: number
	discount: number
	tax: number
	shipping: number
	total: number
	amountPaid: number
	amountDue: number
	currency: string
	notes?: string
	createdAt: string
	updatedAt: string
}

type PurchaseItem = {
	id: string
	productId?: string
	description: string
	quantity: number
	unitCost: number
	discount: number
	taxRate: number
	taxmount: number
	total: number
}


// customers types
export type Customer = {
	id: string
	customerCode: string
	name: string
	companyName?: string
	email?: string
	phone?: string
	billingAddress?: Address
	shippingAddress?: Address
	taxNumber?: string
	currency: string
	paymentTerms?: number
	creditLimit?: number
	openingBalance?: number
	status: "active" | "inactive"
	notes?: string
	createdAt: string
	updatedAt: string
}

type Address = {
	line1: string
	line2?: string
	city: string
	state: string
	postalCode: string
	country: string
}


// vendors types
export type Vendor = {
	id: string
	vendorCode: string
	name: string
	companyName?: string
	email?: string
	phone?: string
	address?: Address
	taxNumber?: string
	paymentTerms?: number
	openingBalance?: number
	status: "active" | "inactive"
	notes?: string
	createdAt: string
	updatedAt: string
}


// products types
export type Product = {
	id: string
	sku: string
	name: string
	description?: string
	type: "product" | "service"
	categoryId?: string
	unit: string
	purchasePrice: number
	sellingPrice: number
	taxRate: number
	stock: number
	minimumStock: number
	trackInventory: boolean
	status: "active" | "inactive"
	createdAt: string
	updatedAt: string
}
export type StockMovement = {
	id: string
	productId: string
	type:
	| "purchase"
	| "sale"
	| "adjustment"
	| "return"
	quantity: number
	referenceType?: "invoice" | "bill" | "manual"
	referenceId?: string
	date: string
	notes?: string
}

// payments type
export type Payment = {
	id: string
	paymentNumber: string
	type: "received" | "sent"
	partyType: "customer" | "vendor"
	partyId: string
	partyName: string
	amount: number
	currency: string
	paymentDate: string
	method:
	| "cash"
	| "bank_transfer"
	| "card"
	| "upi"
	| "cheque"
	| "other"
	reference?: string
	invoiceId?: string
	billId?: string
	status: "completed" | "pending" | "failed" | "cancelled"
	notes?: string
	createdAt: string
}