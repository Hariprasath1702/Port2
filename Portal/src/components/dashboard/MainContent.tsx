import { TabType } from "./TabNavigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  DollarSign,
  Calendar,
  FileText,
  CheckCircle,
  AlertCircle,
  Clock,
  Edit,
  Trash2,
  Download,
  Plus,
} from "lucide-react";

interface MainContentProps {
  activeTab: TabType;
}

export const MainContent = ({ activeTab }: MainContentProps) => {
  const getTabContent = () => {
    switch (activeTab) {
      case "business-info":
        return <BusinessInfoContent />;
      case "payroll":
        return <PayrollContent />;
      case "cost":
        return <CostContent />;
      case "analytics":
        return <AnalyticsContent />;
      case "reports":
        return <ReportsContent />;
      case "schedule":
        return <ScheduleContent />;
      case "performance":
        return <PerformanceContent />;
      case "settings":
        return <SettingsContent />;
      default:
        return <BusinessInfoContent />;
    }
  };

  return (
    <main className="flex-1 overflow-y-auto bg-gray-50">
      <div className="p-6">{getTabContent()}</div>
    </main>
  );
};

const BusinessInfoContent = () => (
  <div className="space-y-6">
    {/* Header */}
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Business Information
        </h2>
        <p className="text-gray-600">
          Manage your company details and compliance information
        </p>
      </div>
      <div className="flex gap-2">
        <Button variant="outline">
          <Download className="w-4 h-4 mr-2" />
          Export
        </Button>
        <Button>
          <Edit className="w-4 h-4 mr-2" />
          Edit Details
        </Button>
      </div>
    </div>

    {/* Progress Overview */}
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-green-600" />
          Profile Completion
        </CardTitle>
        <CardDescription>
          Complete your business profile to unlock all features
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm">
            <span>Overall Progress</span>
            <span className="font-medium">78%</span>
          </div>
          <Progress value={78} className="h-2" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span className="text-sm">Basic Information</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span className="text-sm">Contact Details</span>
            </div>
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-yellow-600" />
              <span className="text-sm">Legal Documents</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>

    {/* Company Details Form */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Company Details</CardTitle>
          <CardDescription>
            Basic information about your business
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="company-name">Company Name</Label>
            <Input id="company-name" defaultValue="Western National Corp" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="industry">Industry</Label>
            <Input id="industry" defaultValue="Manufacturing" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="employees">Number of Employees</Label>
            <Input id="employees" defaultValue="250-500" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="founded">Founded</Label>
            <Input id="founded" defaultValue="1985" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Contact Information</CardTitle>
          <CardDescription>
            How customers and partners can reach you
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input id="phone" defaultValue="+1 (555) 123-4567" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input id="email" defaultValue="contact@westernnational.com" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="website">Website</Label>
            <Input id="website" defaultValue="www.westernnational.com" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="address">Business Address</Label>
            <Input
              id="address"
              defaultValue="123 Business Ave, City, State 12345"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  </div>
);

const PayrollContent = () => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Payroll Management</h2>
        <p className="text-gray-600">
          Manage employee payroll and compensation
        </p>
      </div>
      <Button>
        <Plus className="w-4 h-4 mr-2" />
        Add Employee
      </Button>
    </div>

    {/* Stats Cards */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Total Employees
              </p>
              <p className="text-3xl font-bold text-gray-900">247</p>
            </div>
            <Users className="w-8 h-8 text-blue-600" />
          </div>
          <div className="flex items-center mt-2 text-sm">
            <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
            <span className="text-green-600">+12 this month</span>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Monthly Payroll
              </p>
              <p className="text-3xl font-bold text-gray-900">$1.2M</p>
            </div>
            <DollarSign className="w-8 h-8 text-green-600" />
          </div>
          <div className="flex items-center mt-2 text-sm">
            <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
            <span className="text-green-600">+5.2% vs last month</span>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Pending Approvals
              </p>
              <p className="text-3xl font-bold text-gray-900">8</p>
            </div>
            <Clock className="w-8 h-8 text-yellow-600" />
          </div>
          <div className="flex items-center mt-2 text-sm">
            <span className="text-gray-600">Requires attention</span>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg. Salary</p>
              <p className="text-3xl font-bold text-gray-900">$4.8K</p>
            </div>
            <BarChart3 className="w-8 h-8 text-purple-600" />
          </div>
          <div className="flex items-center mt-2 text-sm">
            <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
            <span className="text-green-600">+2.1% industry avg</span>
          </div>
        </CardContent>
      </Card>
    </div>

    {/* Employee Table */}
    <Card>
      <CardHeader>
        <CardTitle>Recent Employee Activity</CardTitle>
        <CardDescription>Latest payroll and employee updates</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Employee</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Last Pay</TableHead>
              <TableHead>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="font-medium">John Smith</TableCell>
              <TableCell>Engineering</TableCell>
              <TableCell>
                <Badge
                  variant="secondary"
                  className="bg-green-100 text-green-700"
                >
                  Active
                </Badge>
              </TableCell>
              <TableCell>$5,200</TableCell>
              <TableCell>
                <Button variant="ghost" size="sm">
                  View
                </Button>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">Sarah Johnson</TableCell>
              <TableCell>Marketing</TableCell>
              <TableCell>
                <Badge
                  variant="secondary"
                  className="bg-yellow-100 text-yellow-700"
                >
                  Pending
                </Badge>
              </TableCell>
              <TableCell>$4,800</TableCell>
              <TableCell>
                <Button variant="ghost" size="sm">
                  Review
                </Button>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">Mike Wilson</TableCell>
              <TableCell>Sales</TableCell>
              <TableCell>
                <Badge
                  variant="secondary"
                  className="bg-green-100 text-green-700"
                >
                  Active
                </Badge>
              </TableCell>
              <TableCell>$4,600</TableCell>
              <TableCell>
                <Button variant="ghost" size="sm">
                  View
                </Button>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  </div>
);

const CostContent = () => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Cost Management</h2>
        <p className="text-gray-600">Track expenses and manage budgets</p>
      </div>
      <Button>Add Expense</Button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Monthly Budget
              </p>
              <p className="text-3xl font-bold text-gray-900">$850K</p>
            </div>
            <DollarSign className="w-8 h-8 text-blue-600" />
          </div>
          <Progress value={72} className="mt-4" />
          <p className="text-sm text-gray-600 mt-2">72% utilized</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">This Month</p>
              <p className="text-3xl font-bold text-gray-900">$612K</p>
            </div>
            <TrendingDown className="w-8 h-8 text-green-600" />
          </div>
          <div className="flex items-center mt-2 text-sm">
            <span className="text-green-600">-8% vs last month</span>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-3xl font-bold text-gray-900">$24K</p>
            </div>
            <Clock className="w-8 h-8 text-yellow-600" />
          </div>
          <div className="flex items-center mt-2 text-sm">
            <span className="text-gray-600">12 items pending</span>
          </div>
        </CardContent>
      </Card>
    </div>
  </div>
);

const AnalyticsContent = () => (
  <div className="space-y-6">
    <div>
      <h2 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h2>
      <p className="text-gray-600">
        Business intelligence and performance metrics
      </p>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Performance Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <p className="text-gray-500">
              Chart placeholder - Performance metrics
            </p>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Trend Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <p className="text-gray-500">Chart placeholder - Trend data</p>
          </div>
        </CardContent>
      </Card>
    </div>
  </div>
);

const ReportsContent = () => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Reports</h2>
        <p className="text-gray-600">Generate and manage business reports</p>
      </div>
      <Button>
        <Plus className="w-4 h-4 mr-2" />
        Generate Report
      </Button>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {[
        "Financial Summary",
        "Employee Report",
        "Cost Analysis",
        "Performance Review",
        "Compliance Report",
        "Custom Report",
      ].map((report) => (
        <Card key={report}>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <FileText className="w-8 h-8 text-blue-600" />
              <div>
                <h3 className="font-semibold">{report}</h3>
                <p className="text-sm text-gray-600">Last updated: Today</p>
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <Button variant="outline" size="sm">
                View
              </Button>
              <Button variant="outline" size="sm">
                Download
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  </div>
);

const ScheduleContent = () => (
  <div className="space-y-6">
    <div>
      <h2 className="text-2xl font-bold text-gray-900">Schedule Management</h2>
      <p className="text-gray-600">
        Manage employee schedules and time tracking
      </p>
    </div>
    <Card>
      <CardContent className="p-6">
        <div className="h-96 flex items-center justify-center bg-gray-50 rounded-lg">
          <div className="text-center">
            <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">Schedule calendar placeholder</p>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
);

const PerformanceContent = () => (
  <div className="space-y-6">
    <div>
      <h2 className="text-2xl font-bold text-gray-900">Performance Tracking</h2>
      <p className="text-gray-600">
        Monitor team and individual performance metrics
      </p>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Team Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span>Engineering</span>
              <div className="flex items-center gap-2">
                <Progress value={88} className="w-20" />
                <span className="text-sm">88%</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span>Sales</span>
              <div className="flex items-center gap-2">
                <Progress value={95} className="w-20" />
                <span className="text-sm">95%</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span>Marketing</span>
              <div className="flex items-center gap-2">
                <Progress value={72} className="w-20" />
                <span className="text-sm">72%</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Goal Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">Q4 Revenue Target</span>
                <span className="text-sm font-medium">$2.4M / $3M</span>
              </div>
              <Progress value={80} />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">Customer Satisfaction</span>
                <span className="text-sm font-medium">4.7 / 5.0</span>
              </div>
              <Progress value={94} />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  </div>
);

const SettingsContent = () => (
  <div className="space-y-6">
    <div>
      <h2 className="text-2xl font-bold text-gray-900">System Settings</h2>
      <p className="text-gray-600">
        Configure system preferences and security settings
      </p>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>General Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Company Name</Label>
            <Input defaultValue="Western National Corp" />
          </div>
          <div className="space-y-2">
            <Label>Time Zone</Label>
            <Input defaultValue="UTC-8 (Pacific Time)" />
          </div>
          <div className="space-y-2">
            <Label>Currency</Label>
            <Input defaultValue="USD ($)" />
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Security Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Session Timeout</Label>
            <Input defaultValue="30 minutes" />
          </div>
          <div className="space-y-2">
            <Label>Password Policy</Label>
            <Input defaultValue="Strong (8+ chars, mixed case, numbers)" />
          </div>
          <div className="space-y-2">
            <Label>Two-Factor Authentication</Label>
            <Badge variant="secondary" className="bg-green-100 text-green-700">
              Enabled
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  </div>
);
