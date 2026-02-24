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
  { name: "Q1", load: 1.2, capacity: 2.5 },
  { name: "Q2", load: 1.8, capacity: 2.5 },
  { name: "Q3", load: 2.5, capacity: 2.5 },
  { name: "Q4", load: 3.1, capacity: 2.5 },
  { name: "Q5", load: 4.2, capacity: 2.5 },
  { name: "Q6", load: 5.5, capacity: 2.5 },
];

export const CapacityCeiling = () => {
  return (
    <section className="py-24 bg-infra-black border-t border-section-divider">
      <div className="container px-4 mx-auto max-w-[1100px]">
        <div className="grid items-center gap-12 md:grid-cols-2 lg:gap-24">
          <ScrollAnimation>
            <div className="space-y-6">
              <div className="text-[12px] uppercase text-[#7E8794] tracking-[0.15em] font-medium">
                System Constraint Analysis
              </div>
              <h2 className="text-[32px] md:text-[40px] font-semibold tracking-tight text-primary-text">
                The Capacity Ceiling
              </h2>
              <div className="space-y-4 text-[16px] text-secondary-text leading-relaxed max-w-[480px]">
                <p>Agencies grow operational load. Delivery becomes more complex.</p>
                <p>More clients require more coordination. More coordination increases internal friction.</p>
                <p>Hiring adds cost. Hiring adds risk.</p>
                <p className="text-primary-text font-medium">Capacity becomes the constraint.</p>
              </div>
            </div>
          </ScrollAnimation>
          
          <ScrollAnimation delay={0.2}>
            {/* Terminal Window Container */}
            <div className="border rounded-[8px] bg-[#151A22] border-[#2A313C] shadow-none overflow-hidden flex flex-col h-[340px]">
              {/* Terminal Header */}
              <div className="h-10 border-b border-[#2A313C] bg-[#1C222C] flex items-center px-4 justify-between">
                <div className="flex gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#2A313C]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#2A313C]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#2A313C]" />
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#3A5CCC] animate-pulse" />
                  <div className="text-[11px] font-mono text-[#7E8794] tracking-wider">LIVE_DATA_STREAM</div>
                </div>
              </div>
              
              {/* Chart Area */}
              <div className="p-6 flex-1">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <XAxis dataKey="name" stroke="#7E8794" tickLine={false} axisLine={false} fontSize={12} fontFamily="monospace" />
                    <YAxis stroke="#7E8794" tickLine={false} axisLine={false} hide />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1C222C",
                        borderColor: "#2A313C",
                        borderRadius: "6px",
                        fontSize: "12px",
                        fontFamily: "monospace",
                        boxShadow: "none",
                      }}
                      labelStyle={{ color: "#E6EAF0", marginBottom: "4px" }}
                      itemStyle={{ color: "#A3ACB9" }}
                    />
                    <Line
                      type="monotone"
                      dataKey="load"
                      stroke="#E6EAF0"
                      strokeWidth={2}
                      dot={false}
                      name="Operational Load"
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
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
};