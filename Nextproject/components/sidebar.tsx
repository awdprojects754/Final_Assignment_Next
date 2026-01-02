"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  UtensilsCrossed,
  Package,
  ClipboardList,
  Users,
  CalendarCheck,
  ChefHat,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Menu", href: "/menu", icon: UtensilsCrossed },
  { name: "Inventory", href: "/inventory", icon: Package },
  { name: "Orders", href: "/orders", icon: ClipboardList },
  { name: "Staff", href: "/staff", icon: Users },
  { name: "Reservations", href: "/reservations", icon: CalendarCheck },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 border-r border-border bg-card flex flex-col">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-primary p-2 rounded-lg">
          <ChefHat className="w-6 h-6 text-primary-foreground" />
        </div>
        <span className="font-serif text-xl font-bold tracking-tight">Lighthouse</span>
      </div>

      <nav className="flex-1 px-4 space-y-1 py-4">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-md transition-all duration-200 group",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground",
              )}
            >
              <item.icon
                className={cn(
                  "w-5 h-5",
                  isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground",
                )}
              />
              <span className="text-sm font-medium">{item.name}</span>
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-8 h-8 rounded-full bg-secondary" />
          <div className="flex flex-col">
            <span className="text-xs font-semibold">Admin User</span>
            <span className="text-[10px] text-muted-foreground">General Manager</span>
          </div>
        </div>
      </div>
    </aside>
  )
}
