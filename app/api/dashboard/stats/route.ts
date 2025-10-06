
import { NextResponse } from "next/server"
import { getServerAuthSession } from "@/lib/auth"
import { prisma } from "@/lib/db"

export const dynamic = "force-dynamic"

export async function GET() {
  try {
    const session = await getServerAuthSession()
    
    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    // Get date ranges for calculations
    const now = new Date()
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)

    // Fetch all stats in parallel
    const [
      totalRevenue,
      totalSales,
      totalProducts,
      lowStockProducts,
      activeWorkers,
      totalCustomers,
      salesByChannel,
      recentSales,
      salesTrendData,
      topProductsData
    ] = await Promise.all([
      // Total revenue from completed sales
      prisma.sale.aggregate({
        where: { status: 'COMPLETED' },
        _sum: { totalAmount: true },
      }),

      // Total number of completed sales
      prisma.sale.count({
        where: { status: 'COMPLETED' },
      }),

      // Total active products
      prisma.product.count({
        where: { isActive: true },
      }),

      // Low stock products (below reorder point)
      prisma.product.count({
        where: {
          isActive: true,
          currentStock: { lte: prisma.product.fields.reorderPoint },
        },
      }),

      // Active workers
      prisma.user.count({
        where: {
          isActive: true,
          role: 'WORKER',
        },
      }),

      // Total customers
      prisma.customer.count({
        where: { isActive: true },
      }),

      // Sales by channel
      prisma.sale.groupBy({
        by: ['channel'],
        where: { status: 'COMPLETED' },
        _sum: { totalAmount: true },
        _count: { id: true },
      }),

      // Recent sales (last 10)
      prisma.sale.findMany({
        take: 10,
        orderBy: { createdAt: 'desc' },
        include: {
          customer: { select: { name: true } },
        },
      }),

      // Sales trend (last 7 days)
      prisma.sale.groupBy({
        by: ['saleDate'],
        where: {
          status: 'COMPLETED',
          saleDate: { gte: sevenDaysAgo },
        },
        _sum: { totalAmount: true },
        _count: { id: true },
        orderBy: { saleDate: 'asc' },
      }),

      // Top products by revenue (last 30 days)
      prisma.saleItem.groupBy({
        by: ['productId'],
        where: {
          sale: {
            status: 'COMPLETED',
            saleDate: { gte: thirtyDaysAgo },
          },
        },
        _sum: { totalPrice: true, quantity: true },
        orderBy: { _sum: { totalPrice: 'desc' } },
        take: 5,
      }),
    ])

    // Process top products data
    const productIds = topProductsData?.map(item => item?.productId) ?? []
    const products = await prisma.product.findMany({
      where: { id: { in: productIds } },
      select: { id: true, name: true },
    })

    const topProducts = topProductsData?.map(item => {
      const product = products?.find(p => p?.id === item?.productId)
      return {
        name: product?.name || 'Unknown Product',
        quantity: item?._sum?.quantity ?? 0,
        revenue: item?._sum?.totalPrice ?? 0,
      }
    }) ?? []

    // Format sales trend data
    const salesTrend = salesTrendData?.map(item => ({
      date: item?.saleDate?.toISOString()?.split('T')[0] ?? '',
      sales: item?._count?.id ?? 0,
      revenue: item?._sum?.totalAmount ?? 0,
    })) ?? []

    // Format sales by channel data
    const channelMap = {
      'STORE': 'Store',
      'STALL': 'Stall',
      'CHAIN_STORE': 'Chain Store',
    }

    const formattedSalesByChannel = salesByChannel?.map(item => ({
      channel: item?.channel ?? 'Unknown',
      channelName: channelMap[item?.channel as keyof typeof channelMap] || item?.channel,
      total: item?._sum?.totalAmount ?? 0,
      count: item?._count?.id ?? 0,
    })) ?? []

    // Format recent sales
    const formattedRecentSales = recentSales?.map(sale => ({
      id: sale?.id ?? '',
      saleNumber: sale?.saleNumber ?? '',
      customerName: sale?.customer?.name || 'Walk-in Customer',
      total: sale?.totalAmount ?? 0,
      channel: sale?.channel?.replace('_', ' ') ?? 'Unknown',
      date: sale?.saleDate?.toLocaleDateString() ?? '',
    })) ?? []

    const stats = {
      totalRevenue: totalRevenue?._sum?.totalAmount ?? 0,
      totalSales: totalSales ?? 0,
      totalProducts: totalProducts ?? 0,
      lowStockCount: lowStockProducts ?? 0,
      activeWorkers: activeWorkers ?? 0,
      totalCustomers: totalCustomers ?? 0,
      salesByChannel: formattedSalesByChannel,
      salesTrend: salesTrend,
      topProducts: topProducts,
      recentSales: formattedRecentSales,
    }

    return NextResponse.json(stats)

  } catch (error) {
    console.error("Dashboard stats error:", error)
    return NextResponse.json(
      { error: "Failed to fetch dashboard statistics" },
      { status: 500 }
    )
  }
}
