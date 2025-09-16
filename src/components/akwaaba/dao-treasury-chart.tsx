"use client"

import { Area, AreaChart, ResponsiveContainer } from "recharts"

const data = [
  {
    goal: 400,
  },
  {
    goal: 300,
  },
  {
    goal: 200,
  },
  {
    goal: 300,
  },
  {
    goal: 250,
  },
  {
    goal: 450,
  },
  {
    goal: 350,
  },
  {
    goal: 550,
  },
]

export default function DaoTreasuryChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart
        data={data}
        margin={{
          top: 0,
          right: 0,
          left: 0,
          bottom: 0,
        }}
      >
        <defs>
            <linearGradient id="colorTreasury" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
            </linearGradient>
        </defs>
        <Area
          dataKey="goal"
          strokeWidth={2}
          stackId="a"
          stroke="hsl(var(--primary))"
          fill="url(#colorTreasury)"
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
