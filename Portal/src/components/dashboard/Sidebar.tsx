import { cn } from "@/lib/utils";
import { TabType } from "./TabNavigation";
import {
  ChevronRight,
  Plus,
  Search,
  Filter,
  Download,
  Upload,
  Edit,
  Trash2,
  Eye,
  MoreVertical,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

interface SidebarSection {
  title: string;
  items: Array<{
    id: string;
    label: string;
    badge?: string | number;
    status?: "active" | "pending" | "completed" | "warning";
    sublabel?: string;
  }>;
}

const sidebarContent: Record<TabType, SidebarSection[]> = {
  "business-info": [
    {
      title: "Company Details",
      items: [
        { id: "overview", label: "Company Overview", status: "completed" },
        { id: "contacts", label: "Contact Information", status: "completed" },
        { id: "addresses", label: "Business Addresses", status: "pending" },
        {
          id: "legal",
          label: "Legal Documents",
          badge: "2",
          status: "warning",
        },
      ],
    },
    {
      title: "Compliance",
      items: [
        { id: "licenses", label: "Licenses & Permits", status: "active" },
        { id: "insurance", label: "Insurance Policies", status: "completed" },
        {
          id: "certifications",
          label: "Certifications",
          badge: "3",
          status: "completed",
        },
      ],
    },
  ],
  payroll: [
    {
      title: "Employee Management",
      items: [
        {
          id: "active-employees",
          label: "Active Employees",
          badge: "247",
          status: "active",
        },
        { id: "new-hires", label: "New Hires", badge: "12", status: "pending" },
        {
          id: "terminated",
          label: "Recently Terminated",
          badge: "3",
          status: "warning",
        },
        {
          id: "contractors",
          label: "Contractors",
          badge: "18",
          status: "active",
        },
      ],
    },
    {
      title: "Payroll Processing",
      items: [
        {
          id: "current-period",
          label: "Current Pay Period",
          sublabel: "Dec 1-15, 2024",
          status: "active",
        },
        {
          id: "approvals",
          label: "Pending Approvals",
          badge: "8",
          status: "warning",
        },
        {
          id: "payroll-reports",
          label: "Payroll Reports",
          status: "completed",
        },
        { id: "tax-filing", label: "Tax Filing", status: "completed" },
      ],
    },
  ],
  cost: [
    {
      title: "Budget Management",
      items: [
        { id: "budgets", label: "Department Budgets", status: "active" },
        {
          id: "variances",
          label: "Budget Variances",
          badge: "5",
          status: "warning",
        },
        { id: "forecasts", label: "Cost Forecasts", status: "completed" },
        {
          id: "approvals",
          label: "Pending Approvals",
          badge: "12",
          status: "pending",
        },
      ],
    },
    {
      title: "Expense Tracking",
      items: [
        {
          id: "expenses",
          label: "Recent Expenses",
          badge: "156",
          status: "active",
        },
        {
          id: "receipts",
          label: "Receipt Processing",
          badge: "23",
          status: "pending",
        },
        {
          id: "reimbursements",
          label: "Reimbursements",
          badge: "7",
          status: "warning",
        },
      ],
    },
  ],
  analytics: [
    {
      title: "Performance Metrics",
      items: [
        { id: "kpis", label: "Key Performance Indicators", status: "active" },
        { id: "trends", label: "Trend Analysis", status: "completed" },
        { id: "benchmarks", label: "Industry Benchmarks", status: "completed" },
        { id: "forecasting", label: "Predictive Analytics", status: "active" },
      ],
    },
    {
      title: "Data Sources",
      items: [
        { id: "financial", label: "Financial Data", status: "completed" },
        { id: "operational", label: "Operational Data", status: "active" },
        {
          id: "external",
          label: "External Data Sources",
          badge: "4",
          status: "pending",
        },
      ],
    },
  ],
  reports: [
    {
      title: "Standard Reports",
      items: [
        {
          id: "financial",
          label: "Financial Reports",
          badge: "12",
          status: "completed",
        },
        {
          id: "operational",
          label: "Operational Reports",
          badge: "8",
          status: "active",
        },
        {
          id: "compliance",
          label: "Compliance Reports",
          badge: "3",
          status: "warning",
        },
        {
          id: "custom",
          label: "Custom Reports",
          badge: "15",
          status: "active",
        },
      ],
    },
    {
      title: "Scheduled Reports",
      items: [
        { id: "daily", label: "Daily Reports", status: "active" },
        { id: "weekly", label: "Weekly Reports", status: "completed" },
        { id: "monthly", label: "Monthly Reports", status: "pending" },
        { id: "quarterly", label: "Quarterly Reports", status: "completed" },
      ],
    },
  ],
  schedule: [
    {
      title: "Shift Management",
      items: [
        {
          id: "current-week",
          label: "Current Week",
          sublabel: "Dec 9-15, 2024",
          status: "active",
        },
        { id: "next-week", label: "Next Week", status: "pending" },
        {
          id: "time-off",
          label: "Time Off Requests",
          badge: "15",
          status: "warning",
        },
        {
          id: "overtime",
          label: "Overtime Approval",
          badge: "6",
          status: "pending",
        },
      ],
    },
    {
      title: "Resources",
      items: [
        { id: "availability", label: "Staff Availability", status: "active" },
        { id: "coverage", label: "Shift Coverage", status: "completed" },
        {
          id: "conflicts",
          label: "Schedule Conflicts",
          badge: "2",
          status: "warning",
        },
      ],
    },
  ],
  performance: [
    {
      title: "Team Performance",
      items: [
        { id: "individual", label: "Individual Metrics", status: "active" },
        { id: "team", label: "Team Performance", status: "completed" },
        { id: "goals", label: "Goal Tracking", badge: "8", status: "pending" },
        {
          id: "reviews",
          label: "Performance Reviews",
          badge: "12",
          status: "warning",
        },
      ],
    },
    {
      title: "Development",
      items: [
        { id: "training", label: "Training Programs", status: "active" },
        { id: "skills", label: "Skill Assessments", status: "completed" },
        { id: "career", label: "Career Planning", status: "pending" },
      ],
    },
  ],
  settings: [
    {
      title: "System Configuration",
      items: [
        { id: "general", label: "General Settings", status: "completed" },
        { id: "security", label: "Security Settings", status: "completed" },
        {
          id: "integrations",
          label: "Third-party Integrations",
          badge: "5",
          status: "active",
        },
        { id: "backups", label: "Data Backups", status: "completed" },
      ],
    },
    {
      title: "User Management",
      items: [
        { id: "users", label: "User Accounts", badge: "47", status: "active" },
        { id: "roles", label: "Roles & Permissions", status: "completed" },
        { id: "access", label: "Access Logs", status: "active" },
      ],
    },
  ],
};

interface SidebarProps {
  activeTab: TabType;
  isCollapsed?: boolean;
}

export const Sidebar = ({ activeTab, isCollapsed = false }: SidebarProps) => {
  const sections = sidebarContent[activeTab] || [];

  const getStatusColor = (status?: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-700 border-green-200";
      case "pending":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "completed":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "warning":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  if (isCollapsed) {
    return (
      <aside className="w-16 bg-gray-50 border-r border-gray-200 flex flex-col items-center py-4 space-y-2">
        <Button variant="ghost" size="sm" className="w-10 h-10 p-0">
          <Search className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="w-10 h-10 p-0">
          <Filter className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="w-10 h-10 p-0">
          <Plus className="w-4 h-4" />
        </Button>
      </aside>
    );
  }

  return (
    <aside className="w-80 bg-gray-50 border-r border-gray-200 overflow-y-auto">
      {/* Header Actions */}
      <div className="p-4 border-b border-gray-200 bg-white">
        <div className="flex items-center gap-2 mb-3">
          <Button variant="outline" size="sm" className="flex-1">
            <Plus className="w-4 h-4 mr-2" />
            New
          </Button>
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm">
            <MoreVertical className="w-4 h-4" />
          </Button>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search..."
            className="pl-10 h-9 bg-gray-50 border-gray-200 focus:bg-white"
          />
        </div>
      </div>

      {/* Sections */}
      <div className="p-4 space-y-6">
        {sections.map((section, sectionIndex) => (
          <div key={sectionIndex}>
            <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
              {section.title}
              <ChevronRight className="w-4 h-4 ml-auto text-gray-400" />
            </h3>
            <div className="space-y-1">
              {section.items.map((item) => (
                <div
                  key={item.id}
                  className={cn(
                    "group flex items-center justify-between p-3 rounded-lg",
                    "hover:bg-white hover:shadow-sm transition-all duration-200",
                    "cursor-pointer border border-transparent hover:border-gray-200",
                  )}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-900 truncate">
                        {item.label}
                      </span>
                      {item.badge && (
                        <Badge variant="secondary" className="text-xs">
                          {item.badge}
                        </Badge>
                      )}
                    </div>
                    {item.sublabel && (
                      <p className="text-xs text-gray-500 mt-1">
                        {item.sublabel}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {item.status && (
                      <div
                        className={cn(
                          "w-2 h-2 rounded-full",
                          getStatusColor(item.status)
                            .replace("text-", "bg-")
                            .split(" ")[1],
                        )}
                      />
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="opacity-0 group-hover:opacity-100 w-6 h-6 p-0"
                    >
                      <Eye className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Footer Actions */}
      <div className="p-4 border-t border-gray-200 bg-white mt-auto">
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="flex-1">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button variant="outline" size="sm" className="flex-1">
            <Upload className="w-4 h-4 mr-2" />
            Import
          </Button>
        </div>
      </div>
    </aside>
  );
};
