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
            {/* Industrial System Monitor Container */}
            <div className="border rounded-[8px] bg-[#0E1116] border-[#2A313C] shadow-2xl overflow-hidden flex flex-col h-[360px] relative">
              
              {/* Technical Header */}
              <div className="h-10 border-b border-[#2A313C] bg-[#151A22] flex items-center justify-between px-4 z-10">
                <div className="text-[10px] font-mono text-[#7E8794] tracking-widest">
                  SYS.MONITOR // CAPACITY_LOAD
                </div>
                <div className="flex gap-1.5">
                  <div className="w-1.5 h-1.5 bg-[#2A313C] rounded-[2px]" />
                  <div className="w-1.5 h-1.5 bg-[#2A313C] rounded-[2px]" />
                  <div className="w-1.5 h-1.5 bg-[#3A5CCC] rounded-[2px]" />
                </div>
              </div>
              
              {/* Chart Area */}
              <div className="relative flex-1 p-6">
                {/* Faint Technical Grid Background */}
                <div 
                  className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                  style={{
                    backgroundImage: `linear-gradient(#E6EAF0 1px, transparent 1px), linear-gradient(90deg, #E6EAF0 1px, transparent 1px)`,
                    backgroundSize: '24px 24px'
                  }}
                />
                
                <ResponsiveContainer width="100%" height="100%" className="relative z-10">
                  <LineChart data={chartData}>
                    <XAxis 
                      dataKey="name" 
                      stroke="#7E8794" 
                      tickLine={false} 
                      axisLine={false} 
                      fontSize={11} 
                      fontFamily="monospace" 
                      dy={10}
                    />
                    <YAxis stroke="#7E8794" tickLine={false} axisLine={false} hide />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#151A22",
                        borderColor: "#2A313C",
                        borderRadius: "6px",
                        fontSize: "12px",
                        fontFamily: "monospace",
                        boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
                      }}
                      labelStyle={{ color: "#E6EAF0", marginBottom: "4px" }}
                      itemStyle={{ color: "#A3ACB9" }}
                    />
                    <Line
                      type="monotone"
                      dataKey="load"
                      stroke="#E6EAF0"
                      strokeWidth={2}
                      dot={{ r: 3, fill: "#0E1116", stroke: "#E6EAF0", strokeWidth: 2 }}
                      activeDot={{ r: 5, fill: "#E6EAF0", stroke: "#0E1116", strokeWidth: 2 }}
                      name="Operational Load"
                      animationDuration={1500}
                    />
                    <Line
                      type="monotone"
                      dataKey="capacity"
                      stroke="#3A5CCC"
                      strokeWidth={2}
                      strokeDasharray="4 4"
                      dot={false}
                      activeDot={false}
                      name="Delivery Capacity"
                      animationDuration={1500}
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