
import type { UserRole, UserStatus, SalesChannel, SaleStatus, PaymentMethod, MovementType, MovementReason, TaskStatus } from "@prisma/client"

export interface User {
  id: string
  email: string
  name?: string
  fullName?: string
  role: UserRole
  status: UserStatus
  phoneNumber?: string
  hireDate?: Date
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Product {
  id: string
  sku: string
  name: string
  description?: string
  categoryId: string
  supplierId: string
  basePrice: number
  costPrice: number
  weight?: number
  dimensions?: string
  barcode?: string
  imageUrl?: string
  minStockLevel: number
  maxStockLevel: number
  currentStock: number
  reservedStock: number
  availableStock: number
  reorderPoint: number
  isActive: boolean
  createdAt: Date
  updatedAt: Date
  category?: Category
  supplier?: Supplier
}

export interface Category {
  id: string
  name: string
  description?: string
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Supplier {
  id: string
  name: string
  contactName?: string
  email?: string
  phone?: string
  address?: string
  country: string
  city?: string
  postalCode?: string
  taxId?: string
  paymentTerms?: string
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Sale {
  id: string
  saleNumber: string
  customerId?: string
  userId: string
  channel: SalesChannel
  status: SaleStatus
  subtotal: number
  taxAmount: number
  discountAmount: number
  totalAmount: number
  paymentMethod: PaymentMethod
  notes?: string
  saleDate: Date
  createdAt: Date
  updatedAt: Date
  customer?: Customer
  user?: User
  saleItems?: SaleItem[]
}

export interface Customer {
  id: string
  name: string
  email?: string
  phone?: string
  address?: string
  city?: string
  postalCode?: string
  customerType?: string
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface SaleItem {
  id: string
  saleId: string
  productId: string
  quantity: number
  unitPrice: number
  totalPrice: number
  discount: number
  product?: Product
}

export interface StockMovement {
  id: string
  productId: string
  movementType: MovementType
  reason: MovementReason
  quantity: number
  previousStock: number
  newStock: number
  unitCost?: number
  totalValue?: number
  reference?: string
  notes?: string
  userId: string
  createdAt: Date
  product?: Product
  user?: User
}

export interface Location {
  id: string
  name: string
  address: string
  latitude?: number
  longitude?: number
  radius?: number
  locationType?: string
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Task {
  id: string
  userId: string
  locationId: string
  title: string
  description?: string
  status: TaskStatus
  dueDate?: Date
  completedAt?: Date
  createdAt: Date
  updatedAt: Date
  user?: User
  location?: Location
}

export interface LocationRecord {
  id: string
  userId: string
  locationId?: string
  latitude: number
  longitude: number
  accuracy?: number
  isWithinBounds: boolean
  notes?: string
  recordedAt: Date
  user?: User
  location?: Location
}

export interface DashboardStats {
  totalSales: number
  todaysSales: number
  totalProducts: number
  lowStockItems: number
  activeWorkers: number
  totalCustomers: number
  salesByChannel: {
    channel: SalesChannel
    total: number
    count: number
  }[]
  recentSales: Sale[]
  topProducts: {
    product: Product
    totalQuantity: number
    totalRevenue: number
  }[]
}
