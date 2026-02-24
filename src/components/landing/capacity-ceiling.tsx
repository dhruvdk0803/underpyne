"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { ScrollAnimation } from "../scroll-animation";

const chartData = [
  { name: "Q1", load: 1.2, capacity: 2.5 },
  { name: "Q2", load: 1.8, capacity: 2.5 },
  { name: "Q3", load: 2.5, capacity: 2.5 },
  { name: "Q4", load: 3.1, capacity: 2.5 },
  { name: "Q5", load: 4.2, capacity: 2.5 },
  { name: "Q6", load: 5.5, capacity: 2.5 },
];

export const CapacityCeiling = () => {
  return (
    <section className="py-[140px] bg-infra-black border-t border-section-divider">
      <div className="container px-4 mx-auto max-w-[1200px]">
        <div className="grid items-center gap-[80px] lg:grid-cols-[1fr_1.2fr]">
          <ScrollAnimation>
            <div className="max-w-[520px]">
              <div className="text-[12px] tracking-[0.12em] uppercase text-[#6B7280] mb-[16px] font-medium">
                SECTION 02 // Operational Constraint Analysis
              </div>
              <h2 className="text-[44px] md:text-[48px] font-semibold tracking-tight text-primary-text mb-8 leading-[1.1]">
                The Capacity Ceiling
              </h2>
              <div className="space-y-6 text-[16px] text-[#A3ACB9] leading-relaxed">
                <p>Agencies grow operational load. Delivery becomes more complex.</p>
                <p>More clients require coordination. Coordination increases internal friction.</p>
                <p>Hiring adds cost and risk.</p>
                <p className="text-[#E6EAF0] font-medium">Capacity becomes the constraint.</p>
              </div>
            </div>
          </ScrollAnimation>
          
          <ScrollAnimation delay={0.2}>
            {/* Clean Container - No borders, no backgrounds, no shadows */}
            <div className="relative h-[400px] w-full pl-8">
              
              {/* Y-Axis Label */}
              <div className="absolute left-[-30px] top-1/2 -translate-y-1/2 -rotate-90 text-[12px] text-[#6B7280] tracking-wide whitespace-nowrap font-mono">
                Operational Load
              </div>
              
              {/* Capacity Limit Label */}
              <div className="absolute right-0 top-[54%] -translate-y-1/2 text-[12px] text-[#6B7280] tracking-wide font-mono bg-infra-black pl-2 z-10">
                Capacity Limit
              </div>

              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 20, right: 0, left: 0, bottom: 20 }}>
                  <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis 
                    dataKey="name" 
                    stroke="#6B7280" 
                    tickLine={false} 
                    axisLine={false} 
                    fontSize={12} 
                    fontFamily="monospace" 
                    dy={16}
                  />
                  <YAxis 
                    domain={[0, 6]} 
                    hide 
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#111827",
                      borderColor: "#232A35",
                      borderRadius: "4px",
                      fontSize: "12px",
                      fontFamily: "monospace",
                      boxShadow: "none",
                      padding: "8px 12px"
                    }}
                    labelStyle={{ color: "#6B7280", marginBottom: "4px" }}
                    itemStyle={{ color: "#E6EAF0" }}
                    cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 1, strokeDasharray: '4 4' }}
                  />
                  <Line
                    type="monotone"
                    dataKey="capacity"
                    stroke="rgba(230,234,240,0.4)"
                    strokeWidth={1}
                    strokeDasharray="4 4"
                    dot={false}
                    activeDot={false}
                    name="Delivery Capacity"
                    animationDuration={1200}
                    animationBegin={300}
                    animationEasing="ease-out"
                  />
                  <Line
                    type="monotone"
                    dataKey="load"
                    stroke="#E6EAF0"
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 4, fill: "#E6EAF0", stroke: "#111827", strokeWidth: 2 }}
                    name="Operational Load"
                    animationDuration={1200}
                    animationEasing="ease-out"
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