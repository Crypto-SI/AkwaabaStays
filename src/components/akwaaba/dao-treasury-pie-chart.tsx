
"use client"

import { Pie, PieChart, ResponsiveContainer, Cell, Tooltip } from "recharts"

interface ChartData {
    name: string;
    value: number;
}

interface DaoTreasuryPieChartProps {
  data: ChartData[];
}

const COLORS = ["hsl(var(--primary))", "hsl(var(--accent))", "hsl(var(--secondary))"];

const CustomTooltip = ({ active, payload }: any) => {  
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border bg-background p-2 shadow-sm">
        <div className="grid grid-cols-2 gap-2">
          <div className="flex flex-col">
            <span className="text-[0.70rem] uppercase text-muted-foreground">
              {payload[0].name}
            </span>
            <span className="font-bold text-muted-foreground">
              ${payload[0].value.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    )
  }

  return null
}


export default function DaoTreasuryPieChart({ data }: DaoTreasuryPieChartProps) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Tooltip content={<CustomTooltip />} />
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={80}
          innerRadius={50}
          fill="#8884d8"
          paddingAngle={5}
          stroke="hsl(var(--border))"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  )
}
