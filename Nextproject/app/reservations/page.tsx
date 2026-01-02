import { reservations } from "@/lib/dummy-data"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent } from "@/components/ui/card"

export default function ReservationsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-serif font-bold tracking-tight">Bookings</h1>

      <Card className="bg-card border-border">
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Guest</TableHead>
                <TableHead>Covers</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Table</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reservations.map((res) => (
                <TableRow key={res.id} className="hover:bg-secondary/50">
                  <TableCell className="font-medium">{res.name}</TableCell>
                  <TableCell>{res.guests}</TableCell>
                  <TableCell>{res.time}</TableCell>
                  <TableCell className="text-muted-foreground">{res.date}</TableCell>
                  <TableCell>#{res.table}</TableCell>
                  <TableCell>
                    <span className="text-xs font-semibold text-primary">{res.status}</span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
