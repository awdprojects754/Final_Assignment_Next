"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'

interface PopularItemsChartProps {
  data: Array<{
    name: string
    orders: number
    revenue: number
    category: string
  }>
}

const CATEGORY_COLORS: Record<string, string> = {
  Main: 'hsl(var(--primary))',
  Appetizer: 'hsl(var(--emerald-500))',
  Dessert: 'hsl(var(--amber-500))',
  Drink: 'hsl(var(--blue-500))',
  Side: 'hsl(var(--purple-500))',
}

export function PopularItemsChart({ data }: PopularItemsChartProps) {
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-background border border-border p-3 rounded-lg shadow-lg">
          <p className="font-medium">{label}</p>
          <p className="text-sm text-primary">Orders: {payload[0].value}</p>
          <p className="text-sm text-emerald-500">Revenue: ${payload[1]?.value?.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground">Category: {payload[0].payload.category}</p>
        </div>
      )
    }
    return null
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
        <XAxis 
          type="number" 
          stroke="hsl(var(--muted-foreground))"
          fontSize={12}
          tickFormatter={(value) => value.toLocaleString()}
        />
        <YAxis 
          type="category" 
          dataKey="name"
          stroke="hsl(var(--muted-foreground))"
          fontSize={12}
          width={100}
        />
        <Tooltip content={<CustomTooltip />} />
        <Bar dataKey="orders" name="Orders" radius={[0, 4, 4, 0]}>
          {data.map((entry, index) => (
            <Cell 
              key={`cell-${index}`} 
              fill={CATEGORY_COLORS[entry.category] || 'hsl(var(--muted))'} 
              opacity={0.8}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}