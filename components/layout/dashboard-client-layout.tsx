
'use client'

import { useState, useEffect } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import {
  BarChart3,
  Package,
  ShoppingCart,
  Users,
  MapPin,
  Settings,
  Menu,
  LogOut,
  User,
  Bell,
  Home,
  TrendingUp,
  Warehouse,
  DollarSign,
  UserCheck,
  Navigation,
} from 'lucide-react'

interface DashboardClientLayoutProps {
  children: React.ReactNode
}

const navigationItems = [
  {
    name: 'Dashboard',
    href: '/dashboard',
    icon: BarChart3,
    roles: ['ADMIN', 'WORKER'],
  },
  {
    name: 'Inventory',
    href: '/dashboard/inventory',
    icon: Package,
    roles: ['ADMIN', 'WORKER'],
  },
  {
    name: 'Sales',
    href: '/dashboard/sales',
    icon: ShoppingCart,
    roles: ['ADMIN', 'WORKER'],
  },
  {
    name: 'Analytics',
    href: '/dashboard/analytics',
    icon: TrendingUp,
    roles: ['ADMIN'],
  },
  {
    name: 'Customers',
    href: '/dashboard/customers',
    icon: Users,
    roles: ['ADMIN', 'WORKER'],
  },
  {
    name: 'Suppliers',
    href: '/dashboard/suppliers',
    icon: Warehouse,
    roles: ['ADMIN'],
  },
  {
    name: 'Locations',
    href: '/dashboard/locations',
    icon: MapPin,
    roles: ['ADMIN', 'WORKER'],
  },
  {
    name: 'Pricing',
    href: '/dashboard/pricing',
    icon: DollarSign,
    roles: ['ADMIN'],
  },
  {
    name: 'Workers',
    href: '/dashboard/workers',
    icon: UserCheck,
    roles: ['ADMIN'],
  },
  {
    name: 'Tasks',
    href: '/dashboard/tasks',
    icon: Navigation,
    roles: ['ADMIN', 'WORKER'],
  },
]

export function DashboardClientLayout({ children }: DashboardClientLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  // Wait for client-side mount to avoid SSR issues
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return <DashboardLayoutContent sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}>{children}</DashboardLayoutContent>
}

function DashboardLayoutContent({ 
  children, 
  sidebarOpen, 
  setSidebarOpen 
}: { 
  children: React.ReactNode
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
}) {
  const sessionResult = useSession()
  const session = sessionResult?.data
  const status = sessionResult?.status || 'loading'
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.replace('/auth/signin')
    }
  }, [status, router])

  if (status === 'loading') {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  const handleSignOut = () => {
    signOut({ callbackUrl: '/' })
  }

  const filteredNavigation = navigationItems?.filter((item) =>
    item?.roles?.includes(session?.user?.role || 'WORKER')
  ) ?? []

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex lg:w-64 lg:flex-col">
        <div className="flex flex-col flex-grow bg-white border-r border-gray-200 pt-5 pb-4 overflow-y-auto">
          <div className="flex items-center flex-shrink-0 px-4">
            <Link href="/dashboard" className="flex items-center space-x-2">
              <Package className="w-8 h-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">Korean ERP</span>
            </Link>
          </div>
          <nav className="mt-8 flex-1 px-3 space-y-1">
            {filteredNavigation?.map((item) => {
              const Icon = item?.icon
              const isActive = pathname === item?.href
              return (
                <Link
                  key={item?.name}
                  href={item?.href || '#'}
                  className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors ${
                    isActive
                      ? 'bg-blue-100 text-blue-900 border-r-2 border-blue-600'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Icon className={`mr-3 h-5 w-5 ${isActive ? 'text-blue-600' : 'text-gray-400'}`} />
                  {item?.name}
                </Link>
              )
            })}
          </nav>
          <div className="flex-shrink-0 px-3 pb-4">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Avatar className="w-8 h-8">
                  <AvatarImage src={session?.user?.image || ''} alt="Avatar" />
                  <AvatarFallback>
                    {session?.user?.fullName?.charAt(0) || session?.user?.name?.charAt(0) || 'U'}
                  </AvatarFallback>
                </Avatar>
              </div>
              <div className="ml-3 min-w-0 flex-1">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {session?.user?.fullName || session?.user?.name}
                </p>
                <p className="text-xs text-gray-500 truncate">
                  {session?.user?.role}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile sidebar */}
      <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
        <SheetContent side="left" className="p-0 w-64">
          <div className="flex flex-col h-full bg-white">
            <div className="flex items-center flex-shrink-0 px-4 py-5">
              <Link href="/dashboard" className="flex items-center space-x-2">
                <Package className="w-8 h-8 text-blue-600" />
                <span className="text-xl font-bold text-gray-900">Korean ERP</span>
              </Link>
            </div>
            <nav className="flex-1 px-3 space-y-1">
              {filteredNavigation?.map((item) => {
                const Icon = item?.icon
                const isActive = pathname === item?.href
                return (
                  <Link
                    key={item?.name}
                    href={item?.href || '#'}
                    className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md ${
                      isActive
                        ? 'bg-blue-100 text-blue-900'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <Icon className={`mr-3 h-5 w-5 ${isActive ? 'text-blue-600' : 'text-gray-400'}`} />
                    {item?.name}
                  </Link>
                )
              })}
            </nav>
            <div className="flex-shrink-0 px-3 pb-4">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={session?.user?.image || ''} alt="Avatar" />
                    <AvatarFallback>
                      {session?.user?.fullName?.charAt(0) || session?.user?.name?.charAt(0) || 'U'}
                    </AvatarFallback>
                  </Avatar>
                </div>
                <div className="ml-3 min-w-0 flex-1">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {session?.user?.fullName || session?.user?.name}
                  </p>
                  <p className="text-xs text-gray-500 truncate">
                    {session?.user?.role}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Main content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Top header */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="sm" className="lg:hidden">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="p-0 w-64">
                  <div className="flex flex-col h-full bg-white">
                    <div className="flex items-center flex-shrink-0 px-4 py-5">
                      <Link href="/dashboard" className="flex items-center space-x-2">
                        <Package className="w-8 h-8 text-blue-600" />
                        <span className="text-xl font-bold text-gray-900">Korean ERP</span>
                      </Link>
                    </div>
                    <nav className="flex-1 px-3 space-y-1">
                      {filteredNavigation?.map((item) => {
                        const Icon = item?.icon
                        const isActive = pathname === item?.href
                        return (
                          <Link
                            key={item?.name}
                            href={item?.href || '#'}
                            className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md ${
                              isActive
                                ? 'bg-blue-100 text-blue-900'
                                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                            }`}
                          >
                            <Icon className={`mr-3 h-5 w-5 ${isActive ? 'text-blue-600' : 'text-gray-400'}`} />
                            {item?.name}
                          </Link>
                        )
                      })}
                    </nav>
                  </div>
                </SheetContent>
              </Sheet>
              <h1 className="ml-2 text-xl font-semibold text-gray-900">
                Korean Goods ERP
              </h1>
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">
                <Bell className="h-5 w-5" />
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={session?.user?.image || ''} alt="Avatar" />
                      <AvatarFallback>
                        {session?.user?.fullName?.charAt(0) || session?.user?.name?.charAt(0) || 'U'}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {session?.user?.fullName || session?.user?.name}
                      </p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {session?.user?.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => router.push('/dashboard/profile')}>
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push('/dashboard/settings')}>
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Settings</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleSignOut}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Sign out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Main content area */}
        <main className="flex-1 overflow-y-auto bg-gray-50 p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
