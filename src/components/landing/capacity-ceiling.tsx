"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { ScrollAnimation } from "../scroll-animation";

const chartData = [
  { name: "Q1", revenue: 1.2, capacity: 2.5 },
  { name: "Q2", revenue: 1.8, capacity: 2.5 },
  { name: "Q3", revenue: 2.5, capacity: 2.5 },
  { name: "Q4", revenue: 3.1, capacity: 2.5 },
  { name: "Q5", revenue: 4.2, capacity: 2.5 },
  { name: "Q6", revenue: 5.5, capacity: 2.5 },
];

export const CapacityCeiling = () => {
  return (
    <section className="py-[72px] md:py-[90px] lg:py-[120px] bg-infra-black border-t border-white/5">
      <div className="container px-4 mx-auto max-w-[1200px]">
        <div className="grid items-center gap-12 md:grid-cols-2 lg:gap-24">
          <ScrollAnimation>
            <div className="space-y-6">
              <h2 className="text-4xl font-semibold tracking-tight text-primary-text md:text-5xl">
                The Capacity Ceiling
              </h2>
              <div className="space-y-4 text-lg text-muted-text">
                <p>Agencies grow revenue. Delivery becomes more complex.</p>
                <p>More clients require more coordination. More coordination increases internal load.</p>
                <p>Hiring adds cost. Hiring adds risk.</p>
                <p className="text-primary-text font-semibold">Capacity becomes the constraint.</p>
              </div>
            </div>
          </ScrollAnimation>
          <ScrollAnimation delay={0.2}>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <XAxis dataKey="name" stroke="#94A3B8" tickLine={false} axisLine={false} />
                  <YAxis stroke="#94A3B8" tickLine={false} axisLine={false} hide />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1B2433",
                      borderColor: "#2C3647",
                      borderRadius: "8px",
                    }}
                    labelStyle={{ color: "#E2E8F0" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#2C4BFF"
                    strokeWidth={2}
                    dot={false}
                    name="Revenue"
                    animationDuration={1500}
                  />
                  <Line
                    type="monotone"
                    dataKey="capacity"
                    stroke="#94A3B8"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={false}
                    name="Delivery Capacity"
                    animationDuration={1500}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
};