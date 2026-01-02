import { orders } from "@/lib/dummy-data"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent } from "@/components/ui/card"

export default function OrdersPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-serif font-bold tracking-tight">Live Orders</h1>

      <Card className="bg-card border-border">
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Order ID</TableHead>
                <TableHead>Table</TableHead>
                <TableHead>Items</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id} className="hover:bg-secondary/50">
                  <TableCell className="font-mono text-xs">{order.id}</TableCell>
                  <TableCell className="font-medium">{order.table}</TableCell>
                  <TableCell className="max-w-xs truncate text-muted-foreground">{order.items}</TableCell>
                  <TableCell className="text-right font-medium">${order.total.toFixed(2)}</TableCell>
                  <TableCell>
                    <StatusBadge status={order.status} />
                  </TableCell>
                  <TableCell className="text-right text-xs text-muted-foreground">{order.time}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Pending: "bg-muted text-muted-foreground",
    "In Progress": "bg-primary/10 text-primary border border-primary/20",
    Ready: "bg-emerald-500/10 text-emerald-500",
    Served: "bg-secondary text-muted-foreground opacity-50",
  }
  return (
    <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest ${styles[status]}`}>
      {status}
    </span>
  )
}
