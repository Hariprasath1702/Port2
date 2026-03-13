import { cn } from "@/lib/utils";
import {
  Building,
  Users,
  DollarSign,
  BarChart3,
  FileText,
  Settings,
  TrendingUp,
  Calendar,
} from "lucide-react";

export type TabType =
  | "business-info"
  | "payroll"
  | "cost"
  | "analytics"
  | "reports"
  | "schedule"
  | "performance"
  | "settings";

interface Tab {
  id: TabType;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string | number;
}

const tabs: Tab[] = [
  {
    id: "business-info",
    label: "Business Info",
    icon: Building,
  },
  {
    id: "payroll",
    label: "Payroll",
    icon: Users,
    badge: "12",
  },
  {
    id: "cost",
    label: "Cost Management",
    icon: DollarSign,
  },
  {
    id: "analytics",
    label: "Analytics",
    icon: BarChart3,
  },
  {
    id: "reports",
    label: "Reports",
    icon: FileText,
    badge: "3",
  },
  {
    id: "schedule",
    label: "Schedule",
    icon: Calendar,
  },
  {
    id: "performance",
    label: "Performance",
    icon: TrendingUp,
  },
  {
    id: "settings",
    label: "Settings",
    icon: Settings,
  },
];

interface TabNavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export const TabNavigation = ({
  activeTab,
  onTabChange,
}: TabNavigationProps) => {
  return (
    <div className="bg-white border-b border-gray-200 shadow-sm">
      <div className="px-6">
        <div className="flex space-x-1 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={cn(
                  "flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap",
                  "border-b-2 transition-all duration-200 relative",
                  "hover:text-blue-600 hover:bg-blue-50/50",
                  isActive
                    ? "border-blue-600 text-blue-600 bg-blue-50/30"
                    : "border-transparent text-gray-600 hover:border-gray-300",
                )}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={cn(
                      "inline-flex items-center justify-center px-2 py-1 text-xs font-bold rounded-full",
                      "min-w-[1.25rem] h-5",
                      isActive
                        ? "bg-blue-100 text-blue-800"
                        : "bg-gray-100 text-gray-700",
                    )}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
