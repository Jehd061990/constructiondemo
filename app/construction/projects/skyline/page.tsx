"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowRight,
  Briefcase,
  Building2,
  ClipboardList,
  FileText,
  Users,
  Video,
  BarChart3,
} from "lucide-react";
import { projectDetails } from "@/lib/mock-data";
import { SectionCard } from "@/components/ui/section-card";
import { StatusPill } from "@/components/ui/status-pill";

const projectMenu = [
  "Overview",
  "Budget",
  "Schedule",
  "Team",
  "Equipment",
  "Photos",
  "Reports",
  "Documents",
];

export default function SkylineProjectPage() {
  return (
    <div className="min-h-screen bg-slate-100 py-6 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1400px] space-y-6">
        <div className="flex flex-col gap-4 rounded-[2rem] bg-white p-6 shadow-sm shadow-slate-900/5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-sky-600">
              Project Details
            </p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-950">
              Skyline Corporate Tower
            </h1>
          </div>
          <div className="flex flex-wrap gap-3">
            {projectMenu.map((item) => (
              <Link
                key={item}
                href="#"
                className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
          <div className="space-y-6">
            <SectionCard
              title="Overview"
              subtitle="Project summary and timeline"
            >
              <div className="grid gap-6 lg:grid-cols-2">
                <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-500">
                    Overview
                  </p>
                  <p className="mt-4 text-slate-700">
                    {projectDetails.overview}
                  </p>
                </div>
                <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-500">
                    Project phases
                  </p>
                  <div className="mt-5 space-y-4">
                    {projectDetails.timeline.map((item) => (
                      <div
                        key={item.phase}
                        className="flex items-center justify-between rounded-3xl bg-white px-4 py-4 shadow-sm shadow-slate-900/5"
                      >
                        <div>
                          <p className="font-semibold text-slate-950">
                            {item.phase}
                          </p>
                          <p className="text-sm text-slate-500">Phase status</p>
                        </div>
                        <StatusPill
                          status={item.status}
                          variant={
                            item.status === "Complete"
                              ? "success"
                              : item.status === "In Progress"
                                ? "warning"
                                : "neutral"
                          }
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </SectionCard>

            <SectionCard
              title="Financial Snapshot"
              subtitle="Budget health at a glance"
            >
              <div className="grid gap-6 lg:grid-cols-3">
                {[
                  ["Total Budget", "$8,400,000"],
                  ["Committed", "$6,150,000"],
                  ["Remaining", "$2,250,000"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-5 shadow-sm shadow-slate-900/5"
                  >
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-500">
                      {label}
                    </p>
                    <p className="mt-4 text-xl font-semibold text-slate-950">
                      {value}
                    </p>
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard title="Team" subtitle="Core project leadership">
              <div className="grid gap-4 sm:grid-cols-2">
                {projectDetails.team.map((member) => (
                  <div
                    key={member.name}
                    className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-5 shadow-sm shadow-slate-900/5"
                  >
                    <p className="font-semibold text-slate-950">
                      {member.name}
                    </p>
                    <p className="mt-2 text-sm text-slate-500">{member.role}</p>
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>

          <div className="space-y-6">
            <SectionCard title="Equipment" subtitle="Key machinery status">
              <div className="space-y-4">
                {projectDetails.equipment.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-[1.75rem] border border-slate-200 bg-slate-50 px-5 py-4 shadow-sm shadow-slate-900/5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-semibold text-slate-950">
                          {item.name}
                        </p>
                        <p className="text-sm text-slate-500">
                          Operational state
                        </p>
                      </div>
                      <StatusPill
                        status={item.status}
                        variant={
                          item.status === "Running"
                            ? "success"
                            : item.status === "Maintenance"
                              ? "warning"
                              : "neutral"
                        }
                      />
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard title="Photos" subtitle="Site progress imagery">
              <div className="grid gap-4">
                {projectDetails.photos.map((photo) => (
                  <div
                    key={photo.label}
                    className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-slate-950 text-slate-50"
                  >
                    <div className="aspect-[4/3] bg-slate-900" />
                    <div className="p-4">
                      <p className="font-semibold text-white">{photo.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard title="Reports" subtitle="Key performance trends">
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={projectDetails.timeline.map((item, index) => ({
                      label: item.phase,
                      value: 25 + index * 20,
                    }))}
                    margin={{ top: 10, right: 0, left: -20, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient
                        id="detailGrad"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#0ea5e9"
                          stopOpacity={0.35}
                        />
                        <stop
                          offset="95%"
                          stopColor="#0ea5e9"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      stroke="#e2e8f0"
                      strokeDasharray="3 3"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="label"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#94a3b8" }}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#94a3b8" }}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: 16,
                        borderColor: "#e2e8f0",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#0ea5e9"
                      fill="url(#detailGrad)"
                      strokeWidth={3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </SectionCard>
          </div>
        </div>
      </div>
    </div>
  );
}
