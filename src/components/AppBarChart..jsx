"use client"
import {Chart, ChartContainer, ChartTooltip} from "@/components/ui/chart"
import {Bar, BarChart, CartesianGrid, XAxis, YAxis} from "recharts"; // assuming Chart is the runtime component you need

// Just a plain object, no types
const chartConfig = {
    desktop: {
        label: "Desktop",
        color: "#2563eb",
    },
    mobile: {
        label: "Mobile",
        color: "#60a5fa",
    },
}

const chartData = [
    { month: "January", desktop: 186, mobile: 80 },
    { month: "February", desktop: 305, mobile: 200 },
    { month: "March", desktop: 237, mobile: 120 },
    { month: "April", desktop: 73, mobile: 190 },
    { month: "May", desktop: 209, mobile: 130 },
    { month: "June", desktop: 214, mobile: 140 },
]

const AppBarChart = () => {
    return (
        <div>
            <h1 className="text-lg font-medium mb-6">Total</h1>
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
            <BarChart accessibilityLayer data={chartData}>
                <CartesianGrid/>
                <XAxis
                dataKey="month"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                tickFormatter={(value)=>value.slice(0,3)}/>
                <YAxis/>



                <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
                <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />

            </BarChart>
        </ChartContainer>
        </div>
    )
}

export default AppBarChart
