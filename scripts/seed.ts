import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seeding...')

  // Create test admin user
  const hashedPassword = await bcrypt.hash('johndoe123', 12)
  
  const adminUser = await prisma.user.upsert({
    where: { email: 'john@doe.com' },
    update: {},
    create: {
      email: 'john@doe.com',
      password: hashedPassword,
      fullName: 'John Doe',
      name: 'John Doe',
      role: 'ADMIN',
      status: 'ACTIVE',
      isActive: true,
      phoneNumber: '+976-99123456',
      hireDate: new Date('2024-01-01'),
    },
  })

  console.log('✅ Admin user created:', adminUser.email)

  // Create sample worker users
  const workerUsers = await Promise.all([
    prisma.user.upsert({
      where: { email: 'sarah.worker@koreangoods.mn' },
      update: {},
      create: {
        email: 'sarah.worker@koreangoods.mn',
        password: await bcrypt.hash('worker123', 12),
        fullName: 'Sarah Kim',
        name: 'Sarah Kim',
        role: 'WORKER',
        status: 'ACTIVE',
        isActive: true,
        phoneNumber: '+976-99234567',
        hireDate: new Date('2024-02-01'),
      },
    }),
    prisma.user.upsert({
      where: { email: 'alex.sales@koreangoods.mn' },
      update: {},
      create: {
        email: 'alex.sales@koreangoods.mn',
        password: await bcrypt.hash('worker123', 12),
        fullName: 'Alex Chen',
        name: 'Alex Chen',
        role: 'WORKER',
        status: 'ACTIVE',
        isActive: true,
        phoneNumber: '+976-99345678',
        hireDate: new Date('2024-02-15'),
      },
    }),
  ])

  console.log('✅ Worker users created')

  // Create categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { name: 'Electronics' },
      update: {},
      create: {
        name: 'Electronics',
        description: 'Electronic devices and accessories',
        isActive: true,
      },
    }),
    prisma.category.upsert({
      where: { name: 'Fashion' },
      update: {},
      create: {
        name: 'Fashion',
        description: 'Clothing and fashion accessories',
        isActive: true,
      },
    }),
    prisma.category.upsert({
      where: { name: 'Cosmetics' },
      update: {},
      create: {
        name: 'Cosmetics',
        description: 'Korean beauty and skincare products',
        isActive: true,
      },
    }),
    prisma.category.upsert({
      where: { name: 'Food & Beverages' },
      update: {},
      create: {
        name: 'Food & Beverages',
        description: 'Korean food products and beverages',
        isActive: true,
      },
    }),
    prisma.category.upsert({
      where: { name: 'Home & Living' },
      update: {},
      create: {
        name: 'Home & Living',
        description: 'Home appliances and living accessories',
        isActive: true,
      },
    }),
  ])

  console.log('✅ Categories created')

  // Create suppliers
  const supplierData = [
    {
      name: 'Samsung Electronics Korea',
      contactName: 'Park Min-jun',
      email: 'export@samsung.kr',
      phone: '+82-2-1234-5678',
      address: '129 Samsung-ro, Yeongtong-gu',
      country: 'Korea',
      city: 'Suwon',
      postalCode: '16677',
      taxId: 'KR-SAM-001',
      paymentTerms: '30 days',
      isActive: true,
    },
    {
      name: 'LG Corporation',
      contactName: 'Kim Ji-hoon',
      email: 'trade@lg.com',
      phone: '+82-2-3777-1114',
      address: '128 Yeoui-daero, Yeongdeungpo-gu',
      country: 'Korea',
      city: 'Seoul',
      postalCode: '07336',
      taxId: 'KR-LG-001',
      paymentTerms: '45 days',
      isActive: true,
    },
    {
      name: 'Amorepacific',
      contactName: 'Lee Su-jin',
      email: 'global@amorepacific.com',
      phone: '+82-2-709-5114',
      address: '100 Hangang-daero, Yongsan-gu',
      country: 'Korea',
      city: 'Seoul',
      postalCode: '04386',
      taxId: 'KR-AMP-001',
      paymentTerms: '30 days',
      isActive: true,
    },
    {
      name: 'CJ CheilJedang',
      contactName: 'Choi Hyun-woo',
      email: 'export@cj.net',
      phone: '+82-2-6740-1114',
      address: '330 Dongho-ro, Jung-gu',
      country: 'Korea',
      city: 'Seoul',
      postalCode: '04560',
      taxId: 'KR-CJ-001',
      paymentTerms: '30 days',
      isActive: true,
    },
  ]

  const suppliers = []
  for (const data of supplierData) {
    let supplier = await prisma.supplier.findFirst({
      where: { name: data.name }
    })
    
    if (!supplier) {
      supplier = await prisma.supplier.create({
        data: data
      })
    }
    suppliers.push(supplier)
  }

  console.log('✅ Suppliers created')

  // Create products
  const products = await Promise.all([
    // Electronics
    prisma.product.upsert({
      where: { sku: 'SAM-GAL-S24-001' },
      update: {},
      create: {
        sku: 'SAM-GAL-S24-001',
        name: 'Samsung Galaxy S24',
        description: 'Latest Samsung flagship smartphone with AI features',
        categoryId: categories[0].id,
        supplierId: suppliers[0].id,
        basePrice: 899.99,
        costPrice: 650.00,
        weight: 0.167,
        dimensions: '147.0 x 70.6 x 7.6 mm',
        barcode: '8801643708123',
        minStockLevel: 5,
        maxStockLevel: 100,
        currentStock: 50,
        availableStock: 50,
        reorderPoint: 10,
        isActive: true,
      },
    }),
    prisma.product.upsert({
      where: { sku: 'LG-TV-OLED55-001' },
      update: {},
      create: {
        sku: 'LG-TV-OLED55-001',
        name: 'LG OLED55C4 55" TV',
        description: '55-inch OLED Smart TV with 4K resolution',
        categoryId: categories[0].id,
        supplierId: suppliers[1].id,
        basePrice: 1299.99,
        costPrice: 950.00,
        weight: 18.7,
        dimensions: '1228 x 706 x 45 mm',
        barcode: '8806098708234',
        minStockLevel: 3,
        maxStockLevel: 25,
        currentStock: 15,
        availableStock: 15,
        reorderPoint: 5,
        isActive: true,
      },
    }),
    // Cosmetics
    prisma.product.upsert({
      where: { sku: 'AMP-SER-VIT-001' },
      update: {},
      create: {
        sku: 'AMP-SER-VIT-001',
        name: 'Laneige Vitamin C Serum',
        description: 'Brightening vitamin C serum for glowing skin',
        categoryId: categories[2].id,
        supplierId: suppliers[2].id,
        basePrice: 45.99,
        costPrice: 28.00,
        weight: 0.05,
        dimensions: '10 x 3 x 3 cm',
        barcode: '8809643504567',
        minStockLevel: 20,
        maxStockLevel: 200,
        currentStock: 120,
        availableStock: 120,
        reorderPoint: 30,
        isActive: true,
      },
    }),
    prisma.product.upsert({
      where: { sku: 'AMP-CRE-HYD-001' },
      update: {},
      create: {
        sku: 'AMP-CRE-HYD-001',
        name: 'Sulwhasoo Hydrating Cream',
        description: 'Premium Korean herbal hydrating face cream',
        categoryId: categories[2].id,
        supplierId: suppliers[2].id,
        basePrice: 89.99,
        costPrice: 58.00,
        weight: 0.08,
        dimensions: '8 x 8 x 6 cm',
        barcode: '8809643501234',
        minStockLevel: 15,
        maxStockLevel: 150,
        currentStock: 85,
        availableStock: 85,
        reorderPoint: 25,
        isActive: true,
      },
    }),
    // Food & Beverages
    prisma.product.upsert({
      where: { sku: 'CJ-NOO-SPI-001' },
      update: {},
      create: {
        sku: 'CJ-NOO-SPI-001',
        name: 'Nongshim Shin Ramyun',
        description: 'Spicy Korean instant noodles - 5 pack',
        categoryId: categories[3].id,
        supplierId: suppliers[3].id,
        basePrice: 8.99,
        costPrice: 5.50,
        weight: 0.6,
        dimensions: '20 x 15 x 10 cm',
        barcode: '8801043032117',
        minStockLevel: 50,
        maxStockLevel: 500,
        currentStock: 300,
        availableStock: 300,
        reorderPoint: 75,
        isActive: true,
      },
    }),
    prisma.product.upsert({
      where: { sku: 'CJ-SAU-GOC-001' },
      update: {},
      create: {
        sku: 'CJ-SAU-GOC-001',
        name: 'CJ Gochujang Sauce',
        description: 'Korean red pepper paste sauce 500g',
        categoryId: categories[3].id,
        supplierId: suppliers[3].id,
        basePrice: 12.99,
        costPrice: 8.00,
        weight: 0.5,
        dimensions: '10 x 10 x 12 cm',
        barcode: '8801007032456',
        minStockLevel: 25,
        maxStockLevel: 200,
        currentStock: 150,
        availableStock: 150,
        reorderPoint: 40,
        isActive: true,
      },
    }),
  ])

  console.log('✅ Products created')

  // Create product pricing for different channels
  const pricingData = []
  for (const product of products) {
    pricingData.push(
      // Store pricing (base price)
      {
        productId: product.id,
        channel: 'STORE' as const,
        price: product.basePrice,
        marginPercent: ((product.basePrice - product.costPrice) / product.costPrice * 100),
        isActive: true,
      },
      // Stall pricing (higher margin)
      {
        productId: product.id,
        channel: 'STALL' as const,
        price: product.basePrice * 1.15, // 15% markup
        marginPercent: ((product.basePrice * 1.15 - product.costPrice) / product.costPrice * 100),
        isActive: true,
      },
      // Chain store pricing (volume discount)
      {
        productId: product.id,
        channel: 'CHAIN_STORE' as const,
        price: product.basePrice * 0.92, // 8% discount
        marginPercent: ((product.basePrice * 0.92 - product.costPrice) / product.costPrice * 100),
        isActive: true,
      }
    )
  }

  for (const pricing of pricingData) {
    await prisma.productPricing.upsert({
      where: {
        productId_channel: {
          productId: pricing.productId,
          channel: pricing.channel,
        },
      },
      update: {},
      create: pricing,
    })
  }

  console.log('✅ Product pricing created')

  // Create customers
  const customerData = [
    {
      name: 'Ulaanbaatar Central Store',
      email: 'manager@ubcentral.mn',
      phone: '+976-11-123456',
      address: 'Peace Avenue 15, Sukhbaatar District',
      city: 'Ulaanbaatar',
      postalCode: '14200',
      customerType: 'Wholesale',
      isActive: true,
    },
    {
      name: 'State Department Store',
      email: 'procurement@sds.gov.mn',
      phone: '+976-11-234567',
      address: 'Chinggis Avenue 8',
      city: 'Ulaanbaatar',
      postalCode: '14251',
      customerType: 'Wholesale',
      isActive: true,
    },
    {
      name: 'Narantuul Market Vendor',
      phone: '+976-99-123456',
      address: 'Narantuul Market, Section 3A',
      city: 'Ulaanbaatar',
      customerType: 'Regular',
      isActive: true,
    },
  ]

  const customers = []
  for (const data of customerData) {
    let customer = await prisma.customer.findFirst({
      where: { name: data.name }
    })
    
    if (!customer) {
      customer = await prisma.customer.create({
        data: data
      })
    }
    customers.push(customer)
  }

  console.log('✅ Customers created')

  // Create locations
  const locationData = [
    {
      name: 'Main Warehouse',
      address: 'Industrial District, Bayanzurkh',
      latitude: 47.9077,
      longitude: 106.8832,
      radius: 150,
      locationType: 'Warehouse',
      isActive: true,
    },
    {
      name: 'Downtown Store',
      address: 'Peace Avenue 25, Sukhbaatar District',
      latitude: 47.9184,
      longitude: 106.9177,
      radius: 100,
      locationType: 'Store',
      isActive: true,
    },
    {
      name: 'Narantuul Market',
      address: 'Narantuul Market Complex',
      latitude: 47.9089,
      longitude: 106.9025,
      radius: 200,
      locationType: 'Market',
      isActive: true,
    },
  ]

  const locations = []
  for (const data of locationData) {
    let location = await prisma.location.findFirst({
      where: { name: data.name }
    })
    
    if (!location) {
      location = await prisma.location.create({
        data: data
      })
    }
    locations.push(location)
  }

  console.log('✅ Locations created')

  // Create sample sales
  const salesData = [
    {
      saleNumber: 'SAL-2024-001',
      customerId: customers[0].id,
      userId: workerUsers[0].id,
      channel: 'STORE' as const,
      status: 'COMPLETED' as const,
      paymentMethod: 'CASH' as const,
      items: [
        { productId: products[0].id, quantity: 2, unitPrice: 899.99, discount: 50 },
        { productId: products[2].id, quantity: 5, unitPrice: 45.99, discount: 0 },
      ],
    },
    {
      saleNumber: 'SAL-2024-002',
      customerId: customers[2].id,
      userId: workerUsers[1].id,
      channel: 'STALL' as const,
      status: 'COMPLETED' as const,
      paymentMethod: 'CASH' as const,
      items: [
        { productId: products[4].id, quantity: 20, unitPrice: 10.34, discount: 0 },
        { productId: products[5].id, quantity: 10, unitPrice: 14.94, discount: 10 },
      ],
    },
    {
      saleNumber: 'SAL-2024-003',
      customerId: customers[1].id,
      userId: adminUser.id,
      channel: 'CHAIN_STORE' as const,
      status: 'COMPLETED' as const,
      paymentMethod: 'BANK_TRANSFER' as const,
      items: [
        { productId: products[1].id, quantity: 3, unitPrice: 1195.99, discount: 100 },
        { productId: products[3].id, quantity: 15, unitPrice: 82.79, discount: 0 },
      ],
    },
  ]

  for (const saleData of salesData) {
    const subtotal = saleData.items.reduce(
      (sum, item) => sum + (item.unitPrice * item.quantity - item.discount),
      0
    )
    const taxAmount = subtotal * 0.1 // 10% tax
    const discountAmount = saleData.items.reduce((sum, item) => sum + item.discount, 0)
    const totalAmount = subtotal + taxAmount

    const sale = await prisma.sale.create({
      data: {
        saleNumber: saleData.saleNumber,
        customerId: saleData.customerId,
        userId: saleData.userId,
        channel: saleData.channel,
        status: saleData.status,
        subtotal: subtotal,
        taxAmount: taxAmount,
        discountAmount: discountAmount,
        totalAmount: totalAmount,
        paymentMethod: saleData.paymentMethod,
        saleDate: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000), // Random date within last 7 days
      },
    })

    // Create sale items
    for (const item of saleData.items) {
      await prisma.saleItem.create({
        data: {
          saleId: sale.id,
          productId: item.productId,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          totalPrice: item.unitPrice * item.quantity,
          discount: item.discount,
        },
      })
    }
  }

  console.log('✅ Sales created')

  // Create sample tasks
  for (const worker of workerUsers) {
    await prisma.task.create({
      data: {
        userId: worker.id,
        locationId: locations[Math.floor(Math.random() * locations.length)].id,
        title: 'Stock Inventory Check',
        description: 'Perform daily stock count and update system records',
        status: 'ASSIGNED',
        dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000), // Due tomorrow
      },
    })

    await prisma.task.create({
      data: {
        userId: worker.id,
        locationId: locations[Math.floor(Math.random() * locations.length)].id,
        title: 'Customer Visit',
        description: 'Visit customer location and process orders',
        status: 'IN_PROGRESS',
        dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // Due in 2 days
      },
    })
  }

  console.log('✅ Tasks created')

  // Create sample stock movements
  for (const product of products.slice(0, 3)) {
    await prisma.stockMovement.create({
      data: {
        productId: product.id,
        movementType: 'IN',
        reason: 'PURCHASE',
        quantity: 100,
        previousStock: 0,
        newStock: 100,
        unitCost: product.costPrice,
        totalValue: product.costPrice * 100,
        reference: 'PO-2024-001',
        notes: 'Initial stock from supplier',
        userId: adminUser.id,
        createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days ago
      },
    })
  }

  console.log('✅ Stock movements created')

  console.log('🎉 Database seeding completed successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })