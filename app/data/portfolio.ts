// app/data/portfolio.ts
import type { Project, Service, Tool, KPICard, CaseStudy } from "../types";

export const kpiCards: KPICard[] = [
  {
    label: "Years Experience",
    value: "3",
    suffix: "+",
    description: "Across BI, automation & technical support",
    accentColor: "accent-blue",
    icon: "📅",
  },
  {
    label: "Dashboards Built",
    value: "20",
    suffix: "+",
    description: "Power BI, Looker Studio, real-time KPI reports",
    accentColor: "accent-cyan",
    icon: "📊",
  },
  {
    label: "Automation Projects",
    value: "15",
    suffix: "+",
    description: "Workflows, scripts, and data pipelines",
    accentColor: "accent-violet",
    icon: "⚙️",
  },
  {
    label: "Efficiency Improved",
    value: "80",
    suffix: "%+",
    description: "Average reporting time reduction for clients",
    accentColor: "accent-emerald",
    icon: "🚀",
  },
];

export const projects: Project[] = [
  {
    id: "financial-dashboard",
    title: "Financial KPI Dashboard",
    description:
      "Real-time Looker Studio dashboard tracking invoice status, payment aging, and SLA performance across finance operations.",
    tools: ["Looker Studio", "SAP Ariba", "Google Sheets", "KNIME"],
    impact: "Reduced reporting time by 80% and enabled daily finance visibility.",
    category: "Dashboard",
    accentColor: "accent-cyan",
    featured: true,
  },
  {
    id: "bi-snowflake",
    title: "Customer Intelligence BI System",
    description:
      "End-to-end BI solution analyzing customer acquisition, churn, and campaign performance with self-service dashboards.",
    tools: ["Snowflake SQL", "Looker", "Python", "KNIME"],
    impact: "Delivered actionable insights that informed strategic growth decisions.",
    category: "BI",
    accentColor: "accent-blue",
    featured: true,
  },
  {
    id: "apps-script-automation",
    title: "Google Workspace Automation Suite",
    description:
      "Custom Google Apps Script system automating data collection, report generation, and cross-platform workflows.",
    tools: ["Google Apps Script", "Google Sheets", "Google Forms", "BigQuery"],
    impact: "Eliminated 10+ hours/week of manual data entry across the team.",
    category: "Automation",
    accentColor: "accent-violet",
    featured: true,
  },
  {
    id: "scada-analytics",
    title: "SCADA Support Analytics Platform",
    description:
      "SharePoint-based ticket system and QA/QC tracker replacing outdated Excel workflows with real-time auditable platforms.",
    tools: ["SharePoint", "PostgreSQL", "Wireshark", "Power BI"],
    impact: "Transformed nationwide incident tracking with full audit trail.",
    category: "Data",
    accentColor: "accent-amber",
    featured: false,
  },
  {
    id: "powerbi-ops",
    title: "Operations KPI Monitor",
    description:
      "Power BI dashboard suite for operational monitoring with automated data refresh and executive-ready views.",
    tools: ["Power BI", "SQL", "Excel", "SAP HANA"],
    impact: "Gave leadership daily operational visibility with zero manual effort.",
    category: "Dashboard",
    accentColor: "accent-emerald",
    featured: false,
  },
  {
    id: "etl-pipeline",
    title: "Automated ETL Data Pipeline",
    description:
      "KNIME-based ETL pipeline integrating data from SAP, Excel, and cloud sources into a clean, analysis-ready layer.",
    tools: ["KNIME", "SAP HANA S/4", "Python", "Excel"],
    impact: "Cut data preparation time from 4 hours to under 20 minutes daily.",
    category: "Automation",
    accentColor: "accent-cyan",
    featured: false,
  },
];

export const services: Service[] = [
  {
    id: "dashboard-dev",
    title: "Dashboard Development",
    description: "Beautiful, real-time dashboards your team will actually use.",
    features: [
      "Power BI & Looker Studio dashboards",
      "KPI cards and executive summaries",
      "Automated data refresh",
      "Mobile-responsive layouts",
    ],
    icon: "📊",
    accentColor: "accent-blue",
  },
  {
    id: "data-automation",
    title: "Workflow Automation",
    description: "Eliminate repetitive tasks and let your data move itself.",
    features: [
      "Google Apps Script automation",
      "KNIME ETL pipelines",
      "N8N & Power Automate flows",
      "Scheduled reporting systems",
    ],
    icon: "⚙️",
    accentColor: "accent-violet",
  },
  {
    id: "kpi-reporting",
    title: "KPI & Report Analysis",
    description: "Turn raw numbers into decisions with structured reporting.",
    features: [
      "Weekly / monthly KPI reports",
      "Variance and trend analysis",
      "SLA and performance tracking",
      "Executive-ready summaries",
    ],
    icon: "📈",
    accentColor: "accent-cyan",
  },
  {
    id: "data-cleaning",
    title: "Data Cleaning & Prep",
    description: "Clean, structured data is the foundation of good analysis.",
    features: [
      "Messy data auditing and fixing",
      "Deduplication and standardization",
      "SQL and Python data wrangling",
      "Delivery-ready datasets",
    ],
    icon: "🧹",
    accentColor: "accent-emerald",
  },
  {
    id: "bi-analyst",
    title: "Business Intelligence Analysis",
    description: "Deep-dive analysis that connects data to business outcomes.",
    features: [
      "Customer acquisition & churn analysis",
      "Campaign performance analytics",
      "Process bottleneck identification",
      "Strategic insight reports",
    ],
    icon: "🔍",
    accentColor: "accent-amber",
  },
  {
    id: "technical-va",
    title: "Technical VA Support",
    description: "Reliable async support for your data and ops stack.",
    features: [
      "SharePoint & Google Workspace setup",
      "Data entry and validation",
      "Documentation and SOPs",
      "Tool configuration and maintenance",
    ],
    icon: "🛠️",
    accentColor: "accent-blue",
  },
];

export const tools: Tool[] = [
  { name: "SQL",               category: "Language",   proficiency: "Expert" },
  { name: "Python",            category: "Language",   proficiency: "Advanced" },
  { name: "Google Apps Script",category: "Automation", proficiency: "Expert" },
  { name: "KNIME",             category: "Automation", proficiency: "Expert" },
  { name: "Power BI",          category: "Analytics",  proficiency: "Expert" },
  { name: "Looker Studio",     category: "Analytics",  proficiency: "Expert" },
  { name: "Looker",            category: "Analytics",  proficiency: "Advanced" },
  { name: "Snowflake",         category: "Database",   proficiency: "Advanced" },
  { name: "PostgreSQL",        category: "Database",   proficiency: "Advanced" },
  { name: "SAP Ariba",         category: "Platform",   proficiency: "Proficient" },
  { name: "SAP HANA S/4",      category: "Platform",   proficiency: "Proficient" },
  { name: "SharePoint",        category: "Platform",   proficiency: "Expert" },
  { name: "Power Automate",    category: "Automation", proficiency: "Proficient" },
  { name: "N8N",               category: "Automation", proficiency: "Proficient" },
  { name: "Excel (Advanced)",  category: "Analytics",  proficiency: "Expert" },
  { name: "Google Sheets",     category: "Analytics",  proficiency: "Expert" },
];

export const caseStudies: CaseStudy[] = [
  {
    id: "finance-reporting",
    title: "Finance Reporting Overhaul",
    client: "BPO Finance Team",
    problem:
      "The finance team spent 4+ hours daily manually compiling invoice data from SAP into Excel, creating reports with frequent errors and outdated information.",
    approach:
      "Audited the existing workflow, identified the 3 bottlenecks causing the most delays, then designed an automated pipeline to replace each one.",
    solution:
      "Built a KNIME ETL pipeline that extracted from SAP Ariba automatically, cleaned and transformed the data, then pushed it live into a Looker Studio dashboard — refreshed daily with zero manual input.",
    impact: [
      "80%+ reduction in reporting preparation time",
      "Daily real-time visibility into invoice status and payment aging",
      "SLA compliance tracking across all client accounts",
      "Eliminated manual errors in monthly close process",
    ],
    tools: ["KNIME", "SAP Ariba", "Looker Studio", "Google Sheets"],
  },
  {
    id: "scada-ticketing",
    title: "SCADA Support Ticket System",
    client: "Energy Solutions Corporation",
    problem:
      "Support incidents were tracked in scattered Excel files with no audit trail, no escalation logic, and no visibility into resolution trends or team performance.",
    approach:
      "Mapped the full support lifecycle, identified what data needed to be captured at each stage, and designed a system that would work for both field engineers and management.",
    solution:
      "Designed and launched a SharePoint-based Support Ticket System with automated status tracking, a QA/QC tracker, and a Power BI dashboard surfacing resolution times, incident trends, and team performance.",
    impact: [
      "Replaced 5 disconnected Excel trackers with one unified platform",
      "Full audit trail for every support incident nationwide",
      "Management dashboard showing real-time resolution KPIs",
      "Reduced average incident follow-up time significantly",
    ],
    tools: ["SharePoint", "Power BI", "PostgreSQL", "Excel"],
  },
];