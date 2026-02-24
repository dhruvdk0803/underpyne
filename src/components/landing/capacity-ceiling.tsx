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
    <section className="py-24 bg-infra-black border-t border-section-divider">
      <div className="container px-4 mx-auto max-w-[1100px]">
        <div className="grid items-center gap-12 md:grid-cols-2 lg:gap-24">
          <ScrollAnimation>
            <div className="space-y-6">
              <h2 className="text-[32px] font-semibold tracking-[-0.02em] text-primary-text">
                The Capacity Ceiling
              </h2>
              <div className="space-y-4 text-[16px] text-secondary-text leading-relaxed">
                <p>Agencies grow revenue. Delivery becomes more complex.</p>
                <p>More clients require more coordination. More coordination increases internal load.</p>
                <p>Hiring adds cost. Hiring adds risk.</p>
                <p className="text-primary-text font-medium">Capacity becomes the constraint.</p>
              </div>
            </div>
          </ScrollAnimation>
          <ScrollAnimation delay={0.2}>
            <div className="h-80 p-6 border rounded-[10px] bg-structured-slate border-border-divider shadow-none">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <XAxis dataKey="name" stroke="#7E8794" tickLine={false} axisLine={false} fontSize={12} />
                  <YAxis stroke="#7E8794" tickLine={false} axisLine={false} hide />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1C222C",
                      borderColor: "#2A313C",
                      borderRadius: "6px",
                      fontSize: "12px",
                      boxShadow: "none",
                    }}
                    labelStyle={{ color: "#E6EAF0", marginBottom: "4px" }}
                    itemStyle={{ color: "#A3ACB9" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#E6EAF0"
                    strokeWidth={2}
                    dot={false}
                    name="Revenue"
                    animationDuration={1000}
                  />
                  <Line
                    type="monotone"
                    dataKey="capacity"
                    stroke="#7E8794"
                    strokeWidth={2}
                    strokeDasharray="4 4"
                    dot={false}
                    name="Delivery Capacity"
                    animationDuration={1000}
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