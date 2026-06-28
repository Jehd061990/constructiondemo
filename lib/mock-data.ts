export const kpiCards = [
  {
    label: "Active Projects",
    value: "12",
    delta: "+5%",
    caption: "in the pipeline",
    tone: "sky",
  },
  {
    label: "Projects Completed",
    value: "38",
    delta: "+8%",
    caption: "this quarter",
    tone: "emerald",
  },
  {
    label: "Workers On Site",
    value: "247",
    delta: "+3%",
    caption: "today",
    tone: "violet",
  },
  {
    label: "Open Issues",
    value: "8",
    delta: "-12%",
    caption: "critical review",
    tone: "amber",
  },
  {
    label: "Budget Utilization",
    value: "72%",
    delta: "+6%",
    caption: "forecast",
    tone: "indigo",
  },
  {
    label: "Overall Progress",
    value: "81%",
    delta: "+4%",
    caption: "project average",
    tone: "cyan",
  },
];

export const projectOverview = {
  name: "Skyline Corporate Tower",
  client: "ABC Construction Inc.",
  status: "On Track",
  completion: 81,
  startDate: "January 15",
  finishDate: "October 30",
  budget: "$8,400,000",
  spent: "$6,150,000",
  remaining: "$2,250,000",
  description:
    "A flagship high-rise development delivering premium office space, smart systems, and an elevated tenant experience.",
};

export const projectStages = [
  { label: "Foundation", progress: 100 },
  { label: "Structural", progress: 100 },
  { label: "Electrical", progress: 74 },
  { label: "Plumbing", progress: 69 },
  { label: "Interior", progress: 52 },
  { label: "Finishing", progress: 28 },
];

export const timelineTasks = [
  {
    task: "Foundation",
    progress: 100,
    status: "Complete",
    team: "Civil Crew",
    start: "Jan 15",
    end: "Feb 10",
  },
  {
    task: "Structure",
    progress: 100,
    status: "Complete",
    team: "Frame Team",
    start: "Feb 12",
    end: "Mar 28",
  },
  {
    task: "Electrical",
    progress: 74,
    status: "In Progress",
    team: "Power Systems",
    start: "Apr 01",
    end: "May 20",
  },
  {
    task: "Plumbing",
    progress: 69,
    status: "In Progress",
    team: "Water Works",
    start: "Apr 10",
    end: "May 30",
  },
  {
    task: "Roofing",
    progress: 46,
    status: "Upcoming",
    team: "Roof Specialists",
    start: "Jun 01",
    end: "Jun 22",
  },
  {
    task: "Interior",
    progress: 52,
    status: "In Progress",
    team: "Finishing Team",
    start: "Jun 10",
    end: "Aug 12",
  },
  {
    task: "Painting",
    progress: 18,
    status: "Upcoming",
    team: "Surface Studio",
    start: "Aug 15",
    end: "Sep 18",
  },
  {
    task: "Inspection",
    progress: 0,
    status: "Pending",
    team: "QA Team",
    start: "Sep 20",
    end: "Sep 28",
  },
];

export const workforceStats = [
  { label: "Engineers", value: "12" },
  { label: "Foremen", value: "8" },
  { label: "Workers", value: "187" },
  { label: "Subcontractors", value: "40" },
  { label: "Attendance Today", value: "96%" },
];

export const equipmentRows = [
  { name: "Excavator", status: "Running", location: "Zone A" },
  { name: "Tower Crane", status: "Maintenance", location: "Core B" },
  { name: "Concrete Mixer", status: "Running", location: "Yard 1" },
  { name: "Bulldozer", status: "Idle", location: "Staging" },
  { name: "Forklift", status: "Running", location: "Warehouse" },
];

export const budgetAllocation = [
  { label: "Labor", value: 34, color: "#0ea5e9" },
  { label: "Materials", value: 28, color: "#6366f1" },
  { label: "Equipment", value: 16, color: "#14b8a6" },
  { label: "Permits", value: 12, color: "#f97316" },
  { label: "Miscellaneous", value: 10, color: "#f59e0b" },
];

export const monthlySpending = [
  { month: "Jan", amount: 420000 },
  { month: "Feb", amount: 510000 },
  { month: "Mar", amount: 590000 },
  { month: "Apr", amount: 680000 },
  { month: "May", amount: 730000 },
  { month: "Jun", amount: 850000 },
  { month: "Jul", amount: 920000 },
  { month: "Aug", amount: 870000 },
];

export const inventoryItems = [
  { name: "Steel Bars", current: 16, min: 12, status: "Healthy" },
  { name: "Concrete", current: 24, min: 18, status: "Stable" },
  { name: "Cement", current: 14, min: 10, status: "Restock" },
  { name: "Electrical Wires", current: 21, min: 14, status: "Healthy" },
  { name: "PVC Pipes", current: 17, min: 12, status: "Stable" },
  { name: "Paint", current: 9, min: 8, status: "Low" },
];

export const siteIssues = [
  { title: "Concrete Delivery Delayed", priority: "High" },
  { title: "Electrical Inspection Pending", priority: "Medium" },
  { title: "Missing Materials", priority: "High" },
  { title: "Safety Audit Scheduled", priority: "Low" },
];

export const taskBoard = [
  {
    column: "To Do",
    items: [
      {
        title: "Install site access gates",
        owner: "Liam",
        priority: "High",
        due: "Jun 08",
      },
      {
        title: "Review structural CAD drawings",
        owner: "Maya",
        priority: "Medium",
        due: "Jun 12",
      },
    ],
  },
  {
    column: "In Progress",
    items: [
      {
        title: "Coordinate crane schedule",
        owner: "Ravi",
        priority: "High",
        due: "Jun 05",
      },
      {
        title: "Inspect concrete pours",
        owner: "Sofia",
        priority: "High",
        due: "Jun 06",
      },
    ],
  },
  {
    column: "Review",
    items: [
      {
        title: "Approve electrical conduit layout",
        owner: "Noah",
        priority: "Medium",
        due: "Jun 10",
      },
    ],
  },
  {
    column: "Completed",
    items: [
      {
        title: "Finalize foundation design",
        owner: "Emma",
        priority: "Low",
        due: "May 28",
      },
    ],
  },
];

export const documents = [
  "Blueprint.pdf",
  "StructuralPlan.dwg",
  "InspectionReport.pdf",
  "SafetyChecklist.pdf",
  "Permit.pdf",
];

export const reportsData = {
  monthlyProgress: [
    { label: "Jan", value: 18 },
    { label: "Feb", value: 32 },
    { label: "Mar", value: 46 },
    { label: "Apr", value: 58 },
    { label: "May", value: 71 },
    { label: "Jun", value: 81 },
  ],
  budgetTrend: [
    { label: "Jan", value: 220000 },
    { label: "Feb", value: 325000 },
    { label: "Mar", value: 430000 },
    { label: "Apr", value: 560000 },
    { label: "May", value: 670000 },
    { label: "Jun", value: 760000 },
  ],
  workerProductivity: [
    { label: "Week 1", value: 72 },
    { label: "Week 2", value: 78 },
    { label: "Week 3", value: 83 },
    { label: "Week 4", value: 88 },
  ],
  equipmentUtilization: [
    { label: "Excavator", value: 88 },
    { label: "Crane", value: 75 },
    { label: "Mixer", value: 82 },
    { label: "Forklift", value: 68 },
  ],
};

export const mapPoints = [
  { label: "Building A", x: 22, y: 30 },
  { label: "Warehouse", x: 72, y: 58 },
  { label: "Parking", x: 38, y: 72 },
  { label: "Office", x: 54, y: 24 },
  { label: "Material Yard", x: 84, y: 38 },
];

export const activityFeed = [
  { time: "08:12", event: "Worker checked in" },
  { time: "09:05", event: "Inspection completed" },
  { time: "10:21", event: "Concrete delivered" },
  { time: "11:30", event: "Budget updated" },
  { time: "13:15", event: "Blueprint uploaded" },
];

export const projectDetails = {
  overview:
    "Skyline Corporate Tower is a marquee commercial campus delivering 48 floors of premium office, mixed-use retail, and smart building infrastructure for modern enterprises.",
  timeline: [
    { phase: "Design", status: "Complete" },
    { phase: "Permitting", status: "Complete" },
    { phase: "Construction", status: "In Progress" },
    { phase: "Commissioning", status: "Pending" },
  ],
  team: [
    { name: "Maya Lin", role: "Project Manager" },
    { name: "Noah Carter", role: "Site Engineer" },
    { name: "Sofia Patel", role: "Lead Architect" },
    { name: "Ravi Shah", role: "Procurement Lead" },
  ],
  equipment: [
    { name: "Tower Crane", status: "Maintenance" },
    { name: "Concrete Mixer", status: "Running" },
    { name: "Excavator", status: "Running" },
  ],
  photos: [
    { label: "Exterior View", src: "/construction-skyline-1.jpg" },
    { label: "Core Structure", src: "/construction-skyline-2.jpg" },
    { label: "Site Command", src: "/construction-skyline-3.jpg" },
  ],
};
