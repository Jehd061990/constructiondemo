"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Search,
  Bell,
  ChevronDown,
  ChevronRight,
  UserCircle,
  LayoutDashboard,
  ClipboardList,
  CalendarDays,
  Briefcase,
  Wallet,
  Users,
  Truck,
  FileText,
  BarChart3,
  Settings,
  MapPin,
} from "lucide-react";
import { MetricCard } from "@/components/ui/metric-card";
import { SectionCard } from "@/components/ui/section-card";
import { ProgressBar } from "@/components/ui/progress-bar";
import { StatusPill } from "@/components/ui/status-pill";
import {
  activityFeed,
  budgetAllocation,
  documents,
  equipmentRows,
  inventoryItems,
  mapPoints,
  monthlySpending,
  projectOverview,
  projectStages,
  reportsData,
  kpiCards,
  siteIssues,
  taskBoard,
  timelineTasks,
  workforceStats,
} from "@/lib/mock-data";

const sidebarItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Projects", icon: Briefcase },
  { label: "Schedule", icon: CalendarDays },
  { label: "Tasks", icon: ClipboardList },
  { label: "Budget", icon: Wallet },
  { label: "Workforce", icon: Users },
  { label: "Equipment", icon: Truck },
  { label: "Documents", icon: FileText },
  { label: "Reports", icon: BarChart3 },
  { label: "Settings", icon: Settings },
];

const projectOptions = [
  "Skyline Corporate Tower",
  "Metro Infrastructure Hub",
  "Prime Builders Depot",
];

const priorityTone = (priority: string) =>
  priority === "High"
    ? "danger"
    : priority === "Medium"
      ? "warning"
      : "neutral";

const statusTone = (status: string) =>
  status === "Complete"
    ? "success"
    : status === "In Progress"
      ? "warning"
      : status === "neutral"
        ? "neutral"
        : "warning";

export default function Home() {
  const [activeItem, setActiveItem] = useState("Dashboard");
  const [project, setProject] = useState(projectOptions[0]);
  const [query, setQuery] = useState("");

  const filteredTasks = useMemo(
    () =>
      taskBoard.map((column) => ({
        ...column,
        items: column.items.filter((item) =>
          `${item.title} ${item.owner}`
            .toLowerCase()
            .includes(query.toLowerCase()),
        ),
      })),
    [query],
  );

  return (
    <div className="min-h-screen bg-slate-100 text-slate-950">
      <div className="mx-auto flex min-h-screen max-w-[1800px] gap-6 px-4 py-5 sm:px-6 lg:px-8">
        <aside className="hidden w-80 flex-col rounded-[2rem] border border-slate-800/60 bg-slate-950 p-6 text-slate-100 shadow-2xl shadow-slate-950/20 lg:flex">
          <div className="mb-10 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.32em] text-slate-500">
                Construction
              </p>
              <h1 className="mt-2 text-xl font-semibold uppercase tracking-[0.16em] text-white">
                Jandoc BuildOps
              </h1>
            </div>
          </div>

          <nav className="space-y-2">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const active = activeItem === item.label;
              return (
                <button
                  key={item.label}
                  onClick={() => setActiveItem(item.label)}
                  className={`flex w-full items-center gap-3 rounded-3xl px-4 py-3 text-left text-sm font-medium transition ${
                    active
                      ? "bg-slate-800 text-white shadow-lg shadow-slate-950/10"
                      : "text-slate-400 hover:bg-slate-900/70 hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="mt-auto space-y-4 rounded-[1.75rem] border border-slate-800/80 bg-slate-900/80 p-4">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-3xl bg-slate-800 p-3 text-slate-200">
                <UserCircle className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  Casey Sterling
                </p>
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                  Head of Delivery
                </p>
              </div>
            </div>
            <div className="grid gap-3 rounded-3xl bg-slate-950/80 p-3">
              <div className="rounded-3xl border border-slate-800/80 bg-slate-900/90 px-4 py-3 text-sm text-slate-300">
                Live jobs
              </div>
              <div className="rounded-3xl border border-slate-800/80 bg-slate-900/90 px-4 py-3 text-sm text-slate-300">
                12 active sites
              </div>
            </div>
          </div>
        </aside>

        <main className="flex-1">
          <div className="mb-6 flex flex-col gap-4 rounded-[2rem] bg-white p-6 shadow-sm shadow-slate-900/5 lg:px-8 lg:py-7">
            <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-sky-600">
                  Construction Command Center
                </p>
                <h2 className="mt-3 text-3xl font-semibold text-slate-950">
                  Skyline Corporate Tower
                </h2>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="relative flex w-full max-w-md items-center rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 shadow-sm shadow-slate-950/5">
                  <Search className="h-4 w-4 text-slate-400" />
                  <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search tasks, teams, equipment"
                    className="ml-3 w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                  />
                </div>
                <button className="inline-flex items-center gap-2 rounded-3xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
                  <Bell className="h-4 w-4" />
                  Notifications
                </button>
                <div className="inline-flex items-center gap-3 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <div className="h-10 w-10 rounded-3xl bg-slate-900 text-white">
                    <UserCircle className="h-5 w-5" />
                  </div>
                  <div className="hidden flex-col sm:flex">
                    <p className="text-sm font-semibold text-slate-950">
                      Casey S.
                    </p>
                    <p className="text-sm text-slate-500">Skyline Tower</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
              <div className="grid gap-5 xl:grid-cols-3">
                {kpiCards.map((card) => (
                  <MetricCard
                    key={card.label}
                    label={card.label}
                    value={card.value}
                    delta={card.delta}
                    caption={card.caption}
                  />
                ))}
              </div>
              <SectionCard
                title="Current Project"
                subtitle="Project health overview"
                action={
                  <Link
                    href="/construction/projects/skyline"
                    className="inline-flex items-center gap-2 rounded-3xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-900"
                  >
                    View details
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                }
              >
                <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                  <div className="space-y-4 rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm text-slate-500">Project</p>
                        <p className="mt-2 text-xl font-semibold text-slate-950">
                          {projectOverview.name}
                        </p>
                      </div>
                      <StatusPill
                        status={projectOverview.status}
                        variant="success"
                      />
                    </div>
                    <p className="text-sm text-slate-600">
                      {projectOverview.description}
                    </p>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {[
                        ["Client", projectOverview.client],
                        ["Start Date", projectOverview.startDate],
                        ["Estimate Finish", projectOverview.finishDate],
                        ["Completion", `${projectOverview.completion}%`],
                      ].map(([label, value]) => (
                        <div
                          key={label}
                          className="rounded-3xl bg-white p-4 shadow-sm shadow-slate-900/5"
                        >
                          <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                            {label}
                          </p>
                          <p className="mt-2 text-sm font-semibold text-slate-950">
                            {value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6">
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-sm uppercase tracking-[0.22em] text-slate-500">
                        Budget
                      </p>
                      <p className="text-sm font-semibold text-slate-900">
                        {projectOverview.budget}
                      </p>
                    </div>
                    <div className="mt-6 space-y-4">
                      {[
                        ["Spent", projectOverview.spent],
                        ["Remaining", projectOverview.remaining],
                      ].map(([label, value]) => (
                        <div
                          key={label}
                          className="flex items-center justify-between rounded-3xl bg-white px-4 py-4 text-sm shadow-sm shadow-slate-900/5"
                        >
                          <span className="text-slate-600">{label}</span>
                          <span className="font-semibold text-slate-950">
                            {value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </SectionCard>
            </div>
          </div>

          <div className="grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
            <div className="space-y-6">
              <SectionCard
                title="Project Progress"
                subtitle="Delivery phase completion"
              >
                <div className="grid gap-4 lg:grid-cols-2">
                  <div className="space-y-5 rounded-[2rem] border border-slate-200 bg-slate-50 p-6">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm uppercase tracking-[0.28em] text-slate-500">
                          Overall Progress
                        </p>
                        <p className="mt-3 text-4xl font-semibold text-slate-950">
                          {projectOverview.completion}%
                        </p>
                      </div>
                      <div className="h-20 w-20 rounded-full bg-slate-900/90 p-4 text-center text-white ring-4 ring-slate-50">
                        <p className="text-2xl font-semibold">81</p>
                        <p className="text-xs uppercase tracking-[0.24em] text-slate-300">
                          %
                        </p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      {projectStages.map((stage) => (
                        <ProgressBar
                          key={stage.label}
                          label={stage.label}
                          progress={stage.progress}
                          accent={
                            stage.progress === 100
                              ? "bg-emerald-500"
                              : stage.progress > 70
                                ? "bg-sky-500"
                                : stage.progress > 40
                                  ? "bg-violet-500"
                                  : "bg-amber-500"
                          }
                        />
                      ))}
                    </div>
                  </div>

                  <div className="space-y-5 rounded-[2rem] border border-slate-200 bg-slate-50 p-6">
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                      Construction Timeline
                    </p>
                    <div className="space-y-4">
                      {timelineTasks.map((task) => (
                        <div
                          key={task.task}
                          className="rounded-3xl border border-slate-200 bg-white p-4"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <p className="text-sm font-semibold text-slate-950">
                                {task.task}
                              </p>
                              <p className="mt-2 text-sm text-slate-500">
                                {task.team}
                              </p>
                            </div>
                            <StatusPill
                              status={task.status}
                              variant={statusTone(task.status)}
                            />
                          </div>
                          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <span className="text-sm text-slate-500">
                              {task.start} - {task.end}
                            </span>
                            <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100 sm:max-w-xs">
                              <div
                                className="h-full rounded-full bg-sky-500"
                                style={{ width: `${task.progress}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </SectionCard>

              <SectionCard
                title="Workforce Overview"
                subtitle="On-site attendance and staffing"
              >
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {workforceStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-5 shadow-sm shadow-slate-900/5"
                    >
                      <p className="text-sm uppercase tracking-[0.24em] text-slate-500">
                        {stat.label}
                      </p>
                      <p className="mt-4 text-3xl font-semibold text-slate-950">
                        {stat.value}
                      </p>
                    </div>
                  ))}
                </div>
              </SectionCard>

              <SectionCard
                title="Equipment Status"
                subtitle="Live machine health"
              >
                <div className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-slate-50">
                  <table className="min-w-full divide-y divide-slate-200 text-left text-sm text-slate-700">
                    <thead className="bg-slate-100 text-slate-500">
                      <tr>
                        <th className="px-5 py-4 font-semibold uppercase tracking-[0.24em]">
                          Equipment
                        </th>
                        <th className="px-5 py-4 font-semibold uppercase tracking-[0.24em]">
                          Status
                        </th>
                        <th className="px-5 py-4 font-semibold uppercase tracking-[0.24em]">
                          Location
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {equipmentRows.map((row) => (
                        <tr
                          key={row.name}
                          className="transition hover:bg-slate-50"
                        >
                          <td className="px-5 py-4 font-semibold text-slate-900">
                            {row.name}
                          </td>
                          <td className="px-5 py-4">
                            <StatusPill
                              status={row.status}
                              variant={
                                row.status === "Running"
                                  ? "success"
                                  : row.status === "Idle"
                                    ? "warning"
                                    : "warning"
                              }
                            />
                          </td>
                          <td className="px-5 py-4 text-slate-600">
                            {row.location}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </SectionCard>
            </div>

            <div className="space-y-6">
              <SectionCard
                title="Budget & Inventory"
                subtitle="Spend and procurement health"
              >
                <div className="grid gap-6">
                  <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm uppercase tracking-[0.24em] text-slate-500">
                          Budget Allocation
                        </p>
                        <p className="mt-2 text-lg font-semibold text-slate-950">
                          Allocation by category
                        </p>
                      </div>
                    </div>
                    <div className="mt-5 h-[260px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={budgetAllocation}
                            dataKey="value"
                            nameKey="label"
                            innerRadius={58}
                            outerRadius={90}
                            paddingAngle={3}
                          >
                            {budgetAllocation.map((entry) => (
                              <Cell key={entry.label} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip
                            contentStyle={{
                              borderRadius: 16,
                              borderColor: "#e2e8f0",
                            }}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      {budgetAllocation.map((item) => (
                        <div
                          key={item.label}
                          className="rounded-3xl bg-white p-4 shadow-sm shadow-slate-900/5"
                        >
                          <p className="text-sm text-slate-500">{item.label}</p>
                          <p className="mt-2 text-xl font-semibold text-slate-950">
                            {item.value}%
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm uppercase tracking-[0.24em] text-slate-500">
                          Monthly Spending
                        </p>
                        <p className="mt-2 text-lg font-semibold text-slate-950">
                          Trend by month
                        </p>
                      </div>
                    </div>
                    <div className="mt-6 h-48">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                          data={monthlySpending}
                          margin={{ top: 10, right: 0, left: -20, bottom: 0 }}
                        >
                          <defs>
                            <linearGradient
                              id="spendGrad"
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
                            dataKey="month"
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
                            dataKey="amount"
                            stroke="#0ea5e9"
                            fill="url(#spendGrad)"
                            strokeWidth={3}
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </SectionCard>

              <SectionCard
                title="Material Inventory"
                subtitle="Stock levels and reorder risk"
              >
                <div className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-slate-50">
                  <table className="min-w-full divide-y divide-slate-200 text-left text-sm text-slate-700">
                    <thead className="bg-slate-100 text-slate-500">
                      <tr>
                        <th className="px-5 py-4 font-semibold uppercase tracking-[0.24em]">
                          Material
                        </th>
                        <th className="px-5 py-4 font-semibold uppercase tracking-[0.24em]">
                          Current Stock
                        </th>
                        <th className="px-5 py-4 font-semibold uppercase tracking-[0.24em]">
                          Min Stock
                        </th>
                        <th className="px-5 py-4 font-semibold uppercase tracking-[0.24em]">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {inventoryItems.map((item) => (
                        <tr
                          key={item.name}
                          className="transition hover:bg-slate-50"
                        >
                          <td className="px-5 py-4 font-semibold text-slate-900">
                            {item.name}
                          </td>
                          <td className="px-5 py-4">{item.current}</td>
                          <td className="px-5 py-4">{item.min}</td>
                          <td className="px-5 py-4">
                            <StatusPill
                              status={item.status}
                              variant={
                                item.status === "Low"
                                  ? "danger"
                                  : item.status === "Restock"
                                    ? "warning"
                                    : "success"
                              }
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </SectionCard>
            </div>
          </div>

          <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-6">
              <SectionCard title="Site Issues" subtitle="Current issue tracker">
                <div className="grid gap-4 sm:grid-cols-2">
                  {siteIssues.map((issue) => (
                    <div
                      key={issue.title}
                      className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-5 shadow-sm shadow-slate-900/5"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-sm font-semibold text-slate-950">
                          {issue.title}
                        </p>
                        <StatusPill
                          status={issue.priority}
                          variant={
                            issue.priority === "High"
                              ? "danger"
                              : issue.priority === "Medium"
                                ? "warning"
                                : "neutral"
                          }
                        />
                      </div>
                      <p className="mt-3 text-sm text-slate-600">
                        Assigned team will intervene within 24 hours.
                      </p>
                    </div>
                  ))}
                </div>
              </SectionCard>

              <SectionCard title="Task Board" subtitle="Kanban workflow">
                <div className="space-y-4">
                  {filteredTasks.map((column) => (
                    <div
                      key={column.column}
                      className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-4"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold text-slate-900">
                          {column.column}
                        </p>
                        <span className="text-xs uppercase tracking-[0.22em] text-slate-500">
                          {column.items.length}
                        </span>
                      </div>
                      <div className="mt-4 space-y-3">
                        {column.items.map((item) => (
                          <div
                            key={item.title}
                            className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm shadow-slate-900/5"
                          >
                            <div className="flex items-center justify-between gap-3">
                              <p className="font-semibold text-slate-950">
                                {item.title}
                              </p>
                              <StatusPill
                                status={item.priority}
                                variant={priorityTone(item.priority)}
                              />
                            </div>
                            <p className="mt-3 text-sm text-slate-500">
                              {item.owner} · Due {item.due}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </SectionCard>
            </div>

            <div className="space-y-6">
              <SectionCard
                title="Documents"
                subtitle="Latest project artifacts"
              >
                <div className="space-y-3">
                  {documents.map((doc) => (
                    <div
                      key={doc}
                      className="flex items-center justify-between rounded-[1.75rem] border border-slate-200 bg-slate-50 px-4 py-4"
                    >
                      <div>
                        <p className="font-semibold text-slate-950">{doc}</p>
                        <p className="text-sm text-slate-500">Uploaded today</p>
                      </div>
                      <button className="rounded-3xl bg-slate-950 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white transition hover:bg-slate-900">
                        Download
                      </button>
                    </div>
                  ))}
                </div>
              </SectionCard>

              <SectionCard title="Site Map" subtitle="Construction site layout">
                <div className="relative overflow-hidden rounded-[1.75rem] border border-slate-200 bg-slate-950 p-6 text-slate-50">
                  <div className="aspect-[3/2] rounded-[1.5rem] bg-slate-900 p-6">
                    <svg viewBox="0 0 360 240" className="h-full w-full">
                      <rect
                        x="16"
                        y="16"
                        width="328"
                        height="208"
                        rx="28"
                        fill="#020617"
                      />
                      <path
                        d="M40 84 Q140 20 250 90 T328 80"
                        stroke="#334155"
                        strokeWidth="3"
                        fill="none"
                      />
                      <path
                        d="M28 160 Q120 210 220 166 T330 168"
                        stroke="#334155"
                        strokeWidth="3"
                        fill="none"
                      />
                      {mapPoints.map((point) => (
                        <g key={point.label}>
                          <circle
                            cx={point.x * 3}
                            cy={point.y * 2.2}
                            r="6"
                            fill="#38bdf8"
                          />
                          <text
                            x={point.x * 3 + 12}
                            y={point.y * 2.2 + 4}
                            fill="#cbd5e1"
                            fontSize="10"
                          >
                            {point.label}
                          </text>
                        </g>
                      ))}
                    </svg>
                  </div>
                </div>
              </SectionCard>

              <SectionCard
                title="Recent Activity"
                subtitle="Operational timeline"
              >
                <div className="space-y-4">
                  {activityFeed.map((item) => (
                    <div
                      key={item.time}
                      className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 shadow-sm shadow-slate-900/5"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <p className="font-semibold text-slate-950">
                          {item.event}
                        </p>
                        <span className="text-sm text-slate-500">
                          {item.time}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </SectionCard>
            </div>
          </div>

          <div className="grid gap-6 xl:grid-cols-3">
            <SectionCard
              title="Monthly Progress"
              subtitle="Team delivery velocity"
            >
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={reportsData.monthlyProgress}
                    margin={{ top: 10, right: 0, left: -20, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient
                        id="progressGrad"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#6366f1"
                          stopOpacity={0.35}
                        />
                        <stop
                          offset="95%"
                          stopColor="#6366f1"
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
                      stroke="#6366f1"
                      fill="url(#progressGrad)"
                      strokeWidth={3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </SectionCard>

            <SectionCard title="Budget Trend" subtitle="Monthly spend cadence">
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={reportsData.budgetTrend}
                    margin={{ top: 10, right: 0, left: -20, bottom: 0 }}
                  >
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
                    <Bar
                      dataKey="value"
                      fill="#0ea5e9"
                      radius={[12, 12, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </SectionCard>

            <SectionCard
              title="Worker Productivity"
              subtitle="Weekly output score"
            >
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={reportsData.workerProductivity}
                    margin={{ top: 10, right: 0, left: -20, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="prodGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop
                          offset="5%"
                          stopColor="#14b8a6"
                          stopOpacity={0.35}
                        />
                        <stop
                          offset="95%"
                          stopColor="#14b8a6"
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
                      stroke="#14b8a6"
                      fill="url(#prodGrad)"
                      strokeWidth={3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </SectionCard>
          </div>
        </main>
      </div>
    </div>
  );
}
