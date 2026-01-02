import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { staff } from "@/lib/dummy-data"
import { Badge } from "@/components/ui/badge"

export default function StaffPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-serif font-bold tracking-tight mb-2">Staff Management</h1>
        <p className="text-muted-foreground">Manage your restaurant team and monitor performance.</p>
      </div>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-sm font-medium text-muted-foreground">Team Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Name
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Role
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Shift
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Performance
                  </th>
                </tr>
              </thead>
              <tbody>
                {staff.map((member) => (
                  <tr key={member.id} className="border-b border-border/50 hover:bg-secondary/50 transition-colors">
                    <td className="py-4 px-4 text-sm font-medium">{member.name}</td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">{member.role}</td>
                    <td className="py-4 px-4 text-sm">
                      <Badge variant={member.shift === "Morning" ? "default" : "secondary"}>{member.shift}</Badge>
                    </td>
                    <td className="py-4 px-4 text-sm">
                      <Badge
                        variant={member.performance === "Excellent" ? "default" : "outline"}
                        className={
                          member.performance === "Excellent"
                            ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                            : ""
                        }
                      >
                        {member.performance}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
