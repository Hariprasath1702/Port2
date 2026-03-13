"use client";

import type React from "react";

import { useState, useEffect } from "react";
import {
  User,
  MapPin,
  FileText,
  Building2,
  Phone,
  Info,
  Plus,
  Check,
  Upload,
  Printer,
  ArrowLeft,
  TriangleAlert,
  DollarSign,
  CheckCircle,
  Clock,
  Users,
  HelpCircle,
  Timer,
  Shield,
  MessageCircleQuestion,
  Headphones,
  BadgeCheck,
  IdCard,
  Briefcase,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { RichTextEditor } from "./RichTextEditor";
import { CustomAlert } from "./CustomAlert";
import { toast } from "@/hooks/use-toast";

// Circular Progress Component
function CircularProgress({ percentage }: { percentage: number }) {
  const radius = 30;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative w-20 h-20">
      <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 80 80">
        <circle
          cx="40"
          cy="40"
          r={radius}
          stroke="currentColor"
          strokeWidth="8"
          fill="none"
          className="text-gray-200"
        />
        <circle
          cx="40"
          cy="40"
          r={radius}
          stroke="currentColor"
          strokeWidth="8"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className={`${percentage > 0 ? "text-green-500" : "text-gray-300"} transition-all duration-300`}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-2xl font-bold text-gray-800">{percentage}%</span>
      </div>
    </div>
  );
}

interface WesternNationalDashboardProps {
  onLogout: () => void;
}

export const WesternNationalDashboard = ({
  onLogout,
}: WesternNationalDashboardProps) => {
  // Configuration: max employee limit for per-employee entry
  const MAX_EMPLOYEE_LIMIT = 15;

  const [activeTab, setActiveTab] = useState("Business Information");
  const [activeSidebarItem, setActiveSidebarItem] = useState(
    "Contact Information",
  );
  const [timeRemaining, setTimeRemaining] = useState(20 * 60); // 20 minutes in seconds
  const [overallSessionTime, setOverallSessionTime] = useState(60 * 60); // 1 hour overall session
  const [completedSections, setCompletedSections] = useState<string[]>([]);
  const [locations, setLocations] = useState([
    { id: 1, addressLine1: "123 Main St", addressLine2: "", city: "New York", county: "New York", state: "NY", zipCode: "12345", isEditing: false },
    { id: 2, addressLine1: "456 Oak Ave", addressLine2: "Suite 200", city: "Brooklyn", county: "Kings", state: "NY", zipCode: "11201", isEditing: false },
  ]);
  const [editingLocations, setEditingLocations] = useState<Set<number>>(
    new Set(),
  );
  const [originalLocationValues, setOriginalLocationValues] = useState<{
    [key: number]: { addressLine1: string; addressLine2: string; city: string; county: string; state: string; zipCode: string };
  }>({});
  const [employeeDetails, setEmployeeDetails] = useState({
    partTimeEmployees: "0",
    fullTimeEmployees: "0",
    isEditing: false,
  });
  const [originalEmployeeValues, setOriginalEmployeeValues] = useState<{
    partTimeEmployees: string;
    fullTimeEmployees: string;
  }>({});
  const [showSaveAlert, setShowSaveAlert] = useState(false);
  const [showLogoutAlert, setShowLogoutAlert] = useState(false);
  const [showLogoutSuccess, setShowLogoutSuccess] = useState(false);
  const [showAgentInfo, setShowAgentInfo] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [showFAQ, setShowFAQ] = useState(false);
  const [faqActiveTab, setFaqActiveTab] = useState(1);
  const [helpMessage, setHelpMessage] = useState("");
  const [helpValidationError, setHelpValidationError] = useState("");
  const [isTimerPaused, setIsTimerPaused] = useState(false);
  const [showTimeExtension, setShowTimeExtension] = useState(false);
  const [timeExtensionEmail, setTimeExtensionEmail] =
    useState("test@support.com");
  const [timeExtensionContact, setTimeExtensionContact] = useState("Test");
  const [timeExtensionReason, setTimeExtensionReason] = useState("");
  const [timeExtensionError, setTimeExtensionError] = useState("");
  const [showExtensionSuccess, setShowExtensionSuccess] = useState(false);
  const [costItems, setCostItems] = useState([
    { id: 1, codeDescription: "", location: "", cost: "" },
    { id: 2, codeDescription: "", location: "", cost: "" },
    { id: 3, codeDescription: "", location: "", cost: "" },
    { id: 4, codeDescription: "", location: "", cost: "" },
    { id: 5, codeDescription: "", location: "", cost: "" },
  ]);

  // Verification state
  const [verificationDocument, setVerificationDocument] = useState("");
  const [verificationTotal, setVerificationTotal] = useState("0");
  const [costTotal, setCostTotal] = useState("50000");
  const [showWarning, setShowWarning] = useState(false);
  const [explanationText, setExplanationText] = useState("");
  const [validationError, setValidationError] = useState("");

  // Payroll Verification state
  const [payrollVerificationDocument, setPayrollVerificationDocument] =
    useState("");
  const [payrollVerificationTotal, setPayrollVerificationTotal] = useState("0");
  const [payrollTotal, setPayrollTotal] = useState("11500");
  const [payrollDisplayTotal, setPayrollDisplayTotal] = useState("11,500.00");
  const [showPayrollWarning, setShowPayrollWarning] = useState(false);
  const [payrollExplanation, setPayrollExplanation] = useState("");
  const [showOverrideValidation, setShowOverrideValidation] = useState(false);

  // Period-specific payroll inputs
  const [payrollPeriods, setPayrollPeriods] = useState({
    mar10_31_23: "",
    q2_23: "",
    q3_23: "",
    q4_23: "",
    jan_24: "",
    feb_24: "",
    mar1_10_24: "",
  });

  // Employee Payroll Information state
  const [employeePayrollQuestions, setEmployeePayrollQuestions] = useState({
    overtime: "",
    doubletime: "",
    tips: "",
    severance: "",
  });

  const [employeePayrollRows, setEmployeePayrollRows] = useState([
    {
      id: 1,
      name: "",
      location: "",
      codeDescription: "",
      exactDuties: "",
      grossPayroll: "",
      overtime: "",
      doubletime: "",
      tips: "",
      severance: "",
    },
    {
      id: 2,
      name: "",
      location: "",
      codeDescription: "",
      exactDuties: "",
      grossPayroll: "",
      overtime: "",
      doubletime: "",
      tips: "",
      severance: "",
    },
    {
      id: 3,
      name: "",
      location: "",
      codeDescription: "",
      exactDuties: "",
      grossPayroll: "",
      overtime: "",
      doubletime: "",
      tips: "",
      severance: "",
    },
  ]);

  // Principal Payroll Officers state
  const [principalPayrollRows, setPrincipalPayrollRows] = useState([
    {
      id: 1,
      title: "",
      name: "",
      location: "",
      codeDescription: "",
      exactDuties: "",
      grossPayroll: "",
      included: "",
      daysActive: "",
      percentOwner: "",
    },
    {
      id: 2,
      title: "",
      name: "",
      location: "",
      codeDescription: "",
      exactDuties: "",
      grossPayroll: "",
      included: "",
      daysActive: "",
      percentOwner: "",
    },
    {
      id: 3,
      title: "",
      name: "",
      location: "",
      codeDescription: "",
      exactDuties: "",
      grossPayroll: "",
      included: "",
      daysActive: "",
      percentOwner: "",
    },
  ]);

  // Insured Subcontractors state
  const [insuredSubcontractorRows, setInsuredSubcontractorRows] = useState([
    {
      id: 1,
      businessName: "",
      totalPaid: "",
      codeDescription: "",
      describeWork: "",
      stateOfWork: "",
      insuranceLimits: "",
      insuranceCompany: "",
      policyNumber: "",
      effectiveDate: "",
      expiredDate: "",
    },
    {
      id: 2,
      businessName: "",
      totalPaid: "",
      codeDescription: "",
      describeWork: "",
      stateOfWork: "",
      insuranceLimits: "",
      insuranceCompany: "",
      policyNumber: "",
      effectiveDate: "",
      expiredDate: "",
    },
    {
      id: 3,
      businessName: "",
      totalPaid: "",
      codeDescription: "",
      describeWork: "",
      stateOfWork: "",
      insuranceLimits: "",
      insuranceCompany: "",
      policyNumber: "",
      effectiveDate: "",
      expiredDate: "",
    },
  ]);

  // Uninsured Subcontractors state
  const [uninsuredSubcontractorRows, setUninsuredSubcontractorRows] = useState([
    {
      id: 1,
      businessName: "",
      totalPaid: "",
      codeDescription: "",
      describeWork: "",
      stateOfWork: "",
      labor: false,
      materials: false,
      equipment: false,
    },
    {
      id: 2,
      businessName: "",
      totalPaid: "",
      codeDescription: "",
      describeWork: "",
      stateOfWork: "",
      labor: false,
      materials: false,
      equipment: false,
    },
    {
      id: 3,
      businessName: "",
      totalPaid: "",
      codeDescription: "",
      describeWork: "",
      stateOfWork: "",
      labor: false,
      materials: false,
      equipment: false,
    },
  ]);

  // Miscellaneous section state
  const [miscellaneousData, setMiscellaneousData] = useState({
    outOfStateWork: { yes: false, no: false, states: "" },
    additionalWorkersComp: { yes: false, no: false },
    drivingRadius: "",
    constructionOperations: { yes: false, no: false },
    roofingExposure: { yes: false, no: false },
    residentialWork: "",
    commercialWork: "",
    maxHeight: "",
    maxDepth: "",
    specializedOperations: {
      hasOperations: { yes: false, no: false },
      operations: {
        asbestosMining: false,
        wreckingDemolition: false,
        caissonCofferDam: false,
        damDikeLock: false,
        steepleChimney: false,
        bridgeConstruction: false,
        scaffoldConstruction: false,
        chemicalManufacturing: false,
        railroadOperations: false,
        nuclearProjects: false,
        offshoreWork: false,
        sewerSubway: false,
        undergroundMining: false,
        firefightersPolice: false,
        loggingLumbering: false,
        aircraftOperations: false,
        explosives: false,
        oilGasOperators: false,
        naturalFuels: false,
        maritimeFederal: false,
        amusementParks: false,
        longHaulTrucking: false,
      },
      longHaulMiles: "",
    },
    covidQuestions: {
      businessClosure: { yes: false, no: false },
      operationsChange: { yes: false, no: false },
      remoteEmployees: { yes: false, no: false },
      furloughedEmployees: { yes: false, no: false },
    },
    agentAuthorization: { yes: false, no: false },
  });

  // Handle miscellaneous data changes
  const handleMiscellaneousChange = (field: string, value: any) => {
    setMiscellaneousData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Sales section state
  const [salesData, setSalesData] = useState({
    questions: {
      salesTax: { yes: false, no: false },
      returns: { yes: false, no: false },
      freight: { yes: false, no: false },
    },
    verification: {
      document: "",
      verificationTotal: "0",
      grossSalesTotal: "0",
      difference: "0",
      explanation: "",
      isOverridden: false,
      showWarning: false,
      validationError: "",
    },
  });

  const [salesRows, setSalesRows] = useState([
    {
      id: 1,
      salesType: "",
      codeDescription: "",
      grossSales: "",
      salesTax: "",
      returns: "",
      freight: "",
    },
    {
      id: 2,
      salesType: "",
      codeDescription: "",
      grossSales: "",
      salesTax: "",
      returns: "",
      freight: "",
    },
    {
      id: 3,
      salesType: "",
      codeDescription: "",
      grossSales: "",
      salesTax: "",
      returns: "",
      freight: "",
    },
  ]);

  // Handle sales data changes
  const handleSalesChange = (field: string, value: any) => {
    setSalesData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Handle sales row changes
  const handleSalesRowChange = (
    rowId: number,
    field: string,
    value: string,
  ) => {
    setSalesRows((prev) =>
      prev.map((row) => (row.id === rowId ? { ...row, [field]: value } : row)),
    );
  };

  // Calculate gross sales total from rows
  const calculateGrossSalesTotal = () => {
    return salesRows.reduce((total, row) => {
      const grossSales = parseFloat(row.grossSales || "0");
      return total + grossSales;
    }, 0);
  };

  // Handle sales override
  const handleSalesOverride = () => {
    if (!salesData.verification.explanation.trim()) {
      setSalesData((prev) => ({
        ...prev,
        verification: {
          ...prev.verification,
          validationError:
            "Please provide an explanation for the gross sales difference before proceeding.",
        },
      }));
      return;
    }

    setSalesData((prev) => ({
      ...prev,
      verification: {
        ...prev.verification,
        isOverridden: true,
        showWarning: false,
        validationError: "",
      },
    }));

    // Show success toast
    toast({
      title: "✅ Success",
      description:
        "Override applied! Gross Sales verification differences have been overridden.",
      duration: 5000,
    });
  };

  // Handle sales verification changes with automatic calculation
  const handleSalesVerificationChange = (field: string, value: string) => {
    setSalesData((prev) => {
      const newVerification = { ...prev.verification, [field]: value };

      // Calculate difference when verification total changes
      if (field === "verificationTotal") {
        const grossSales = parseFloat(prev.verification.grossSalesTotal) || 0;
        const verification = parseFloat(value) || 0;
        newVerification.difference = (grossSales - verification).toString();

        // Show warning if verification differs from gross sales and user manually entered a value
        if (
          verification !== grossSales &&
          value !== "0" &&
          value !== "" &&
          !newVerification.isOverridden
        ) {
          newVerification.showWarning = true;
          newVerification.validationError = "";
        } else {
          newVerification.showWarning = false;
          newVerification.validationError = "";
        }
      }

      return {
        ...prev,
        verification: newVerification,
      };
    });
  };

  // Calculate difference between cost total and verification total
  const calculateDifference = () => {
    const cost = parseFloat(costTotal.replace(/,/g, "")) || 0;
    const verification = parseFloat(verificationTotal.replace(/,/g, "")) || 0;
    return cost - verification;
  };

  // Format number with commas
  const formatNumber = (num: number) => {
    return num.toLocaleString();
  };

  // Auto-update gross sales total when sales rows change
  useEffect(() => {
    const calculatedTotal = calculateGrossSalesTotal();
    setSalesData((prev) => {
      const newVerification = {
        ...prev.verification,
        grossSalesTotal: calculatedTotal.toString(),
      };

      // Update difference
      const verification = parseFloat(newVerification.verificationTotal) || 0;
      newVerification.difference = (calculatedTotal - verification).toString();

      return {
        ...prev,
        verification: newVerification,
      };
    });
  }, [salesRows]);

  // Handle verification total change
  const handleVerificationTotalChange = (value: string) => {
    setVerificationTotal(value);
    setValidationError("");

    const cost = parseFloat(costTotal.replace(/,/g, "")) || 0;
    const verification = parseFloat(value.replace(/,/g, "")) || 0;

    if (verification !== cost && value !== "0" && value !== "") {
      setShowWarning(true);
    } else {
      setShowWarning(false);
      setExplanationText("");
    }
  };

  // Handle override button click
  const handleOverride = () => {
    if (!explanationText.trim()) {
      setValidationError(
        "Please provide an explanation for the cost difference before proceeding.",
      );
      return;
    }

    // Show success toast
    toast({
      title: "����� Success",
      description:
        "Override applied! Cost verification differences have been overridden.",
    });

    setShowWarning(false);
    setValidationError("");
  };

  const [insuredInfo, setInsuredInfo] = useState({
    name: "New Test",
    address: "123 Main St",
    city: "Anytown",
    state: "NY",
    zip: "12345",
    phone: "716-982-7545",
    email: "test@visualsoftwarellc.com",
    web: "",
  });

  const [contactInfo, setContactInfo] = useState({
    contact: "Test",
    phone: "123-456-7890",
    email: "test@gmail.com",
  });

  const [numberOfEmployees, setNumberOfEmployees] = useState({
    fullTime: "0",
    partTime: "0",
  });

  const [operations, setOperations] = useState("Interstate");
  const [policyQuestionsText, setPolicyQuestionsText] = useState("");
  const [uploadedFiles, setUploadedFiles] = useState<
    Array<{ name: string; type: string; size?: number; documentType?: string }>
  >([
    {
      name: "Login_FRD.docx",
      type: "Word",
      size: 4.56,
      documentType: "",
    },
  ]);

  // File upload enhancement states
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [currentUploadFile, setCurrentUploadFile] = useState("");
  const [uploadStats, setUploadStats] = useState({
    totalSize: 0,
    uploadedSize: 0,
    elapsedTime: 0,
    speed: 0,
    estimatedTime: 0,
  });
  const [selectedDocumentType, setSelectedDocumentType] = useState("");

  // Final Review states
  const [showIncompleteAlert, setShowIncompleteAlert] = useState(false);
  const [incompleteSections, setIncompleteSections] = useState<string[]>([]);
  const [shouldHideTimerAndPolicy, setShouldHideTimerAndPolicy] =
    useState(false);
  const [showCompletionAlert, setShowCompletionAlert] = useState(false);
  const [sessionExpired, setSessionExpired] = useState(false);
  const [showSessionExpiredMessage, setShowSessionExpiredMessage] =
    useState(false);

  // Timer effects
  useEffect(() => {
    const timer = setInterval(() => {
      if (
        !isTimerPaused &&
        !showUploadModal &&
        !showErrorModal &&
        !showIncompleteAlert &&
        !showCompletionAlert
      ) {
        setTimeRemaining((prev) => {
          if (prev <= 0) {
            clearInterval(timer);
            setSessionExpired(true);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [
    isTimerPaused,
    showUploadModal,
    showErrorModal,
    showIncompleteAlert,
    showCompletionAlert,
  ]);

  // Overall session timer effect
  useEffect(() => {
    const overallTimer = setInterval(() => {
      if (
        !isTimerPaused &&
        !showUploadModal &&
        !showErrorModal &&
        !showIncompleteAlert &&
        !showCompletionAlert
      ) {
        setOverallSessionTime((prev) => {
          if (prev <= 0) {
            clearInterval(overallTimer);
            setSessionExpired(true);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);

    return () => clearInterval(overallTimer);
  }, [
    isTimerPaused,
    showUploadModal,
    showErrorModal,
    showIncompleteAlert,
    showCompletionAlert,
  ]);

  // Format time as MM:SS or HH:MM:SS or show expiration message
  const formatTime = (seconds: number, includeHours = false) => {
    if (seconds <= 0 || sessionExpired || (includeHours && overallSessionTime <= 0) || (!includeHours && timeRemaining <= 0)) {
      return "Your session has expired";
    }

    if (includeHours) {
      const hours = Math.floor(seconds / 3600);
      const minutes = Math.floor((seconds % 3600) / 60);
      const remainingSeconds = seconds % 60;
      return `${hours}h ${minutes.toString().padStart(2, "0")}m ${remainingSeconds.toString().padStart(2, "0")}s`;
    } else {
      const minutes = Math.floor(seconds / 60);
      const remainingSeconds = seconds % 60;
      return `${minutes}m ${remainingSeconds.toString().padStart(2, "0")}s`;
    }
  };

  // Monitor for session expiration
  useEffect(() => {
    if (sessionExpired || overallSessionTime <= 0 || timeRemaining <= 0) {
      const timer = setTimeout(() => {
        setShowSessionExpiredMessage(true);
      }, 1000); // Small delay to ensure UI updates

      return () => clearTimeout(timer);
    }
  }, [sessionExpired, overallSessionTime, timeRemaining]);

  // Handle user interaction after session expiration
  const handleUserInteraction = () => {
    if (sessionExpired || overallSessionTime <= 0 || timeRemaining <= 0) {
      setShowSessionExpiredMessage(true);
    }
  };

  // Check if navigation should be disabled
  const isNavigationDisabled = (targetTab: string, targetSidebarItem?: string) => {
    const currentTabIndex = tabs.findIndex((tab) => tab === activeTab);
    const targetTabIndex = tabs.findIndex((tab) => tab === targetTab);

    // Allow backward navigation
    if (targetTabIndex < currentTabIndex) {
      return false;
    }

    // For forward navigation to different tabs, check if all previous tabs are completed
    if (targetTabIndex > currentTabIndex) {
      // Check if current section is valid first
      if (!isCurrentSectionValid()) {
        return true;
      }

      // Check if all sections in current tab are completed
      if (!areAllTabSectionsCompleted(activeTab)) {
        return true;
      }

      // For Cost tab specifically, ensure all Business Information sections are completed
      if (targetTab === "Cost") {
        const businessInfoSections = ["Contact Information", "Insured Information", "Description of Operations", "Policy Questions", "Locations"];
        const allBusinessInfoCompleted = businessInfoSections.every(section =>
          completedSections.includes(section)
        );
        if (!allBusinessInfoCompleted) {
          return true;
        }
      }

      // For other tabs, check if all previous tabs are completed
      for (let i = 0; i < targetTabIndex; i++) {
        if (!areAllTabSectionsCompleted(tabs[i])) {
          return true;
        }
      }
    }

    // Allow navigation within same tab to previous items
    if (targetTab === activeTab && targetSidebarItem) {
      const currentItems = getCurrentSidebarItems();
      const currentIndex = currentItems.findIndex(
        (item) => item.name === activeSidebarItem,
      );
      const targetIndex = currentItems.findIndex(
        (item) => item.name === targetSidebarItem,
      );

      if (targetIndex <= currentIndex) {
        return false;
      }

      // Block forward navigation within tab if current section is invalid
      if (!isCurrentSectionValid()) {
        return true;
      }
    }

    return false;
  };

  // Handle login redirect from session expired message
  const handleSessionExpiredRedirect = () => {
    setShowSessionExpiredMessage(false);
    onLogout();
  };

  // Payroll calculation helpers
  const calculatePayrollDifference = () => {
    const payrollNum = calculateAutoPayrollTotal();
    const verificationNum = calculateAutoVerificationTotal();
    return payrollNum - verificationNum;
  };

  const formatPayrollNumber = (value: string) => {
    const num = parseFloat(value.replace(/,/g, "")) || 0;
    return num.toLocaleString();
  };

  const handlePayrollTotalChange = (value: string) => {
    const cleanValue = value.replace(/,/g, "");
    setPayrollTotal(cleanValue);
    const formatted = formatPayrollNumber(cleanValue);
    setPayrollDisplayTotal(formatted + ".00");
  };

  const handlePayrollVerificationTotalChange = (value: string) => {
    const cleanValue = value.replace(/,/g, "");
    setPayrollVerificationTotal(cleanValue);
  };

  const handlePeriodChange = (period: string, value: string) => {
    setPayrollPeriods((prev) => ({
      ...prev,
      [period]: value,
    }));
  };

  // Calculate auto payroll total from Principal and Employee sections
  const calculateAutoPayrollTotal = () => {
    // Sum Principal Payroll Officers gross payroll
    const principalTotal = principalPayrollRows.reduce((total, row) => {
      const grossPayroll = parseFloat(
        row.grossPayroll?.replace(/,/g, "") || "0",
      );
      return total + grossPayroll;
    }, 0);

    // Sum Employee Payroll Information gross payroll
    const employeeTotal = employeePayrollRows.reduce((total, row) => {
      const grossPayroll = parseFloat(
        row.grossPayroll?.replace(/,/g, "") || "0",
      );
      return total + grossPayroll;
    }, 0);

    return principalTotal + employeeTotal;
  };

  // Calculate verification total from period columns
  const calculateAutoVerificationTotal = () => {
    const periods = [
      payrollPeriods.mar10_31_23,
      payrollPeriods.q2_23,
      payrollPeriods.q3_23,
      payrollPeriods.q4_23,
      payrollPeriods.jan_24,
      payrollPeriods.feb_24,
      payrollPeriods.mar1_10_24,
    ];

    return periods.reduce((total, period) => {
      const value = parseFloat(period?.replace(/,/g, "") || "0");
      return total + value;
    }, 0);
  };

  // Check if warning should be shown
  const shouldShowWarning = () => {
    const autoPayrollTotal = calculateAutoPayrollTotal();
    const autoVerificationTotal = calculateAutoVerificationTotal();

    // Show warning if verification total doesn't match payroll total
    // and user has entered values in period columns
    const hasPeriodsData = Object.values(payrollPeriods).some(
      (value) => value && value !== "0",
    );

    return (
      hasPeriodsData &&
      autoVerificationTotal !== autoPayrollTotal &&
      autoVerificationTotal !== 0
    );
  };

  // Handle payroll override functionality
  const handlePayrollOverride = () => {
    if (!payrollExplanation.trim()) {
      setShowOverrideValidation(true);
      return;
    }

    setShowOverrideValidation(false);
    setShowPayrollWarning(false);

    // Show success toast
    toast({
      title: "✅ Success",
      description:
        "Override applied! Payroll verification differences have been overridden.",
      duration: 5000,
    });
  };

  // Employee payroll helper functions
  const handleEmployeeQuestionChange = (question: string, value: string) => {
    setEmployeePayrollQuestions((prev) => ({
      ...prev,
      [question]: value,
    }));
  };

  const handleEmployeeRowChange = (
    rowId: number,
    field: string,
    value: string,
  ) => {
    setEmployeePayrollRows((prev) =>
      prev.map((row) => (row.id === rowId ? { ...row, [field]: value } : row)),
    );
  };

  const handlePrincipalRowChange = (
    rowId: number,
    field: string,
    value: string,
  ) => {
    setPrincipalPayrollRows((prev) =>
      prev.map((row) => (row.id === rowId ? { ...row, [field]: value } : row)),
    );
  };

  const handleInsuredSubcontractorRowChange = (
    rowId: number,
    field: string,
    value: string,
  ) => {
    setInsuredSubcontractorRows((prev) =>
      prev.map((row) => (row.id === rowId ? { ...row, [field]: value } : row)),
    );
  };

  const handleUninsuredSubcontractorRowChange = (
    rowId: number,
    field: string,
    value: string | boolean,
  ) => {
    setUninsuredSubcontractorRows((prev) =>
      prev.map((row) => (row.id === rowId ? { ...row, [field]: value } : row)),
    );
  };

  // All sections across all tabs
  const allSections = [
    "Contact Information",
    "Insured Information",
    "Description of Operations",
    "Policy Questions",
    "Locations",
    "Employee Details",
    "Cost Amount",
    "Verifications",
    "Principal Payroll Information",
    "Employee Payroll Information",
    "Payroll Verification",
    "Insured Subcontractors",
    "Uninsured Subcontractors",
    "Gross Sales Amount",
    "Sales Verification",
    "Miscellaneous",
    "Document Upload",
  ];

  // Check if section is completed
  const isSectionCompleted = (sectionName: string) => {
    // Handle verification sections with tab context
    if (sectionName === "Payroll Verification") {
      return completedSections.includes("Payroll Verification");
    } else if (sectionName === "Sales Verification") {
      return completedSections.includes("Sales Verification");
    }
    return completedSections.includes(sectionName);
  };

  // Check if sidebar item is completed (handles verification sections with tab context)
  const isSidebarItemCompleted = (itemName: string) => {
    if (itemName === "Verification") {
      // Check completion based on current tab context
      if (activeTab === "Payroll") {
        return completedSections.includes("Payroll Verification");
      } else if (activeTab === "Sales") {
        return completedSections.includes("Sales Verification");
      } else if (activeTab === "Cost") {
        return completedSections.includes("Verifications");
      }
      return false;
    }
    return completedSections.includes(itemName);
  };

  // Get section display title (as shown on the page)
  const getSectionDisplayTitle = (sectionName: string) => {
    switch (sectionName) {
      case "Principal Payroll Information":
        return "Principal Payroll Officers Section";
      case "Gross Sales Amount":
        return "Gross Sales Information";
      case "Payroll Verification":
        return "Payroll Verification";
      case "Sales Verification":
        return "Gross Sales Verification";
      case "Verification":
        // For the generic "Verification" sections still in use (Cost tab)
        return "Cost Verification";
      case "Locations":
        return "Business Locations";
      case "Employee Details":
        return "Employee Details";
      case "Cost Amount":
        return "Cost Information";
      case "Verifications":
        return "Cost Verification";
      case "Insured Subcontractors":
        return "Insured Subcontractors Information";
      case "Uninsured Subcontractors":
        return "Uninsured Subcontractors Information";
      case "Policy Questions":
        return "Policy Questions";
      case "Employee Payroll Information":
        return "Employee Payroll Information";
      case "Contact Information":
        return "Contact Information";
      case "Insured Information":
        return "Insured Information";
      case "Description of Operations":
        return "Description of Operations";
      case "Miscellaneous":
        return "Miscellaneous";
      case "Document Upload":
        return "Document Upload";
      default:
        return sectionName;
    }
  };

  // Get all incomplete sections with display titles
  const getIncompleteSections = () => {
    return allSections
      .filter((section) => !isSectionCompleted(section))
      .map((section) => getSectionDisplayTitle(section));
  };

  // Check if all sections are completed
  const areAllSectionsCompleted = () => {
    return allSections.every((section) => isSectionCompleted(section));
  };

  // Check if all sections in a tab are completed
  const areAllTabSectionsCompleted = (tabName: string) => {
    const tabSections = getItemsForTab(tabName).map((item) => item.name);
    return tabSections.every((section) => {
      // Use sidebar completion logic for verification sections
      if (section === "Verification") {
        if (tabName === "Payroll") {
          return completedSections.includes("Payroll Verification");
        } else if (tabName === "Sales") {
          return completedSections.includes("Sales Verification");
        } else if (tabName === "Cost") {
          return completedSections.includes("Verifications");
        }
        return false;
      }
      return isSectionCompleted(section);
    });
  };

  // Handle Final Review navigation
  const handleFinalReviewNavigation = () => {
    const incompleteSectionNames = allSections.filter(
      (section) => !isSectionCompleted(section),
    );
    if (incompleteSectionNames.length > 0) {
      const incompleteTitles = incompleteSectionNames.map((section) =>
        getSectionDisplayTitle(section),
      );
      setIncompleteSections(incompleteTitles);
      setShowIncompleteAlert(true);
      setShouldHideTimerAndPolicy(true);
    } else {
      // All sections completed - show completion alert when accessing Final Review tab
      setShowCompletionAlert(true);
      setShouldHideTimerAndPolicy(true);
    }
  };

  // Handle incomplete alert closure and navigation
  const handleIncompleteAlertClose = () => {
    setShowIncompleteAlert(false);
    setShouldHideTimerAndPolicy(false);

    // Navigate to first incomplete section using sidebar names
    const incompleteSectionNames = allSections.filter(
      (section) => !isSectionCompleted(section),
    );
    if (incompleteSectionNames.length > 0) {
      const firstIncomplete = incompleteSectionNames[0];

      // Determine which tab the section belongs to and navigate
      if (
        [
          "Contact Information",
          "Insured Information",
          "Description of Operations",
          "Policy Questions",
        ].includes(firstIncomplete)
      ) {
        setActiveTab("Business Information");
        setActiveSidebarItem(firstIncomplete);
      } else if (
        ["Locations", "Cost Amount", "Verifications"].includes(firstIncomplete)
      ) {
        setActiveTab("Cost");
        setActiveSidebarItem(firstIncomplete);
      } else if (
        [
          "Principal Payroll Information",
          "Employee Payroll Information",
          "Verification",
        ].includes(firstIncomplete)
      ) {
        setActiveTab("Payroll");
        setActiveSidebarItem(firstIncomplete);
      } else if (
        ["Insured Subcontractors", "Uninsured Subcontractors"].includes(
          firstIncomplete,
        )
      ) {
        setActiveTab("Subcontractors");
        setActiveSidebarItem(firstIncomplete);
      } else if (firstIncomplete === "Gross Sales Amount") {
        setActiveTab("Sales");
        setActiveSidebarItem(firstIncomplete);
      } else if (firstIncomplete === "Miscellaneous") {
        setActiveTab("Miscellaneous");
        setActiveSidebarItem(firstIncomplete);
      } else if (firstIncomplete === "Document Upload") {
        setActiveTab("Document Upload");
        setActiveSidebarItem(firstIncomplete);
      }
    }
  };

  // Handle completion alert closure and navigation
  const handleCompletionAlertClose = () => {
    setShowCompletionAlert(false);
    setShouldHideTimerAndPolicy(false);

    // Check if there are any incomplete sections
    const incompleteSectionNames = allSections.filter(
      (section) => !isSectionCompleted(section),
    );

    if (incompleteSectionNames.length > 0) {
      // Navigate to first incomplete section if any exist
      const firstIncomplete = incompleteSectionNames[0];

      // Determine which tab the section belongs to and navigate
      if (
        [
          "Contact Information",
          "Insured Information",
          "Description of Operations",
          "Policy Questions",
        ].includes(firstIncomplete)
      ) {
        setActiveTab("Business Information");
        setActiveSidebarItem(firstIncomplete);
      } else if (
        ["Locations", "Cost Amount", "Verifications"].includes(firstIncomplete)
      ) {
        setActiveTab("Cost");
        setActiveSidebarItem(firstIncomplete);
      } else if (
        [
          "Principal Payroll Information",
          "Employee Payroll Information",
          "Verification",
        ].includes(firstIncomplete)
      ) {
        setActiveTab("Payroll");
        setActiveSidebarItem(firstIncomplete);
      } else if (
        ["Insured Subcontractors", "Uninsured Subcontractors"].includes(
          firstIncomplete,
        )
      ) {
        setActiveTab("Subcontractors");
        setActiveSidebarItem(firstIncomplete);
      } else if (firstIncomplete === "Gross Sales Amount") {
        setActiveTab("Sales");
        setActiveSidebarItem(firstIncomplete);
      } else if (firstIncomplete === "Miscellaneous") {
        setActiveTab("Miscellaneous");
        setActiveSidebarItem(firstIncomplete);
      } else if (firstIncomplete === "Document Upload") {
        setActiveTab("Document Upload");
        setActiveSidebarItem(firstIncomplete);
      }
    } else {
      // All sections are completed - stay on Final Review
      setActiveTab("Final Review");
      setActiveSidebarItem("Review");
    }
  };

  // Calculate completion percentage based on all sections with cap at 100%
  const calculateCompletionPercentage = () => {
    const percentage = Math.round(
      (completedSections.length / allSections.length) * 100,
    );
    return Math.min(percentage, 100); // Ensure it never exceeds 100%
  };

  // Check if current section has required data filled
  const isCurrentSectionValid = () => {
    switch (activeSidebarItem) {
      case "Contact Information":
        return (
          contactInfo.contact.trim() !== "" &&
          contactInfo.phone.trim() !== "" &&
          contactInfo.email.trim() !== ""
        );
      case "Insured Information":
        return (
          insuredInfo.name.trim() !== "" &&
          insuredInfo.address.trim() !== "" &&
          insuredInfo.city.trim() !== ""
        );
      case "Description of Operations":
        return operations.trim() !== "";
      case "Policy Questions":
        return policyQuestionsText.trim() !== "";
      case "Locations":
        return locations.length > 0 && locations.every((loc) =>
          loc.addressLine1 && loc.city && loc.county && loc.state && loc.zipCode
        );
      case "Employee Details":
        return employeeDetails.partTimeEmployees !== undefined && employeeDetails.fullTimeEmployees !== undefined && (parseInt(employeeDetails.partTimeEmployees) > 0 || parseInt(employeeDetails.fullTimeEmployees) > 0);
      case "Cost Amount":
        return costItems.some((item) => item.cost.trim() !== "");
      case "Document Upload":
        return uploadedFiles.length > 0;
      case "Gross Sales Amount":
        return salesRows.some(
          (row) => row.salesType.trim() !== "" || row.grossSales.trim() !== "",
        );
      case "Principal Payroll Information":
        // Check if at least one principal payroll row has required fields filled
        return principalPayrollRows.some(
          (row) =>
            row.name.trim() !== "" ||
            row.title.trim() !== "" ||
            row.grossPayroll.trim() !== "",
        );
      case "Employee Payroll Information":
        // Check if at least one employee payroll row has required fields filled
        return employeePayrollRows.some(
          (row) =>
            row.name.trim() !== "" ||
            row.grossPayroll.trim() !== "" ||
            row.codeDescription.trim() !== "",
        );
      case "Insured Subcontractors":
        // Check if at least one insured subcontractor row has required fields filled
        return insuredSubcontractorRows.some(
          (row) =>
            row.businessName.trim() !== "" ||
            row.totalPaid.trim() !== "" ||
            row.codeDescription.trim() !== "",
        );
      case "Uninsured Subcontractors":
        // Check if at least one uninsured subcontractor row has required fields filled
        return uninsuredSubcontractorRows.some(
          (row) =>
            row.businessName.trim() !== "" ||
            row.totalPaid.trim() !== "" ||
            row.codeDescription.trim() !== "",
        );
      case "Verification":
        // Different validation for different verification contexts
        if (activeTab === "Sales") {
          // Sales Verification validation
          return salesData.verification.document.trim() !== "";
        } else if (activeTab === "Payroll") {
          // Payroll Verification validation - require document to be selected
          return payrollVerificationDocument.trim() !== "";
        } else if (activeTab === "Cost") {
          // Cost Verification validation - require document to be selected
          return verificationDocument.trim() !== "";
        }
        // Default to false if we can't determine the context
        return false;
      case "Verifications":
        // This is the Cost tab verification section
        return verificationDocument.trim() !== "";
      default:
        return true; // For sections without specific validation, consider them valid
    }
  };

  const tabs = [
    "Business Information",
    "Cost",
    "Payroll",
    "Subcontractors",
    "Sales",
    "Miscellaneous",
    "Document Upload",
    "Final Review",
  ];

  const sidebarItems = [
    { name: "Contact Information", icon: Phone, active: true },
    { name: "Insured Information", icon: FileText, active: false },
    { name: "Description of Operations", icon: Building2, active: false },
    { name: "Policy Questions", icon: FileText, active: false },
    { name: "Locations", icon: MapPin, active: false },
    { name: "Employee Details", icon: Users, active: false },
  ];

  const costSidebarItems = [
    { name: "Cost Amount", icon: FileText, active: true },
    { name: "Verifications", icon: Building2, active: false },
  ];

  const payrollSidebarItems = [
    { name: "Principal Payroll Information", icon: User, active: true },
    { name: "Employee Payroll Information", icon: FileText, active: false },
    { name: "Verification", icon: Check, active: false },
  ];

  const subcontractorsSidebarItems = [
    { name: "Insured Subcontractors", icon: Building2, active: true },
    { name: "Uninsured Subcontractors", icon: FileText, active: false },
  ];

  const uploadDocsSidebarItems = [
    { name: "Document Upload", icon: Upload, active: true },
  ];

  const salesSidebarItems = [
    { name: "Gross Sales Amount", icon: DollarSign, active: true },
    { name: "Verification", icon: CheckCircle, active: false },
  ];

  const miscSidebarItems = [
    { name: "Miscellaneous", icon: FileText, active: true },
  ];

  const reviewSidebarItems = [{ name: "Review", icon: Check, active: true }];

  const getCurrentSidebarItems = () => {
    if (activeTab === "Cost") {
      return costSidebarItems;
    } else if (activeTab === "Payroll") {
      return payrollSidebarItems;
    } else if (activeTab === "Subcontractors") {
      return subcontractorsSidebarItems;
    } else if (activeTab === "Sales") {
      return salesSidebarItems;
    } else if (activeTab === "Miscellaneous") {
      return miscSidebarItems;
    } else if (activeTab === "Document Upload") {
      return uploadDocsSidebarItems;
    } else if (activeTab === "Final Review") {
      return reviewSidebarItems;
    }
    return sidebarItems;
  };

  const handleNext = () => {
    handleUserInteraction();

    // Check if current section has valid data before allowing navigation
    if (!isCurrentSectionValid()) {
      return;
    }

    // For Document Upload section, check if all sections are completed before allowing navigation to Final Review
    if (
      activeTab === "Document Upload" &&
      activeSidebarItem === "Document Upload"
    ) {
      // Mark current section as completed if it has valid data
      if (!completedSections.includes(activeSidebarItem)) {
        setCompletedSections([...completedSections, activeSidebarItem]);
      }

      // Check if all sections are completed
      const incompleteSectionNames = allSections.filter(
        (section) => !isSectionCompleted(section),
      );
      if (incompleteSectionNames.length > 0) {
        const incompleteTitles = incompleteSectionNames.map((section) =>
          getSectionDisplayTitle(section),
        );
        setIncompleteSections(incompleteTitles);
        setShowIncompleteAlert(true);
        setShouldHideTimerAndPolicy(true);
        return; // Don't proceed with navigation
      } else {
        // All sections completed - navigate to Final Review and show completion alert
        setActiveTab("Final Review");
        setActiveSidebarItem("Review");
        setShowCompletionAlert(true);
        setShouldHideTimerAndPolicy(true);
        return; // Don't proceed with further navigation
      }
    }

    // Mark current section as completed since it has valid data
    // Only mark the specific current section as completed
    // For Verification sections, include tab context to distinguish between different verification types
    let sectionToComplete = activeSidebarItem;
    if (activeSidebarItem === "Verification") {
      sectionToComplete = `${activeTab} Verification`;
    }

    if (!completedSections.includes(sectionToComplete)) {
      setCompletedSections([...completedSections, sectionToComplete]);
    }

    const currentItems = getCurrentSidebarItems();
    const currentIndex = currentItems.findIndex(
      (item) => item.name === activeSidebarItem,
    );

    if (currentIndex < currentItems.length - 1) {
      setActiveSidebarItem(currentItems[currentIndex + 1].name);
    } else {
      // Move to next tab - this happens when we finish the last sub-section of a main section
      const currentTabIndex = tabs.findIndex((tab) => tab === activeTab);
      if (currentTabIndex < tabs.length - 1) {
        // Reset timer when moving from last sub-section of one main section to next main section
        setTimeRemaining(20 * 60); // Reset to 20 minutes
        const nextTab = tabs[currentTabIndex + 1];
        setActiveTab(nextTab);
        const nextTabItems = getItemsForTab(nextTab);
        setActiveSidebarItem(nextTabItems[0].name);
      }
    }
  };

  const handlePrevious = () => {
    handleUserInteraction();

    // Don't allow previous navigation from Contact Information
    if (activeSidebarItem === "Contact Information") {
      return;
    }

    const currentItems = getCurrentSidebarItems();
    const currentIndex = currentItems.findIndex(
      (item) => item.name === activeSidebarItem,
    );

    if (currentIndex > 0) {
      setActiveSidebarItem(currentItems[currentIndex - 1].name);
    } else {
      // Move to previous tab
      const currentTabIndex = tabs.findIndex((tab) => tab === activeTab);
      if (currentTabIndex > 0) {
        setActiveTab(tabs[currentTabIndex - 1]);
        const prevTabItems = getItemsForTab(tabs[currentTabIndex - 1]);
        setActiveSidebarItem(prevTabItems[prevTabItems.length - 1].name);
      }
    }
  };

  const isPreviousDisabled = () => {
    if (activeSidebarItem === "Contact Information") {
      return true;
    }
    return false;
  };

  const getItemsForTab = (tab: string) => {
    if (tab === "Cost") return costSidebarItems;
    if (tab === "Payroll") return payrollSidebarItems;
    if (tab === "Subcontractors") return subcontractorsSidebarItems;
    if (tab === "Sales") return salesSidebarItems;
    if (tab === "Miscellaneous") return miscSidebarItems;
    if (tab === "Document Upload") return uploadDocsSidebarItems;
    if (tab === "Final Review") return reviewSidebarItems;
    return sidebarItems;
  };

  const addLocation = () => {
    const newId = Math.max(...locations.map((l) => l.id), 0) + 1;
    const newLocation = {
      id: newId,
      addressLine1: "",
      addressLine2: "",
      city: "",
      county: "",
      state: "",
      zipCode: "",
      isEditing: false,
    };
    setLocations([...locations, newLocation]);
    setEditingLocations((prev) => new Set(prev).add(newId));
  };

  const toggleLocationEdit = (id: number) => {
    const location = locations.find((loc) => loc.id === id);
    if (!location) return;

    setEditingLocations((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
        // Store original values when entering edit mode
        setOriginalLocationValues((prevValues) => ({
          ...prevValues,
          [id]: {
            addressLine1: location.addressLine1,
            addressLine2: location.addressLine2,
            city: location.city,
            county: location.county,
            state: location.state,
            zipCode: location.zipCode
          },
        }));
      }
      return newSet;
    });
  };

  const saveLocationChanges = (id: number) => {
    setEditingLocations((prev) => {
      const newSet = new Set(prev);
      newSet.delete(id);
      return newSet;
    });
    // Remove from original values since changes are saved
    setOriginalLocationValues((prevValues) => {
      const newValues = { ...prevValues };
      delete newValues[id];
      return newValues;
    });
  };

  const discardLocationChanges = (id: number) => {
    const originalValues = originalLocationValues[id];
    if (originalValues) {
      // Restore original values
      setLocations((prevLocations) =>
        prevLocations.map((loc) =>
          loc.id === id
            ? {
                ...loc,
                addressLine1: originalValues.addressLine1,
                addressLine2: originalValues.addressLine2,
                city: originalValues.city,
                county: originalValues.county,
                state: originalValues.state,
                zipCode: originalValues.zipCode,
              }
            : loc,
        ),
      );
    }

    // Exit edit mode
    setEditingLocations((prev) => {
      const newSet = new Set(prev);
      newSet.delete(id);
      return newSet;
    });

    // Remove from original values
    setOriginalLocationValues((prevValues) => {
      const newValues = { ...prevValues };
      delete newValues[id];
      return newValues;
    });
  };

  const handleSave = () => {
    setIsTimerPaused(true); // Pause timer
    setShowSaveAlert(true);
  };

  const handleSaveConfirm = () => {
    setTimeRemaining(20 * 60); // Reset to 20 minutes
    setIsTimerPaused(false); // Resume timer
    setShowSaveAlert(false);
  };

  const handleLogout = () => {
    setIsTimerPaused(true); // Pause timer during logout confirmation
    setShowLogoutAlert(true);
  };

  const handleLogoutConfirm = () => {
    setShowLogoutAlert(false);
    setShowLogoutSuccess(true);
    // Timer remains paused during logout success screen
  };

  const handleLogoutCancel = () => {
    setShowLogoutAlert(false);
    setIsTimerPaused(false); // Resume timer if user cancels logout
  };

  const handleLoginRedirect = () => {
    setShowLogoutSuccess(false);
    onLogout();
  };

  const handleAgentInfo = () => {
    setIsTimerPaused(true); // Pause timer during agent info display
    setShowAgentInfo(true);
  };

  const handleAgentInfoClose = () => {
    setShowAgentInfo(false);
    setIsTimerPaused(false); // Resume timer when agent info is closed
  };

  const handleHelp = () => {
    setIsTimerPaused(true); // Pause timer during help display
    setShowHelp(true);
    setHelpMessage("");
    setHelpValidationError("");
  };

  const handleHelpSend = () => {
    if (!helpMessage.trim()) {
      setHelpValidationError("Enter a question or comment to proceed");
      return;
    }

    // Clear validation error
    setHelpValidationError("");

    // Show success toast
    toast({
      title: "✅ Success",
      description: "Your inquiry has been sent successfully!",
    });

    // Close popup and resume timer
    setShowHelp(false);
    setHelpMessage("");
    setIsTimerPaused(false);
  };

  const handleHelpCancel = () => {
    setShowHelp(false);
    setHelpMessage("");
    setHelpValidationError("");
    setIsTimerPaused(false); // Resume timer when help is cancelled
  };

  const handleFAQ = () => {
    setIsTimerPaused(true); // Pause timer during FAQ display
    setShowFAQ(true);
    setFaqActiveTab(1); // Reset to first tab
  };

  const handleFAQClose = () => {
    setShowFAQ(false);
    setIsTimerPaused(false); // Resume timer when FAQ is closed
  };

  const handleTimeExtension = () => {
    setIsTimerPaused(true); // Pause timer during time extension display
    setShowTimeExtension(true);
    setTimeExtensionError(""); // Clear any previous errors
  };

  const handleTimeExtensionSubmit = () => {
    if (!timeExtensionReason.trim()) {
      setTimeExtensionError(
        "Please provide a reason for requesting additional time to complete your audit",
      );
      return;
    }

    // Close the modal
    setShowTimeExtension(false);
    setIsTimerPaused(false); // Resume timer

    // Show success toast
    setShowExtensionSuccess(true);

    // Clear form data
    setTimeExtensionReason("");
    setTimeExtensionError("");

    // Auto-hide success toast after 5 seconds
    setTimeout(() => {
      setShowExtensionSuccess(false);
    }, 5000);
  };

  const handleTimeExtensionCancel = () => {
    setShowTimeExtension(false);
    setIsTimerPaused(false); // Resume timer when time extension is cancelled
    setTimeExtensionError(""); // Clear any errors
  };

  const deleteLocation = (id: number) => {
    setLocations(locations.filter((loc) => loc.id !== id));
    setEditingLocations((prev) => {
      const newSet = new Set(prev);
      newSet.delete(id);
      return newSet;
    });
    // Clear original values for deleted location
    setOriginalLocationValues((prevValues) => {
      const newValues = { ...prevValues };
      delete newValues[id];
      return newValues;
    });
  };

  const toggleEmployeeDetailsEdit = () => {
    if (employeeDetails.isEditing) {
      setEmployeeDetails((prev) => ({ ...prev, isEditing: false }));
    } else {
      setOriginalEmployeeValues({
        partTimeEmployees: employeeDetails.partTimeEmployees,
        fullTimeEmployees: employeeDetails.fullTimeEmployees,
      });
      setEmployeeDetails((prev) => ({ ...prev, isEditing: true }));
    }
  };

  const saveEmployeeDetailsChanges = () => {
    setEmployeeDetails((prev) => ({ ...prev, isEditing: false }));
    setOriginalEmployeeValues({});
  };

  const discardEmployeeDetailsChanges = () => {
    if (Object.keys(originalEmployeeValues).length > 0) {
      setEmployeeDetails((prev) => ({
        ...prev,
        partTimeEmployees: originalEmployeeValues.partTimeEmployees,
        fullTimeEmployees: originalEmployeeValues.fullTimeEmployees,
        isEditing: false,
      }));
      setOriginalEmployeeValues({});
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const fileArray = Array.from(files);

      // Validate file count
      if (uploadedFiles.length + fileArray.length > 12) {
        setErrorMessage("You can upload a maximum of 12 files in total.");
        setIsTimerPaused(true);
        setShowErrorModal(true);
        return;
      }

      // Validate file types and sizes
      const allowedTypes = [
        ".pdf",
        ".xls",
        ".xlsx",
        ".doc",
        ".docx",
        ".tiff",
        ".jpg",
        ".png",
        ".txt",
      ];
      const maxSize = 7 * 1024 * 1024; // 7MB in bytes

      for (const file of fileArray) {
        const fileExtension = "." + file.name.split(".").pop()?.toLowerCase();

        if (!allowedTypes.includes(fileExtension)) {
          setErrorMessage(
            "The file is too large, please try to shrink the size of the file to less than 5MB. If this is not possible and the file is required, you can contact an auditor from the 'Help' menu above to help you upload the file.",
          );
          setIsTimerPaused(true);
          setShowErrorModal(true);
          return;
        }

        if (file.size > maxSize) {
          setErrorMessage(
            "The file is too large, please try to shrink the size of the file to less than 5MB. If this is not possible and the file is required, you can contact an auditor from the 'Help' menu above to help you upload the file.",
          );
          setIsTimerPaused(true);
          setShowErrorModal(true);
          return;
        }
      }

      // If validation passes, add to selected files
      setSelectedFiles([...selectedFiles, ...fileArray]);
    }
    // Clear the input value to allow selecting the same file again
    event.target.value = "";
  };

  const deleteFile = (index: number) => {
    setUploadedFiles(uploadedFiles.filter((_, i) => i !== index));
  };

  const handleCancelAll = () => {
    setSelectedFiles([]);
  };

  const handleUploadAll = () => {
    if (selectedFiles.length === 0) return;

    setIsTimerPaused(true); // Pause session timer
    setShowUploadModal(true);
    setUploadProgress(0);
    setCurrentUploadFile(selectedFiles[0]?.name || "");

    const totalSize = selectedFiles.reduce((sum, file) => sum + file.size, 0);
    setUploadStats({
      totalSize,
      uploadedSize: 0,
      elapsedTime: 0,
      speed: 0,
      estimatedTime: 0,
    });

    // Simulate upload progress
    simulateUpload();
  };

  const simulateUpload = () => {
    let progress = 0;
    let uploadedSize = 0;
    let startTime = Date.now();
    let currentFileIndex = 0;

    const totalSize = selectedFiles.reduce((sum, file) => sum + file.size, 0);

    const interval = setInterval(() => {
      progress += Math.random() * 10;
      if (progress > 100) progress = 100;

      uploadedSize = (progress / 100) * totalSize;
      const elapsedTime = (Date.now() - startTime) / 1000;
      const speed = uploadedSize / elapsedTime; // bytes per second
      const remainingSize = totalSize - uploadedSize;
      const estimatedTime = remainingSize / speed;

      // Update current file being uploaded
      const filesProcessed = Math.floor(
        (progress / 100) * selectedFiles.length,
      );
      if (
        filesProcessed < selectedFiles.length &&
        filesProcessed !== currentFileIndex
      ) {
        currentFileIndex = filesProcessed;
        setCurrentUploadFile(selectedFiles[currentFileIndex]?.name || "");
      }

      setUploadProgress(progress);
      setUploadStats({
        totalSize,
        uploadedSize,
        elapsedTime,
        speed,
        estimatedTime: isFinite(estimatedTime) ? estimatedTime : 0,
      });

      if (progress >= 100) {
        clearInterval(interval);
      }
    }, 200);
  };

  const handleUploadComplete = () => {
    // Add selected files to uploaded files
    const newFiles = selectedFiles.map((file) => ({
      name: file.name,
      type: file.type || "Unknown",
      size: file.size,
      documentType: "",
    }));
    setUploadedFiles([...uploadedFiles, ...newFiles]);

    // Reset states
    setSelectedFiles([]);
    setShowUploadModal(false);
    setUploadProgress(0);
    setSelectedDocumentType("");
    setIsTimerPaused(false); // Resume session timer
  };

  const handleCloseErrorModal = () => {
    setShowErrorModal(false);
    setErrorMessage("");
    setIsTimerPaused(false); // Resume session timer
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const formatUploadTime = (seconds: number): string => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);

    if (hrs > 0) {
      return `${hrs}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
    } else if (mins > 0) {
      return `${mins}:${secs.toString().padStart(2, "0")}`;
    } else {
      return `${secs}s`;
    }
  };

  const formatSpeed = (bytesPerSecond: number): string => {
    return formatFileSize(bytesPerSecond) + "/s";
  };

  const renderContent = () => {
    if (activeTab === "Final Review" && activeSidebarItem === "Review") {
      const allCompleted = areAllSectionsCompleted();

      return (
        <div className="space-y-6">
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="outline"
              className="flex items-center gap-2 justify-center"
            >
              <Printer className="h-4 w-4" />
              Print Page
            </Button>
            <Button
              variant="outline"
              className="flex items-center gap-2 justify-center"
              onClick={() => {
                setActiveTab("Business Information");
                setActiveSidebarItem("Contact Information");
              }}
            >
              <ArrowLeft className="h-4 w-4" />
              Return to Edit
            </Button>
            <Button className="bg-green-600 hover:bg-green-700 text-white">
              Submit Audit
            </Button>
          </div>

          {/* Hide all content sections when alert is open */}
          {!showIncompleteAlert && !showCompletionAlert && (
            <>
              {/* Policy Information */}
              <div className="border rounded-lg overflow-hidden">
                <div className="bg-gray-200 px-4 py-3">
                  <h4 className="font-semibold text-gray-800 text-center">
                    Policy Information
                  </h4>
                </div>
                <div className="p-4 space-y-2">
                  <div>Test Carrier 2</div>
                  <div>Policy #: 4700009</div>
                  <div>Policy Type: General Liability</div>
                  <div>Policy Period: 3/10/2023 to 3/10/2024</div>
                  <div>Audited Period: 3/10/2023 to 3/10/2024</div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="border rounded-lg overflow-hidden">
                <div className="bg-gray-200 px-4 py-3">
                  <h4 className="font-semibold text-gray-800 text-center">
                    Contact Information
                  </h4>
                </div>
                {!showIncompleteAlert && (
                  <div className="p-4 space-y-2">
                    {allCompleted ||
                    isSectionCompleted("Contact Information") ? (
                      <>
                        <div>{contactInfo.contact}</div>
                        <div>{contactInfo.email}</div>
                        <div>{contactInfo.phone}</div>
                      </>
                    ) : (
                      <div className="text-gray-400 italic">
                        Content will appear when section is completed
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Business Information */}
              <div className="border rounded-lg overflow-hidden">
                <div className="bg-gray-200 px-4 py-3">
                  <h4 className="font-semibold text-gray-800 text-center">
                    Business Information
                  </h4>
                </div>
                {!showIncompleteAlert && (
                  <div className="p-4 space-y-2">
                    {allCompleted ||
                    (isSectionCompleted("Insured Information") &&
                      isSectionCompleted("Description of Operations")) ? (
                      <>
                        <div>{insuredInfo.name}</div>
                        <div>Test</div>
                        <div>test@gmail.com</div>
                        <div>{insuredInfo.phone}</div>
                        <div>155 Main St</div>
                        <div>Edison, NJ 08817</div>
                        <div className="mt-4">
                          <strong>Description of Operations:</strong>
                        </div>
                        <div>{operations}</div>
                      </>
                    ) : (
                      <div className="text-gray-400 italic">
                        Content will appear when section is completed
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Policy Questions */}
              <div className="border rounded-lg overflow-hidden">
                <div className="bg-gray-200 px-4 py-3">
                  <h4 className="font-semibold text-gray-800 text-center">
                    Policy Questions
                  </h4>
                </div>
                {!showIncompleteAlert && (
                  <div className="p-4">
                    {allCompleted || isSectionCompleted("Policy Questions") ? (
                      <>
                        <div className="mt-4">
                          <strong>
                            Question seven Text - Example of industry:
                          </strong>
                        </div>
                        <div>
                          {policyQuestionsText || "No response provided"}
                        </div>
                      </>
                    ) : (
                      <div className="text-gray-400 italic">
                        Content will appear when section is completed
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Cost Information */}
              <div className="border rounded-lg overflow-hidden">
                <div className="bg-gray-200 px-4 py-3">
                  <h4 className="font-semibold text-gray-800 text-center">
                    Cost Information
                  </h4>
                </div>
                {!showIncompleteAlert && (
                  <div className="p-4 space-y-4">
                    {allCompleted ||
                    (isSectionCompleted("Locations") &&
                      isSectionCompleted("Cost Amount") &&
                      isSectionCompleted("Verifications")) ? (
                      <>
                        <div>
                          <strong>Class Code:</strong> 5403
                        </div>
                        <div>
                          <strong>Location:</strong> 155 Main St, 08817, NJ
                        </div>
                        <div>
                          <strong>Cost:</strong> $30,000.00
                        </div>

                        <div className="overflow-x-auto">
                          <table className="w-full border-collapse border border-gray-300 mt-4 min-w-[500px]">
                            <thead>
                              <tr className="bg-gray-100">
                                <th className="border border-gray-300 px-4 py-2 text-left">
                                  Class Code
                                </th>
                                <th className="border border-gray-300 px-4 py-2 text-left">
                                  Description
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td className="border border-gray-300 px-4 py-2">
                                  5403
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  CARPENTRY - CONSTRUCTION OF RESIDENTIAL
                                </td>
                              </tr>
                              <tr>
                                <td className="border border-gray-300 px-4 py-2">
                                  8810
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  CLERICAL OFFICE EMPLOYEES NOC
                                </td>
                              </tr>
                              <tr>
                                <td className="border border-gray-300 px-4 py-2">
                                  0000
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  Other
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>

                        <div className="space-y-1 mt-4">
                          <div>$50,000.00 - Total Cost from worksheet</div>
                          <div>$5,000.00 - Total Cost from verification</div>
                          <div>
                            $45,000.00 - Total difference between worksheet and
                            verification
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="text-gray-400 italic">
                        Content will appear when section is completed
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Employee Payroll Information */}
              <div className="border rounded-lg overflow-hidden">
                <div className="bg-gray-200 px-4 py-3">
                  <h4 className="font-semibold text-gray-800 text-center">
                    Employee Payroll Information
                  </h4>
                </div>
                {!showIncompleteAlert && (
                  <div className="p-4">
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse border border-gray-300 min-w-[600px]">
                        <thead>
                          <tr className="bg-gray-100">
                            <th className="border border-gray-300 px-4 py-2 text-left">
                              Name
                            </th>
                            <th className="border border-gray-300 px-4 py-2 text-left">
                              Description
                            </th>
                            <th className="border border-gray-300 px-4 py-2 text-left">
                              First Name
                            </th>
                            <th className="border border-gray-300 px-4 py-2 text-left">
                              General Period
                            </th>
                            <th className="border border-gray-300 px-4 py-2 text-left">
                              Overtime
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              Location: 155 Main St, 08817, NJ
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              First Name
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              General Period
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              Overtime
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              No Overtime
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              0000
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              Other
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              Nothing
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              No
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              No
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              5403
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              CARPENTRY - CONSTRUCTION OF RESIDENTIAL
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              Nothing
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              No
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              No
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              8810
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              CLERICAL OFFICE EMPLOYEES NOC
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              Nothing
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              No
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              No
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>

              {/* Uploaded Supporting Documents */}
              <div className="border rounded-lg overflow-hidden">
                <div className="bg-gray-200 px-4 py-3">
                  <h4 className="font-semibold text-gray-800 text-center">
                    Uploaded Supporting Documents
                  </h4>
                </div>
                {!showIncompleteAlert && (
                  <div className="p-4">
                    <div>
                      <strong>Documents:</strong>
                    </div>
                    <div className="break-words">
                      File: Audit WCR Export - 3 System Configuration - Security
                      Workers' Comp.xlsx - pdf
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      );
    }

    if (activeTab === "Sales") {
      switch (activeSidebarItem) {
        case "Gross Sales Amount":
          return (
            <div className="space-y-4 mb-6">
              <div className="border-l-4 border-blue-500 pl-4 mb-6 pr-4">
                <p className="text-gray-600 mb-4">
                  Please list your Gross Sales figures for each column. You have
                  completed this section when you have one row for each
                  description and location combination inside the grid.
                </p>
                <p className="text-gray-600 mb-4">
                  If you need to add or remove a location please{" "}
                  <button
                    className="text-blue-600 underline hover:text-blue-800"
                    onClick={addLocation}
                  >
                    Click here
                  </button>
                  .
                </p>
              </div>

              {/* Questions */}
              <div className="space-y-4 mb-6">
                <div className="flex items-center space-x-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="salesTax"
                      className="mr-2"
                      checked={salesData.questions.salesTax.yes}
                      onChange={(e) =>
                        handleSalesChange("questions", {
                          ...salesData.questions,
                          salesTax: {
                            yes: e.target.checked,
                            no: !e.target.checked,
                          },
                        })
                      }
                    />
                    <span className="text-sm">Yes</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="salesTax"
                      className="mr-2"
                      checked={salesData.questions.salesTax.no}
                      onChange={(e) =>
                        handleSalesChange("questions", {
                          ...salesData.questions,
                          salesTax: {
                            no: e.target.checked,
                            yes: !e.target.checked,
                          },
                        })
                      }
                    />
                    <span className="text-sm">No</span>
                  </label>
                  <span className="text-sm text-gray-700">
                    Do you have Sales tax?
                  </span>
                </div>

                <div className="flex items-center space-x-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="returns"
                      className="mr-2"
                      checked={salesData.questions.returns.yes}
                      onChange={(e) =>
                        handleSalesChange("questions", {
                          ...salesData.questions,
                          returns: {
                            yes: e.target.checked,
                            no: !e.target.checked,
                          },
                        })
                      }
                    />
                    <span className="text-sm">Yes</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="returns"
                      className="mr-2"
                      checked={salesData.questions.returns.no}
                      onChange={(e) =>
                        handleSalesChange("questions", {
                          ...salesData.questions,
                          returns: {
                            no: e.target.checked,
                            yes: !e.target.checked,
                          },
                        })
                      }
                    />
                    <span className="text-sm">No</span>
                  </label>
                  <span className="text-sm text-gray-700">
                    Do you have returns on sales?
                  </span>
                </div>

                <div className="flex items-center space-x-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="freight"
                      className="mr-2"
                      checked={salesData.questions.freight.yes}
                      onChange={(e) =>
                        handleSalesChange("questions", {
                          ...salesData.questions,
                          freight: {
                            yes: e.target.checked,
                            no: !e.target.checked,
                          },
                        })
                      }
                    />
                    <span className="text-sm">Yes</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="freight"
                      className="mr-2"
                      checked={salesData.questions.freight.no}
                      onChange={(e) =>
                        handleSalesChange("questions", {
                          ...salesData.questions,
                          freight: {
                            no: e.target.checked,
                            yes: !e.target.checked,
                          },
                        })
                      }
                    />
                    <span className="text-sm">No</span>
                  </label>
                  <span className="text-sm text-gray-700">
                    Do you have freight charges?
                  </span>
                </div>
              </div>

              {/* Sales Data Grid */}
              <div className="overflow-x-auto scrollbar-thin scrollbar-track-gray-100 scrollbar-thumb-gray-300">
                <div className="min-w-[600px]" style={{ width: "max-content" }}>
                  <table className="w-full bg-white border border-gray-300">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[150px]">
                          Sales Type
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[200px]">
                          Code Description
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[150px]">
                          Gross Sales
                        </th>
                        {salesData.questions.salesTax.yes && (
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[120px]">
                            Sales Tax
                          </th>
                        )}
                        {salesData.questions.returns.yes && (
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[120px]">
                            Returns
                          </th>
                        )}
                        {salesData.questions.freight.yes && (
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 min-w-[120px]">
                            Freight
                          </th>
                        )}
                      </tr>
                    </thead>
                    <tbody>
                      {salesRows.map((row) => (
                        <tr key={row.id} className="border-t">
                          <td className="px-4 py-2 border-r">
                            <Input
                              type="text"
                              className="text-sm w-full"
                              value={row.salesType || ""}
                              onChange={(e) =>
                                handleSalesRowChange(
                                  row.id,
                                  "salesType",
                                  e.target.value,
                                )
                              }
                              placeholder="Enter sales type"
                            />
                          </td>
                          <td className="px-4 py-2 border-r">
                            <select
                              className="w-full p-1 border rounded text-sm"
                              value={row.codeDescription || ""}
                              onChange={(e) =>
                                handleSalesRowChange(
                                  row.id,
                                  "codeDescription",
                                  e.target.value,
                                )
                              }
                            >
                              <option value="">Select...</option>
                              <option value="5403">
                                5403 – Carpentry �� NOC
                              </option>
                              <option value="5645">
                                5645 – Carpentry ����� Residential Construction
                              </option>
                              <option value="5474">
                                5474 – Painting – Interior/Exterior
                              </option>
                              <option value="5537">
                                5537 – HVAC Installation and Repair
                              </option>
                              <option value="5221">5221 ��� Concrete Work</option>
                              <option value="5551">
                                5551 – Roofing – All Kinds
                              </option>
                              <option value="5190">
                                5190 ������ Electrical Wiring – NOC
                              </option>
                              <option value="5102">
                                5102 – Door/Window Installation
                              </option>
                              <option value="9015">
                                9015 – Janitorial Services – Commercial
                              </option>
                              <option value="6217">
                                6217 – Excavation – NOC
                              </option>
                              <option value="5183">
                                5183 – Plumbing – NOC
                              </option>
                              <option value="6005">
                                6005 – Fence Erection
                              </option>
                              <option value="8116">
                                8116 �� Equipment Installation �� Industrial or
                                Commercial
                              </option>
                              <option value="0000">0000 – Other</option>
                            </select>
                          </td>
                          <td className="px-4 py-2 border-r">
                            <Input
                              type="number"
                              className="text-sm w-full"
                              value={row.grossSales || "0"}
                              onChange={(e) => {
                                const value = e.target.value;
                                if (value === "" || (parseInt(value) >= 0 && parseInt(value) <= 100000000)) {
                                  handleSalesRowChange(
                                    row.id,
                                    "grossSales",
                                    value,
                                  )
                                }
                              }}
                              placeholder="0"
                              min="0"
                              max="100000000"
                              step="1"
                            />
                          </td>
                          {salesData.questions.salesTax.yes && (
                            <td className="px-4 py-2 border-r">
                              <Input
                                type="number"
                                className="text-sm w-full"
                                value={row.salesTax || "0"}
                                onChange={(e) => {
                                  const value = e.target.value;
                                  if (value === "" || (parseInt(value) >= 0 && parseInt(value) <= 100000000)) {
                                    handleSalesRowChange(
                                      row.id,
                                      "salesTax",
                                      value,
                                    )
                                  }
                                }}
                                placeholder="0"
                                min="0"
                                max="100000000"
                                step="1"
                              />
                            </td>
                          )}
                          {salesData.questions.returns.yes && (
                            <td className="px-4 py-2 border-r">
                              <Input
                                type="number"
                                className="text-sm w-full"
                                value={row.returns || "0"}
                                onChange={(e) => {
                                  const value = e.target.value;
                                  if (value === "" || (parseInt(value) >= 0 && parseInt(value) <= 100000000)) {
                                    handleSalesRowChange(
                                      row.id,
                                      "returns",
                                      value,
                                    )
                                  }
                                }}
                                placeholder="0"
                                min="0"
                                max="100000000"
                                step="1"
                              />
                            </td>
                          )}
                          {salesData.questions.freight.yes && (
                            <td className="px-4 py-2">
                              <Input
                                type="number"
                                className="text-sm w-full"
                                value={row.freight || "0"}
                                onChange={(e) => {
                                  const value = e.target.value;
                                  if (value === "" || (parseInt(value) >= 0 && parseInt(value) <= 100000000)) {
                                    handleSalesRowChange(
                                      row.id,
                                      "freight",
                                      value,
                                    )
                                  }
                                }}
                                placeholder="0"
                                min="0"
                                max="100000000"
                                step="1"
                              />
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          );

        case "Verification":
          return (
            <div className="space-y-6">
              <div className="border-l-4 border-blue-500 pl-4 mb-6 pr-4">
                <p className="text-gray-600 mb-4">
                  Please fill in gross Sales in the column listed below.
                </p>
              </div>

              <div className="space-y-4">
                <p className="text-gray-700 font-semibold">
                  Please select one of the below documents you used as
                  verification of your Gross Sales Information.
                </p>

                <select
                  className="w-full max-w-md p-2 border rounded text-sm"
                  value={salesData.verification.document}
                  onChange={(e) =>
                    handleSalesVerificationChange("document", e.target.value)
                  }
                >
                  <option value="">Select...</option>
                  <option value="new">NEW</option>
                  <option value="cash-disbursements">
                    Cash Disbursements Journal, General Ledger or checkbook
                  </option>
                </select>

                <div className="font-semibold text-gray-800">
                  Gross Sales:{" "}
                  {parseFloat(
                    salesData.verification.grossSalesTotal || "0",
                  ).toFixed(2)}{" "}
                  Total
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full bg-white border border-gray-300 min-w-[600px]">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[180px]">
                        Verification Total
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[180px]">
                        Gross Sales Total
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 min-w-[150px]">
                        Difference
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t">
                      <td className="px-4 py-2 border-r">
                        <Input
                          type="number"
                          className="text-sm w-full"
                          value={salesData.verification.verificationTotal || "0"}
                          onChange={(e) => {
                            const value = e.target.value;
                            if (value === "" || (parseInt(value) >= 0 && parseInt(value) <= 100000000)) {
                              handleSalesVerificationChange(
                                "verificationTotal",
                                value,
                              )
                            }
                          }}
                          placeholder="0"
                          min="0"
                          max="100000000"
                          step="1"
                        />
                      </td>
                      <td className="px-4 py-2 border-r">
                        <Input
                          type="number"
                          className="text-sm w-full bg-gray-100"
                          value={salesData.verification.grossSalesTotal}
                          readOnly
                          placeholder="0"
                        />
                      </td>
                      <td className="px-4 py-2">
                        <Input
                          type="number"
                          className="text-sm w-full bg-gray-100"
                          value={salesData.verification.difference}
                          readOnly
                          placeholder="0"
                        />
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Warning and Override Section */}
              {salesData.verification.showWarning &&
                !salesData.verification.isOverridden && (
                  <div className="p-6 bg-red-50 border border-red-200 rounded-lg space-y-4">
                    <div className="flex items-start gap-3">
                      <TriangleAlert className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-sm text-gray-700">
                          <span className="text-red-600 font-medium">
                            Warning:
                          </span>{" "}
                          <span className="text-red-700">
                            Your Gross Sales verification amount differs from
                            your reported Gross Sales totals. If you are not
                            able to correct the difference, then please provide
                            an explanation for the difference in the box below
                            and click 'Override' to continue.
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Textarea
                        placeholder="Enter explanation for the gross sales difference..."
                        value={salesData.verification.explanation}
                        onChange={(e) =>
                          setSalesData((prev) => ({
                            ...prev,
                            verification: {
                              ...prev.verification,
                              explanation: e.target.value,
                              validationError: "",
                            },
                          }))
                        }
                        className="min-h-[80px] bg-white border-gray-300"
                      />
                      {salesData.verification.validationError && (
                        <p className="text-red-600 text-sm mt-2">
                          {salesData.verification.validationError}
                        </p>
                      )}
                    </div>

                    <Button
                      onClick={handleSalesOverride}
                      className="bg-red-600 hover:bg-red-700 text-white px-6 py-2"
                    >
                      Override
                    </Button>
                  </div>
                )}
            </div>
          );

        default:
          return null;
      }
    }

    if (activeTab === "Miscellaneous") {
      return (
        <div className="space-y-6">
          <div className="p-4 sm:p-6">
            <div className="border-l-4 border-blue-500 pl-4 mb-6">
              <p className="text-gray-600">
                Please answer the following questions about your business
                operations during the audit period.
              </p>
            </div>

            <div className="space-y-8">
              {/* Out of State Work */}
              <div className="space-y-4">
                <h3 className="text-base font-semibold text-gray-800">
                  Do you perform any work out of state?
                </h3>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="mr-2"
                      checked={miscellaneousData.outOfStateWork.yes}
                      onChange={(e) =>
                        handleMiscellaneousChange("outOfStateWork", {
                          ...miscellaneousData.outOfStateWork,
                          yes: e.target.checked,
                          no: e.target.checked
                            ? false
                            : miscellaneousData.outOfStateWork.no,
                        })
                      }
                    />
                    <span className="text-sm text-gray-700">Yes</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="mr-2"
                      checked={miscellaneousData.outOfStateWork.no}
                      onChange={(e) =>
                        handleMiscellaneousChange("outOfStateWork", {
                          ...miscellaneousData.outOfStateWork,
                          no: e.target.checked,
                          yes: e.target.checked
                            ? false
                            : miscellaneousData.outOfStateWork.yes,
                        })
                      }
                    />
                    <span className="text-sm text-gray-700">No</span>
                  </label>
                  <div className="mt-2">
                    <Label htmlFor="states" className="text-sm text-gray-700">
                      If yes, which states?
                    </Label>
                    <Input
                      id="states"
                      className="mt-1"
                      placeholder="Enter states"
                      value={miscellaneousData.outOfStateWork.states}
                      onChange={(e) =>
                        handleMiscellaneousChange("outOfStateWork", {
                          ...miscellaneousData.outOfStateWork,
                          states: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
              </div>

              {/* Additional Workers' Comp Policies */}
              <div className="space-y-4">
                <h3 className="text-base font-semibold text-gray-800">
                  Do you have additional workers' compensation policies for
                  other states?
                </h3>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="mr-2"
                      checked={miscellaneousData.additionalWorkersComp.yes}
                      onChange={(e) =>
                        handleMiscellaneousChange("additionalWorkersComp", {
                          yes: e.target.checked,
                          no: e.target.checked
                            ? false
                            : miscellaneousData.additionalWorkersComp.no,
                        })
                      }
                    />
                    <span className="text-sm text-gray-700">Yes</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="mr-2"
                      checked={miscellaneousData.additionalWorkersComp.no}
                      onChange={(e) =>
                        handleMiscellaneousChange("additionalWorkersComp", {
                          no: e.target.checked,
                          yes: e.target.checked
                            ? false
                            : miscellaneousData.additionalWorkersComp.yes,
                        })
                      }
                    />
                    <span className="text-sm text-gray-700">No</span>
                  </label>
                </div>
              </div>

              {/* Driving Radius */}
              <div className="space-y-4">
                <Label
                  htmlFor="driving-radius"
                  className="text-base font-semibold text-gray-800"
                >
                  Driving radius:
                </Label>
                <div className="flex items-center gap-2">
                  <Input
                    id="driving-radius"
                    className="w-32"
                    placeholder="0"
                    value={miscellaneousData.drivingRadius}
                    onChange={(e) =>
                      handleMiscellaneousChange("drivingRadius", e.target.value)
                    }
                  />
                  <span className="text-sm text-gray-700">miles</span>
                </div>
              </div>

              {/* Construction Operations */}
              <div className="space-y-4">
                <h3 className="text-base font-semibold text-gray-800">
                  Do you perform any construction operations?
                </h3>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="mr-2"
                      checked={miscellaneousData.constructionOperations.yes}
                      onChange={(e) =>
                        handleMiscellaneousChange("constructionOperations", {
                          yes: e.target.checked,
                          no: e.target.checked
                            ? false
                            : miscellaneousData.constructionOperations.no,
                        })
                      }
                    />
                    <span className="text-sm text-gray-700">Yes</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="mr-2"
                      checked={miscellaneousData.constructionOperations.no}
                      onChange={(e) =>
                        handleMiscellaneousChange("constructionOperations", {
                          no: e.target.checked,
                          yes: e.target.checked
                            ? false
                            : miscellaneousData.constructionOperations.yes,
                        })
                      }
                    />
                    <span className="text-sm text-gray-700">No</span>
                  </label>
                </div>
              </div>

              {/* Roofing Exposure */}
              <div className="space-y-4">
                <h3 className="text-base font-semibold text-gray-800">
                  Do you have roofing exposure?
                </h3>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="mr-2"
                      checked={miscellaneousData.roofingExposure.yes}
                      onChange={(e) =>
                        handleMiscellaneousChange("roofingExposure", {
                          yes: e.target.checked,
                          no: e.target.checked
                            ? false
                            : miscellaneousData.roofingExposure.no,
                        })
                      }
                    />
                    <span className="text-sm text-gray-700">Yes</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="mr-2"
                      checked={miscellaneousData.roofingExposure.no}
                      onChange={(e) =>
                        handleMiscellaneousChange("roofingExposure", {
                          no: e.target.checked,
                          yes: e.target.checked
                            ? false
                            : miscellaneousData.roofingExposure.yes,
                        })
                      }
                    />
                    <span className="text-sm text-gray-700">No</span>
                  </label>
                </div>
              </div>

              {/* Work Type Percentages */}
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label
                      htmlFor="residential-work"
                      className="text-sm font-medium text-gray-700"
                    >
                      Residential work
                    </Label>
                    <div className="flex items-center gap-2">
                      <Input
                        id="residential-work"
                        className="w-20"
                        placeholder="0"
                        value={miscellaneousData.residentialWork}
                        onChange={(e) =>
                          handleMiscellaneousChange(
                            "residentialWork",
                            e.target.value,
                          )
                        }
                      />
                      <span className="text-sm text-gray-700">%</span>
                    </div>
                  </div>
                  <div>
                    <Label
                      htmlFor="commercial-work"
                      className="text-sm font-medium text-gray-700"
                    >
                      Commercial work
                    </Label>
                    <div className="flex items-center gap-2">
                      <Input
                        id="commercial-work"
                        className="w-20"
                        placeholder="0"
                        value={miscellaneousData.commercialWork}
                        onChange={(e) =>
                          handleMiscellaneousChange(
                            "commercialWork",
                            e.target.value,
                          )
                        }
                      />
                      <span className="text-sm text-gray-700">%</span>
                    </div>
                  </div>
                  <div>
                    <Label
                      htmlFor="max-height"
                      className="text-sm font-medium text-gray-700"
                    >
                      Maximum height exposure
                    </Label>
                    <div className="flex items-center gap-2">
                      <Input
                        id="max-height"
                        className="w-20"
                        placeholder="0"
                        value={miscellaneousData.maxHeight}
                        onChange={(e) =>
                          handleMiscellaneousChange("maxHeight", e.target.value)
                        }
                      />
                      <span className="text-sm text-gray-700">feet</span>
                    </div>
                  </div>
                  <div>
                    <Label
                      htmlFor="max-depth"
                      className="text-sm font-medium text-gray-700"
                    >
                      Maximum depth exposure
                    </Label>
                    <div className="flex items-center gap-2">
                      <Input
                        id="max-depth"
                        className="w-20"
                        placeholder="0"
                        value={miscellaneousData.maxDepth || ""}
                        onChange={(e) =>
                          handleMiscellaneousChange("maxDepth", e.target.value)
                        }
                      />
                      <span className="text-sm text-gray-700">feet</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Specialized Operations */}
              <div className="space-y-4">
                <h3 className="text-base font-semibold text-gray-800">
                  Does your company have any of the following operations:
                </h3>
                <div className="space-y-2 mb-4">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="mr-2"
                      checked={
                        miscellaneousData.specializedOperations.hasOperations
                          .yes
                      }
                      onChange={(e) =>
                        handleMiscellaneousChange("specializedOperations", {
                          ...miscellaneousData.specializedOperations,
                          hasOperations: {
                            yes: e.target.checked,
                            no: e.target.checked
                              ? false
                              : miscellaneousData.specializedOperations
                                  .hasOperations.no,
                          },
                        })
                      }
                    />
                    <span className="text-sm text-gray-700">Yes</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="mr-2"
                      checked={
                        miscellaneousData.specializedOperations.hasOperations.no
                      }
                      onChange={(e) =>
                        handleMiscellaneousChange("specializedOperations", {
                          ...miscellaneousData.specializedOperations,
                          hasOperations: {
                            no: e.target.checked,
                            yes: e.target.checked
                              ? false
                              : miscellaneousData.specializedOperations
                                  .hasOperations.yes,
                          },
                        })
                      }
                    />
                    <span className="text-sm text-gray-700">No</span>
                  </label>
                </div>
                <p className="text-sm font-medium text-gray-700 mb-3">
                  If yes, please check which operations apply:
                </p>
                <div className="grid grid-cols-1 gap-2 pl-4">
                  {[
                    {
                      key: "asbestosMining",
                      label: "Asbestos mining, installation, or removal",
                    },
                    {
                      key: "wreckingDemolition",
                      label: "Wrecking or demolition",
                    },
                    {
                      key: "caissonCofferDam",
                      label: "Caisson or coffer dam work",
                    },
                    {
                      key: "damDikeLock",
                      label: "Dam, dike, lock, or revetment construction",
                    },
                    {
                      key: "steepleChimney",
                      label: "Steeple, chimney shaft, or tower construction",
                    },
                    {
                      key: "bridgeConstruction",
                      label: "Bridge construction (metal or concrete)",
                    },
                    {
                      key: "scaffoldConstruction",
                      label:
                        "Scaffold construction, repair or removal 3+ stories in height",
                    },
                    {
                      key: "chemicalManufacturing",
                      label:
                        "Chemical manufacturing or fertilizer manufacturing",
                    },
                    {
                      key: "railroadOperations",
                      label: "Railroad operations or construction",
                    },
                    {
                      key: "nuclearProjects",
                      label: "Nuclear Regulatory Commission projects or work",
                    },
                    {
                      key: "offshoreWork",
                      label: "Off-shore or subaqueous work",
                    },
                    {
                      key: "sewerSubway",
                      label:
                        "Sewer, subway, or water main construction, shaft sinking or tunneling",
                    },
                    {
                      key: "undergroundMining",
                      label: "Underground mining, strip mining, or quarrying",
                    },
                    {
                      key: "firefightersPolice",
                      label:
                        "Firefighters, police officers, emergency rescue workers, ambulance services",
                    },
                    {
                      key: "loggingLumbering",
                      label:
                        "Logging or lumbering and lumber mills (except the transportation of lumber or logs.)",
                    },
                    {
                      key: "aircraftOperations",
                      label: "Aircraft flight or ground operations of any kind",
                    },
                    {
                      key: "explosives",
                      label:
                        "Explosives, caps, primers, detonators, ammunitions, fuses, arms, magnesium, ammonium nitrate, propellant charges, detonating devices, fireworks, nitroglycerine, celluloid, pyroxyin, or explosive substances intended for use as an explosive",
                    },
                    {
                      key: "oilGasOperators",
                      label:
                        "Oil or gas operators or contractor including well works, pipeline construction operations, rig and derrick work, onshore or offshore oil/gas drilling operations",
                    },
                    {
                      key: "naturalFuels",
                      label:
                        "Natural or artificial fuels, flammable liquids or flammable gases (does not include retail sales of gasoline or diesel, or wholesale or retail distribution of home heating oil)",
                    },
                    {
                      key: "maritimeFederal",
                      label: "Maritime or federal employment",
                    },
                    {
                      key: "amusementParks",
                      label:
                        "Amusement parks or devices, exhibitions including fireworks, carnivals or circuses, sports events and/or participants",
                    },
                  ].map((operation, index) => (
                    <label key={index} className="flex items-start">
                      <input
                        type="checkbox"
                        className="mr-2 mt-1 flex-shrink-0"
                        checked={
                          miscellaneousData.specializedOperations.operations[
                            operation.key
                          ]
                        }
                        onChange={(e) =>
                          handleMiscellaneousChange("specializedOperations", {
                            ...miscellaneousData.specializedOperations,
                            operations: {
                              ...miscellaneousData.specializedOperations
                                .operations,
                              [operation.key]: e.target.checked,
                            },
                          })
                        }
                      />
                      <span className="text-sm text-gray-700">
                        {operation.label}
                      </span>
                    </label>
                  ))}
                  <div className="mt-2">
                    <label className="flex items-start">
                      <input
                        type="checkbox"
                        className="mr-2 mt-1 flex-shrink-0"
                        checked={
                          miscellaneousData.specializedOperations.operations
                            .longHaulTrucking
                        }
                        onChange={(e) =>
                          handleMiscellaneousChange("specializedOperations", {
                            ...miscellaneousData.specializedOperations,
                            operations: {
                              ...miscellaneousData.specializedOperations
                                .operations,
                              longHaulTrucking: e.target.checked,
                            },
                          })
                        }
                      />
                      <div className="flex-1">
                        <span className="text-sm text-gray-700">
                          Long haul trucking exposure (over 200 miles). If yes,
                          how many miles?
                        </span>
                        <Input
                          className="mt-1 w-32"
                          placeholder="0"
                          value={
                            miscellaneousData.specializedOperations
                              .longHaulMiles
                          }
                          onChange={(e) =>
                            handleMiscellaneousChange("specializedOperations", {
                              ...miscellaneousData.specializedOperations,
                              longHaulMiles: e.target.value,
                            })
                          }
                        />
                      </div>
                    </label>
                  </div>
                </div>
              </div>

              {/* COVID-19 Questions */}
              <div className="space-y-6 border-t pt-6">
                <h3 className="text-lg font-semibold text-gray-800">
                  Additional questions regarding operations
                </h3>

                <div className="space-y-4">
                  <h4 className="text-base font-semibold text-gray-800">
                    Did your business temporarily close due to the Covid-19
                    pandemic?
                  </h4>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        className="mr-2"
                        checked={
                          miscellaneousData.covidQuestions.businessClosure.yes
                        }
                        onChange={(e) =>
                          handleMiscellaneousChange("covidQuestions", {
                            ...miscellaneousData.covidQuestions,
                            businessClosure: {
                              yes: e.target.checked,
                              no: e.target.checked
                                ? false
                                : miscellaneousData.covidQuestions
                                    .businessClosure.no,
                            },
                          })
                        }
                      />
                      <span className="text-sm text-gray-700">Yes</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        className="mr-2"
                        checked={
                          miscellaneousData.covidQuestions.businessClosure.no
                        }
                        onChange={(e) =>
                          handleMiscellaneousChange("covidQuestions", {
                            ...miscellaneousData.covidQuestions,
                            businessClosure: {
                              no: e.target.checked,
                              yes: e.target.checked
                                ? false
                                : miscellaneousData.covidQuestions
                                    .businessClosure.yes,
                            },
                          })
                        }
                      />
                      <span className="text-sm text-gray-700">No</span>
                    </label>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-base font-semibold text-gray-800">
                    Did your business operations change due to Covid-19 during
                    your policy period?
                  </h4>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        className="mr-2"
                        checked={
                          miscellaneousData.covidQuestions.operationsChange.yes
                        }
                        onChange={(e) =>
                          handleMiscellaneousChange("covidQuestions", {
                            ...miscellaneousData.covidQuestions,
                            operationsChange: {
                              yes: e.target.checked,
                              no: e.target.checked
                                ? false
                                : miscellaneousData.covidQuestions
                                    .operationsChange.no,
                            },
                          })
                        }
                      />
                      <span className="text-sm text-gray-700">Yes</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        className="mr-2"
                        checked={
                          miscellaneousData.covidQuestions.operationsChange.no
                        }
                        onChange={(e) =>
                          handleMiscellaneousChange("covidQuestions", {
                            ...miscellaneousData.covidQuestions,
                            operationsChange: {
                              no: e.target.checked,
                              yes: e.target.checked
                                ? false
                                : miscellaneousData.covidQuestions
                                    .operationsChange.yes,
                            },
                          })
                        }
                      />
                      <span className="text-sm text-gray-700">No</span>
                    </label>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-base font-semibold text-gray-800">
                    During the pandemic, were there any employees working from
                    home that are not normally remote employees?
                  </h4>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        className="mr-2"
                        checked={
                          miscellaneousData.covidQuestions.remoteEmployees.yes
                        }
                        onChange={(e) =>
                          handleMiscellaneousChange("covidQuestions", {
                            ...miscellaneousData.covidQuestions,
                            remoteEmployees: {
                              yes: e.target.checked,
                              no: e.target.checked
                                ? false
                                : miscellaneousData.covidQuestions
                                    .remoteEmployees.no,
                            },
                          })
                        }
                      />
                      <span className="text-sm text-gray-700">Yes</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        className="mr-2"
                        checked={
                          miscellaneousData.covidQuestions.remoteEmployees.no
                        }
                        onChange={(e) =>
                          handleMiscellaneousChange("covidQuestions", {
                            ...miscellaneousData.covidQuestions,
                            remoteEmployees: {
                              no: e.target.checked,
                              yes: e.target.checked
                                ? false
                                : miscellaneousData.covidQuestions
                                    .remoteEmployees.yes,
                            },
                          })
                        }
                      />
                      <span className="text-sm text-gray-700">No</span>
                    </label>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-base font-semibold text-gray-800">
                    During the pandemic, did you have any furloughed employees?
                  </h4>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        className="mr-2"
                        checked={
                          miscellaneousData.covidQuestions.furloughedEmployees
                            .yes
                        }
                        onChange={(e) =>
                          handleMiscellaneousChange("covidQuestions", {
                            ...miscellaneousData.covidQuestions,
                            furloughedEmployees: {
                              yes: e.target.checked,
                              no: e.target.checked
                                ? false
                                : miscellaneousData.covidQuestions
                                    .furloughedEmployees.no,
                            },
                          })
                        }
                      />
                      <span className="text-sm text-gray-700">Yes</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        className="mr-2"
                        checked={
                          miscellaneousData.covidQuestions.furloughedEmployees
                            .no
                        }
                        onChange={(e) =>
                          handleMiscellaneousChange("covidQuestions", {
                            ...miscellaneousData.covidQuestions,
                            furloughedEmployees: {
                              no: e.target.checked,
                              yes: e.target.checked
                                ? false
                                : miscellaneousData.covidQuestions
                                    .furloughedEmployees.yes,
                            },
                          })
                        }
                      />
                      <span className="text-sm text-gray-700">No</span>
                    </label>
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-blue-800">
                    If you answered yes to any of the Covid-related questions,
                    please attach documents with additional details including
                    lists of employees, dates of furlough or duty changes,
                    specific duties, and any other pertinent information related
                    to altered operations during the pandemic.
                  </p>
                </div>
              </div>

              {/* Agent Authorization */}
              <div className="space-y-4 border-t pt-6">
                <h4 className="text-base font-semibold text-gray-800">
                  Do you authorize release of the audit to your agent?
                </h4>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="mr-2"
                      checked={miscellaneousData.agentAuthorization.yes}
                      onChange={(e) =>
                        handleMiscellaneousChange("agentAuthorization", {
                          yes: e.target.checked,
                          no: e.target.checked
                            ? false
                            : miscellaneousData.agentAuthorization.no,
                        })
                      }
                    />
                    <span className="text-sm text-gray-700">Yes</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="mr-2"
                      checked={miscellaneousData.agentAuthorization.no}
                      onChange={(e) =>
                        handleMiscellaneousChange("agentAuthorization", {
                          no: e.target.checked,
                          yes: e.target.checked
                            ? false
                            : miscellaneousData.agentAuthorization.yes,
                        })
                      }
                    />
                    <span className="text-sm text-gray-700">No</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (
      activeTab === "Document Upload" &&
      activeSidebarItem === "Document Upload"
    ) {
      return (
        <div className="space-y-6">
          {/* Instructional Text */}
          <div className="border-l-4 border-blue-500 pl-4 mb-6">
            <p className="text-gray-600 mb-4">
              Below are files that are required to be uploaded to complete your
              audit.
            </p>
            <div className="space-y-1 text-gray-600">
              <div>
                <p>- Quarterly State and Federal payroll tax reports</p>
              </div>
              <div className="mt-1">
                <p>
                  - Individual Payroll and Overtime Records on a
                  Quarterly/Monthly/Weekly basis
                </p>
              </div>
              <div className="mt-1">
                <p>
                  - Cash Disbursements Journal, General Ledger or check stubs /
                  checkbook
                </p>
              </div>
              <div className="mt-1">
                <p>
                  - Amounts paid to subcontractors summarized for the audit
                  period (separating labor and materials)
                </p>
              </div>
              <div className="mt-1">
                <p>
                  - Certificates of Insurance for EACH Subcontractor (Covering
                  Your Entire Policy Period)
                </p>
              </div>
              <div className="mt-1">
                <p>
                  - Sales or Receipts Journal, Sales Tax reports or other
                  receipts records
                </p>
              </div>
              <div className="mt-1">
                <p>- Copy of most recent Business Tax Return / Forms</p>
              </div>
              <div className="mt-1">
                <p>- Profit & Loss Statement / Income Statement</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-gray-800">Uploading Files</h4>
            <p className="text-gray-600">
              To upload supporting documentation, please click the "Upload
              files" button, and after the upload is complete, you will see the
              uploaded file appear in the grid below. Note: You may upload one
              file at a time (do not exceed a file size of 7mb for a single file
              or a total of 12 files uploaded).
            </p>
            <p className="text-gray-600">
              If you need to exceed the listed file size limits or file total
              limits, please contact us to arrange for a secure upload link.
            </p>
            <p className="text-gray-600">
              Acceptable file types include: .PDF, .XLS, .XLSX, .DOC, .DOCX,
              .TIFF, .JPG, .PNG, .TXT
            </p>

            <div className="space-y-4">
              <div>
                <input
                  type="file"
                  id="file-upload"
                  className="hidden"
                  onChange={handleFileUpload}
                  multiple
                  accept=".pdf,.xls,.xlsx,.doc,.docx,.tiff,.jpg,.png,.txt"
                />

                {/* Drag and Drop Area */}
                <div
                  className="border-2 border-dashed border-blue-300 rounded-lg p-8 text-center bg-blue-50 cursor-pointer hover:bg-blue-100 transition"
                  onDragOver={(e) => {
                    e.preventDefault();
                    e.currentTarget.classList.add("bg-blue-100");
                  }}
                  onDragLeave={(e) => {
                    e.currentTarget.classList.remove("bg-blue-100");
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    e.currentTarget.classList.remove("bg-blue-100");
                    const files = e.dataTransfer.files;
                    if (files.length > 0) {
                      const event = {
                        target: { files }
                      } as any;
                      handleFileUpload(event);
                    }
                  }}
                  onClick={() =>
                    document.getElementById("file-upload")?.click()
                  }
                >
                  <div className="flex flex-col items-center justify-center">
                    <svg
                      className="h-12 w-12 text-blue-500 mb-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10"
                      />
                    </svg>
                    <p className="text-base font-medium text-gray-700 mb-1">
                      Drag & Drop files here
                    </p>
                    <p className="text-sm text-gray-500 mb-4">or click to browse</p>

                    <Button
                      onClick={(e) => {
                        e.stopPropagation();
                        document.getElementById("file-upload")?.click();
                      }}
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      Browse Files
                    </Button>
                  </div>
                </div>

                {/* Supported Formats and File Limits */}
                <div className="mt-4 text-sm text-gray-600 text-center">
                  <p>Supported formats: PDF, XLS, XLSX, DOC, DOCX, TIFF, JPG, PNG, TXT</p>
                  <p>Maximum file size: 10MB per file | Maximum total size: 30MB | Maximum files: 12</p>
                </div>
              </div>

              {/* Selected Files Display */}
              {selectedFiles.length > 0 && (
                <div className="space-y-4">
                  <h5 className="font-medium text-gray-800">Selected Files:</h5>
                  <div className="space-y-2">
                    {selectedFiles.map((file, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                      >
                        <div className="flex items-center space-x-3">
                          <Upload className="h-4 w-4 text-gray-500" />
                          <span className="text-sm font-medium">
                            {file.name}
                          </span>
                          <span className="text-xs text-gray-500">
                            ({formatFileSize(file.size)})
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Batch Action Buttons */}
                  <div className="flex space-x-3">
                    <Button
                      onClick={handleUploadAll}
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      Upload All
                    </Button>
                    <Button
                      onClick={handleCancelAll}
                      variant="outline"
                      className="border-gray-300 text-gray-700 hover:bg-gray-50"
                    >
                      <X className="h-4 w-4 mr-2" />
                      Cancel All
                    </Button>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <p className="text-gray-600">
                  Below are the already uploaded files. You may click to view or
                  delete uploaded files.
                </p>

                <div className="border rounded-lg overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[700px]">
                      <thead className="bg-gray-100">
                        <tr>
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                            Action
                          </th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                            File Name
                          </th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                            File Type
                          </th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                            File Size
                          </th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                            Document Type
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {uploadedFiles.length === 0 ? (
                          <tr>
                            <td
                              colSpan={5}
                              className="px-4 py-8 text-center text-gray-500"
                            >
                              No files uploaded yet
                            </td>
                          </tr>
                        ) : (
                          uploadedFiles.map((file, index) => (
                            <tr key={index} className="border-t">
                              <td className="px-4 py-3">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => deleteFile(index)}
                                  className="text-red-600 hover:text-red-800 p-2"
                                  title="Delete File"
                                >
                                  <svg
                                    className="h-4 w-4"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                    />
                                  </svg>
                                </Button>
                              </td>
                              <td className="px-4 py-3 text-sm break-words">
                                {file.name}
                              </td>
                              <td className="px-4 py-3 text-sm">{file.type}</td>
                              <td className="px-4 py-3 text-sm">
                                {file.size ? (file.size / (1024 * 1024)).toFixed(2) + " MB" : "N/A"}
                              </td>
                              <td className="px-4 py-3">
                                <select
                                  value={file.documentType || ""}
                                  onChange={(e) => {
                                    const updatedFiles = [...uploadedFiles];
                                    updatedFiles[index].documentType = e.target.value;
                                    setUploadedFiles(updatedFiles);
                                  }}
                                  className="w-full p-2 text-sm border border-gray-300 rounded-md focus:border-blue-500 focus:ring-blue-500"
                                >
                                  <option value="">Select document type</option>
                                  <option value="quarterly-payroll">Quarterly State and Federal payroll tax reports</option>
                                  <option value="payroll-records">Individual Payroll and Overtime Records</option>
                                  <option value="cash-journal">Cash Disbursements Journal</option>
                                  <option value="subcontractors-amounts">Amounts paid to subcontractors</option>
                                  <option value="insurance-certificates">Certificates of Insurance for Subcontractors</option>
                                  <option value="sales-journal">Sales or Receipts Journal</option>
                                  <option value="tax-returns">Business Tax Return Forms</option>
                                  <option value="profit-loss">Profit/Loss Statement</option>
                                </select>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (activeTab === "Payroll") {
      switch (activeSidebarItem) {
        case "Principal Payroll Information":
          return (
            <div className="space-y-4 mb-6">
              <div className="border-l-4 border-blue-500 pl-4 mb-6 pr-4">
                <p className="text-gray-600 mb-4">
                  Please list all Officers/Members/Partners/Owners separately,
                  filling out all columns in the grid below. This will include
                  applicable titles: President, Vice President, Secretary,
                  Treasurer, Member, Partner or Owner, as well as trust name,
                  class code description, and exact duties, days active, gross
                  payroll (Please enter whole dollars only). If the person was
                  active in the business during the policy period and percentage
                  of ownership.
                </p>
                <p className="text-gray-600 mb-4">
                  Note: The days active will only be less than the policy period
                  if someone became an officer or left the company during the
                  policy period.
                </p>
                <p className="text-gray-600">
                  If you need to add or remove a location please{" "}
                  <span className="text-blue-600 underline cursor-pointer">
                    Click here
                  </span>
                  .
                </p>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <div
                  className="overflow-x-auto scrollbar-thin scrollbar-track-gray-100 scrollbar-thumb-gray-300"
                  style={{ scrollbarWidth: "thin" }}
                >
                  <table className="w-full min-w-[1400px]">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[140px]">
                          Title
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[150px]">
                          Name
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[180px]">
                          Location
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[200px]">
                          Code Description
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[150px]">
                          Exact Duties
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[120px]">
                          Gross Payroll
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[100px]">
                          Included
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[120px]">
                          Days Active
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 min-w-[100px]">
                          % Owner
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {principalPayrollRows.map((row) => (
                        <tr key={row.id} className="border-t">
                          <td className="px-4 py-2 border-r">
                            <select
                              className="w-full p-1 border rounded text-sm"
                              value={row.title || ""}
                              onChange={(e) =>
                                handlePrincipalRowChange(
                                  row.id,
                                  "title",
                                  e.target.value,
                                )
                              }
                            >
                              <option value="">Select...</option>
                              <option value="owner-partner">
                                Owner/Partner
                              </option>
                              <option value="llc-member">LLC Member</option>
                              <option value="corp-president">
                                Corp – President
                              </option>
                              <option value="corp-vice-president">
                                Corp – Vice President
                              </option>
                              <option value="corp-secretary">
                                Corp – Secretary
                              </option>
                              <option value="corp-treasurer">
                                Corp – Treasurer
                              </option>
                              <option value="corp-chairman">
                                Corp – Chairman
                              </option>
                            </select>
                          </td>
                          <td className="px-4 py-2 border-r">
                            <Input
                              type="text"
                              className="text-sm w-full"
                              value={row.name || ""}
                              onChange={(e) =>
                                handlePrincipalRowChange(
                                  row.id,
                                  "name",
                                  e.target.value,
                                )
                              }
                              placeholder="Enter name"
                            />
                          </td>
                          <td className="px-4 py-2 border-r">
                            <select
                              className="w-full p-1 border rounded text-sm"
                              value={row.location || ""}
                              onChange={(e) =>
                                handlePrincipalRowChange(
                                  row.id,
                                  "location",
                                  e.target.value,
                                )
                              }
                            >
                              <option value="">Select...</option>
                              <option value="123-main">
                                123 Main St, 00123, NJ
                              </option>
                              <option value="456-main">
                                456 Main St, 00123, NJ
                              </option>
                              <option value="789-main">
                                789 Main St, 00123, NJ
                              </option>
                              <option value="102-main">
                                102 Main St, 00123, NJ
                              </option>
                            </select>
                          </td>
                          <td className="px-4 py-2 border-r">
                            <select
                              className="w-full p-1 border rounded text-sm"
                              value={row.codeDescription || ""}
                              onChange={(e) =>
                                handlePrincipalRowChange(
                                  row.id,
                                  "codeDescription",
                                  e.target.value,
                                )
                              }
                            >
                              <option value="">Select...</option>
                              <option value="5403">
                                5403 �� Carpentry �� NOC
                              </option>
                              <option value="5645">
                                5645 – Carpentry – Residential Construction
                              </option>
                              <option value="5474">
                                5474 – Painting ��� Interior/Exterior
                              </option>
                              <option value="5537">
                                5537 – HVAC Installation and Repair
                              </option>
                              <option value="5221">
                                5221 ����� Concrete Work
                              </option>
                              <option value="5551">
                                5551 – Roofing – All Kinds
                              </option>
                              <option value="5190">
                                5190 – Electrical Wiring – NOC
                              </option>
                              <option value="5102">
                                5102 �� Door/Window Installation
                              </option>
                              <option value="9015">
                                9015 – Janitorial Services – Commercial
                              </option>
                              <option value="6217">
                                6217 – Excavation ���� NOC
                              </option>
                              <option value="5183">
                                5183 – Plumbing – NOC
                              </option>
                              <option value="6005">
                                6005 ��� Fence Erection
                              </option>
                              <option value="8116">
                                8116 – Equipment Installation – Industrial or
                                Commercial
                              </option>
                              <option value="0000">0000 – Other</option>
                            </select>
                          </td>
                          <td className="px-4 py-2 border-r">
                            <Input
                              type="text"
                              className="text-sm w-full"
                              value={row.exactDuties || ""}
                              onChange={(e) =>
                                handlePrincipalRowChange(
                                  row.id,
                                  "exactDuties",
                                  e.target.value,
                                )
                              }
                              placeholder="Enter duties"
                            />
                          </td>
                          <td className="px-4 py-2 border-r">
                            <Input
                              type="number"
                              className="text-sm w-full"
                              value={row.grossPayroll || "0"}
                              onChange={(e) => {
                                const value = e.target.value;
                                if (value === "" || (parseInt(value) >= 0 && parseInt(value) <= 100000000)) {
                                  handlePrincipalRowChange(
                                    row.id,
                                    "grossPayroll",
                                    value,
                                  )
                                }
                              }}
                              placeholder="0"
                              min="0"
                              max="100000000"
                              step="1"
                            />
                          </td>
                          <td className="px-4 py-2 border-r">
                            <select
                              className="w-full p-1 border rounded text-sm"
                              value={row.included || ""}
                              onChange={(e) =>
                                handlePrincipalRowChange(
                                  row.id,
                                  "included",
                                  e.target.value,
                                )
                              }
                            >
                              <option value="">Select...</option>
                              <option value="yes">Yes</option>
                              <option value="no">No</option>
                            </select>
                          </td>
                          <td className="px-4 py-2 border-r">
                            <select
                              className="w-full p-1 border rounded text-sm"
                              value={row.daysActive || ""}
                              onChange={(e) =>
                                handlePrincipalRowChange(
                                  row.id,
                                  "daysActive",
                                  e.target.value,
                                )
                              }
                            >
                              <option value="">Select...</option>
                              <option value="0">0</option>
                              <option value="30">30</option>
                              <option value="60">60</option>
                              <option value="90">90</option>
                              <option value="120">120</option>
                              <option value="150">150</option>
                              <option value="180">180</option>
                              <option value="210">210</option>
                              <option value="240">240</option>
                              <option value="270">270</option>
                              <option value="300">300</option>
                              <option value="330">330</option>
                              <option value="365">365</option>
                            </select>
                          </td>
                          <td className="px-4 py-2">
                            <select
                              className="w-full p-1 border rounded text-sm"
                              value={row.percentOwner || ""}
                              onChange={(e) =>
                                handlePrincipalRowChange(
                                  row.id,
                                  "percentOwner",
                                  e.target.value,
                                )
                              }
                            >
                              <option value="">Select...</option>
                              <option value="0">0%</option>
                              <option value="5">5%</option>
                              <option value="10">10%</option>
                              <option value="15">15%</option>
                              <option value="20">20%</option>
                              <option value="25">25%</option>
                              <option value="30">30%</option>
                              <option value="40">40%</option>
                              <option value="50">50%</option>
                              <option value="60">60%</option>
                              <option value="75">75%</option>
                              <option value="100">100%</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          );

        case "Employee Payroll Information":
          return (
            <div className="space-y-4 mb-6">
              <div className="border-l-4 border-blue-500 pl-4 mb-6 pr-4">
                <p className="text-gray-600 mb-4">
                  Please list gross payroll figures (Please enter whole dollars
                  only) for employees in your organization. Include any employee
                  that received pay from your company during the policy period.
                  This includes employees that have left your company but were
                  paid during the policy period. Any pre-tax items such as
                  health insurance, dental insurance, Aflac, etc. are considered
                  payroll. **It is not necessary to list employees by location
                  (if more than one location) unless you have employees in more
                  than one state.
                </p>
                <p className="text-gray-600 mb-4">
                  NOTE: If you have more than 10 employees, please summarize the
                  payroll by job function in lieu of listing employees
                  individually. You will have the opportunity to upload detailed
                  payroll information showing the employees individually prior
                  to completing your audit.
                </p>
                <p className="text-gray-600 mb-4">
                  List all regular and 1099 employee payroll below. Do not put
                  1099 payroll under Subcontractors.
                </p>
                <p className="text-gray-600 mb-4">
                  If you need to add or remove a location please{" "}
                  <span className="text-blue-600 underline cursor-pointer">
                    Click here
                  </span>
                  .
                </p>

                {/* Radio Button Questions */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-4">
                    <span className="text-gray-700 min-w-0 flex-shrink-0">
                      Do you have overtime payroll?
                    </span>
                    <div className="flex items-center gap-4">
                      <label className="flex items-center gap-1">
                        <input
                          type="radio"
                          name="overtime"
                          value="yes"
                          checked={employeePayrollQuestions.overtime === "yes"}
                          onChange={(e) =>
                            handleEmployeeQuestionChange(
                              "overtime",
                              e.target.value,
                            )
                          }
                          className="text-blue-600"
                        />
                        <span className="text-sm">Yes</span>
                      </label>
                      <label className="flex items-center gap-1">
                        <input
                          type="radio"
                          name="overtime"
                          value="no"
                          checked={employeePayrollQuestions.overtime === "no"}
                          onChange={(e) =>
                            handleEmployeeQuestionChange(
                              "overtime",
                              e.target.value,
                            )
                          }
                          className="text-blue-600"
                        />
                        <span className="text-sm">No</span>
                      </label>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-gray-700 min-w-0 flex-shrink-0">
                      Do you have double time payroll?
                    </span>
                    <div className="flex items-center gap-4">
                      <label className="flex items-center gap-1">
                        <input
                          type="radio"
                          name="doubletime"
                          value="yes"
                          checked={
                            employeePayrollQuestions.doubletime === "yes"
                          }
                          onChange={(e) =>
                            handleEmployeeQuestionChange(
                              "doubletime",
                              e.target.value,
                            )
                          }
                          className="text-blue-600"
                        />
                        <span className="text-sm">Yes</span>
                      </label>
                      <label className="flex items-center gap-1">
                        <input
                          type="radio"
                          name="doubletime"
                          value="no"
                          checked={employeePayrollQuestions.doubletime === "no"}
                          onChange={(e) =>
                            handleEmployeeQuestionChange(
                              "doubletime",
                              e.target.value,
                            )
                          }
                          className="text-blue-600"
                        />
                        <span className="text-sm">No</span>
                      </label>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-gray-700 min-w-0 flex-shrink-0">
                      Do you have tips payroll?
                    </span>
                    <div className="flex items-center gap-4">
                      <label className="flex items-center gap-1">
                        <input
                          type="radio"
                          name="tips"
                          value="yes"
                          checked={employeePayrollQuestions.tips === "yes"}
                          onChange={(e) =>
                            handleEmployeeQuestionChange("tips", e.target.value)
                          }
                          className="text-blue-600"
                        />
                        <span className="text-sm">Yes</span>
                      </label>
                      <label className="flex items-center gap-1">
                        <input
                          type="radio"
                          name="tips"
                          value="no"
                          checked={employeePayrollQuestions.tips === "no"}
                          onChange={(e) =>
                            handleEmployeeQuestionChange("tips", e.target.value)
                          }
                          className="text-blue-600"
                        />
                        <span className="text-sm">No</span>
                      </label>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-gray-700 min-w-0 flex-shrink-0">
                      Do you have severance payroll?
                    </span>
                    <div className="flex items-center gap-4">
                      <label className="flex items-center gap-1">
                        <input
                          type="radio"
                          name="severance"
                          value="yes"
                          checked={employeePayrollQuestions.severance === "yes"}
                          onChange={(e) =>
                            handleEmployeeQuestionChange(
                              "severance",
                              e.target.value,
                            )
                          }
                          className="text-blue-600"
                        />
                        <span className="text-sm">Yes</span>
                      </label>
                      <label className="flex items-center gap-1">
                        <input
                          type="radio"
                          name="severance"
                          value="no"
                          checked={employeePayrollQuestions.severance === "no"}
                          onChange={(e) =>
                            handleEmployeeQuestionChange(
                              "severance",
                              e.target.value,
                            )
                          }
                          className="text-blue-600"
                        />
                        <span className="text-sm">No</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Data Entry Grid */}
              <div className="border rounded-lg overflow-hidden">
                <div
                  className="overflow-x-auto scrollbar-thin scrollbar-track-gray-100 scrollbar-thumb-gray-300"
                  style={{ scrollbarWidth: "thin" }}
                >
                  <table className="w-full min-w-[1100px]">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[150px]">
                          Name
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[180px]">
                          Location
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[200px]">
                          Code Description
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[150px]">
                          Exact Duties
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[120px]">
                          Gross Payroll
                        </th>
                        {employeePayrollQuestions.overtime === "yes" && (
                          <th
                            className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[100px]"
                            title="Overtime paid to Employee or to Employee Group"
                          >
                            Overtime
                          </th>
                        )}
                        {employeePayrollQuestions.doubletime === "yes" && (
                          <th
                            className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[100px]"
                            title="Doubletime paid to Employee or to Employee Group"
                          >
                            Doubletime
                          </th>
                        )}
                        {employeePayrollQuestions.tips === "yes" && (
                          <th
                            className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[100px]"
                            title="Tips paid to Employee or to Employee Group"
                          >
                            Tips
                          </th>
                        )}
                        {employeePayrollQuestions.severance === "yes" && (
                          <th
                            className="px-4 py-3 text-left text-sm font-medium text-gray-700 min-w-[120px]"
                            title="Severance paid to Employee or to Employee Group"
                          >
                            Severance Pay
                          </th>
                        )}
                      </tr>
                    </thead>
                    <tbody>
                      {employeePayrollRows.map((row) => (
                        <tr key={row.id} className="border-t">
                          <td className="px-4 py-2 border-r">
                            <Input
                              type="text"
                              className="text-sm w-full"
                              value={row.name || ""}
                              onChange={(e) =>
                                handleEmployeeRowChange(
                                  row.id,
                                  "name",
                                  e.target.value,
                                )
                              }
                              placeholder="Enter name"
                            />
                          </td>
                          <td className="px-4 py-2 border-r">
                            <select
                              className="w-full p-1 border rounded text-sm"
                              value={row.location || ""}
                              onChange={(e) =>
                                handleEmployeeRowChange(
                                  row.id,
                                  "location",
                                  e.target.value,
                                )
                              }
                            >
                              <option value="">Select...</option>
                              <option value="123-main">
                                123 Main St, 00123, NJ
                              </option>
                              <option value="456-main">
                                456 Main St, 00123, NJ
                              </option>
                              <option value="789-main">
                                789 Main St, 00123, NJ
                              </option>
                              <option value="102-main">
                                102 Main St, 00123, NJ
                              </option>
                            </select>
                          </td>
                          <td className="px-4 py-2 border-r">
                            <select
                              className="w-full p-1 border rounded text-sm"
                              value={row.codeDescription || ""}
                              onChange={(e) =>
                                handleEmployeeRowChange(
                                  row.id,
                                  "codeDescription",
                                  e.target.value,
                                )
                              }
                            >
                              <option value="">Select...</option>
                              <option value="5403">
                                5403 – Carpentry – NOC
                              </option>
                              <option value="5645">
                                5645 ��� Carpentry – Residential Construction
                              </option>
                              <option value="5474">
                                5474 – Painting – Interior/Exterior
                              </option>
                              <option value="5537">
                                5537 – HVAC Installation and Repair
                              </option>
                              <option value="5221">5221 – Concrete Work</option>
                              <option value="5551">
                                5551 – Roofing ��� All Kinds
                              </option>
                              <option value="5190">
                                5190 �� Electrical Wiring ��� NOC
                              </option>
                              <option value="5102">
                                5102 �� Door/Window Installation
                              </option>
                              <option value="9015">
                                9015 – Janitorial Services – Commercial
                              </option>
                              <option value="6217">
                                6217 – Excavation – NOC
                              </option>
                              <option value="5183">
                                5183 – Plumbing – NOC
                              </option>
                              <option value="6005">
                                6005 – Fence Erection
                              </option>
                              <option value="8116">
                                8116 – Equipment Installation – Industrial or
                                Commercial
                              </option>
                              <option value="0000">0000 ��� Other</option>
                            </select>
                          </td>
                          <td className="px-4 py-2 border-r">
                            <Input
                              type="text"
                              className="text-sm w-full"
                              value={row.exactDuties || ""}
                              onChange={(e) =>
                                handleEmployeeRowChange(
                                  row.id,
                                  "exactDuties",
                                  e.target.value,
                                )
                              }
                              placeholder="Enter duties"
                            />
                          </td>
                          <td className="px-4 py-2 border-r">
                            <Input
                              type="number"
                              className="text-sm w-full"
                              value={row.grossPayroll || "0"}
                              onChange={(e) => {
                                const value = e.target.value;
                                if (value === "" || (parseInt(value) >= 0 && parseInt(value) <= 100000000)) {
                                  handleEmployeeRowChange(
                                    row.id,
                                    "grossPayroll",
                                    value,
                                  )
                                }
                              }}
                              placeholder="0"
                              min="0"
                              max="100000000"
                              step="1"
                            />
                          </td>
                          {employeePayrollQuestions.overtime === "yes" && (
                            <td className="px-4 py-2 border-r">
                              <Input
                                type="number"
                                className="text-sm w-full"
                                value={row.overtime || ""}
                                onChange={(e) =>
                                  handleEmployeeRowChange(
                                    row.id,
                                    "overtime",
                                    e.target.value,
                                  )
                                }
                                placeholder="0"
                                title="Overtime paid to Employee or to Employee Group"
                              />
                            </td>
                          )}
                          {employeePayrollQuestions.doubletime === "yes" && (
                            <td className="px-4 py-2 border-r">
                              <Input
                                type="number"
                                className="text-sm w-full"
                                value={row.doubletime || ""}
                                onChange={(e) =>
                                  handleEmployeeRowChange(
                                    row.id,
                                    "doubletime",
                                    e.target.value,
                                  )
                                }
                                placeholder="0"
                                title="Doubletime paid to Employee or to Employee Group"
                              />
                            </td>
                          )}
                          {employeePayrollQuestions.tips === "yes" && (
                            <td className="px-4 py-2 border-r">
                              <Input
                                type="number"
                                className="text-sm w-full"
                                value={row.tips || ""}
                                onChange={(e) =>
                                  handleEmployeeRowChange(
                                    row.id,
                                    "tips",
                                    e.target.value,
                                  )
                                }
                                placeholder="0"
                                title="Tips paid to Employee or to Employee Group"
                              />
                            </td>
                          )}
                          {employeePayrollQuestions.severance === "yes" && (
                            <td className="px-4 py-2">
                              <Input
                                type="number"
                                className="text-sm w-full"
                                value={row.severance || ""}
                                onChange={(e) =>
                                  handleEmployeeRowChange(
                                    row.id,
                                    "severance",
                                    e.target.value,
                                  )
                                }
                                placeholder="0"
                                title="Severance paid to Employee or to Employee Group"
                              />
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          );

        case "Verification":
          return (
            <div className="space-y-4 mb-6">
              <div className="border-l-4 border-blue-500 pl-4 mb-6">
                <p className="text-gray-600">
                  Please fill in gross payroll figures for all columns listed
                  below.
                </p>
              </div>

              <div className="space-y-4">
                <p className="text-gray-700 font-bold">
                  Please select one of the below documents you used as
                  verification of your Payroll Information.
                </p>

                <select
                  className="w-full mt-1 p-2 border rounded"
                  value={payrollVerificationDocument}
                  onChange={(e) =>
                    setPayrollVerificationDocument(e.target.value)
                  }
                >
                  <option value="">Select...</option>
                  <option value="quarterly-tax-reports">
                    - Quarterly State and Federal payroll tax reports
                  </option>
                  <option value="individual-payroll-records">
                    - Individual Payroll and Overtime Records on a
                    Quarterly/Monthly/Weekly basis
                  </option>
                  <option value="cash-disbursements">
                    - Cash Disbursements Journal, General Ledger or check stubs
                    / checkbook
                  </option>
                  <option value="subcontractor-amounts">
                    - Amounts paid to subcontractors summarized for the audit
                    period (separating labor and materials)
                  </option>
                  <option value="insurance-certificates">
                    - Certificates of Insurance for EACH Subcontractor (Covering
                    Your Entire Policy Period)
                  </option>
                  <option value="sales-receipts">
                    - Sales or Receipts Journal, Sales Tax reports or other
                    receipts records
                  </option>
                  <option value="tax-returns">
                    - Copy of most recent Business Tax Return / Forms
                  </option>
                  <option value="profit-loss">
                    - Profit & Loss Statement / Income Statement
                  </option>
                </select>

                <div className="mt-6">
                  <p className="text-gray-700 font-bold mb-4">
                    Payroll:{" "}
                    {formatPayrollNumber(
                      calculateAutoPayrollTotal().toString(),
                    )}{" "}
                    Total
                  </p>

                  <div className="border rounded-lg overflow-hidden">
                    <div
                      className="overflow-x-auto scrollbar-thin scrollbar-track-gray-100 scrollbar-thumb-gray-300"
                      style={{ scrollbarWidth: "thin" }}
                    >
                      <table className="w-full min-w-[1200px]">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[120px]">
                              Mar 10 – 31 '23
                            </th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[100px]">
                              Q2 '23
                            </th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[100px]">
                              Q3 '23
                            </th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[100px]">
                              Q4 '23
                            </th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[100px]">
                              Jan '24
                            </th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[100px]">
                              Feb '24
                            </th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[120px]">
                              Mar 1 – 10 '24
                            </th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[120px]">
                              Verification Total
                            </th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[120px]">
                              Payroll Total
                            </th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 min-w-[100px]">
                              Difference
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-t">
                            <td className="px-4 py-2 border-r">
                              <Input
                                type="number"
                                className="text-sm w-full"
                                value={payrollPeriods.mar10_31_23 || "0"}
                                onChange={(e) => {
                                  const value = e.target.value;
                                  if (value === "" || (parseInt(value) >= 0 && parseInt(value) <= 100000000)) {
                                    handlePeriodChange(
                                      "mar10_31_23",
                                      value,
                                    )
                                  }
                                }}
                                placeholder="0"
                                min="0"
                                max="100000000"
                                step="1"
                              />
                            </td>
                            <td className="px-4 py-2 border-r">
                              <Input
                                type="number"
                                className="text-sm w-full"
                                value={payrollPeriods.q2_23 || "0"}
                                onChange={(e) => {
                                  const value = e.target.value;
                                  if (value === "" || (parseInt(value) >= 0 && parseInt(value) <= 100000000)) {
                                    handlePeriodChange("q2_23", value)
                                  }
                                }}
                                placeholder="0"
                                min="0"
                                max="100000000"
                                step="1"
                              />
                            </td>
                            <td className="px-4 py-2 border-r">
                              <Input
                                type="number"
                                className="text-sm w-full"
                                value={payrollPeriods.q3_23 || "0"}
                                onChange={(e) => {
                                  const value = e.target.value;
                                  if (value === "" || (parseInt(value) >= 0 && parseInt(value) <= 100000000)) {
                                    handlePeriodChange("q3_23", value)
                                  }
                                }}
                                placeholder="0"
                                min="0"
                                max="100000000"
                                step="1"
                              />
                            </td>
                            <td className="px-4 py-2 border-r">
                              <Input
                                type="number"
                                className="text-sm w-full"
                                value={payrollPeriods.q4_23 || "0"}
                                onChange={(e) => {
                                  const value = e.target.value;
                                  if (value === "" || (parseInt(value) >= 0 && parseInt(value) <= 100000000)) {
                                    handlePeriodChange("q4_23", value)
                                  }
                                }}
                                placeholder="0"
                                min="0"
                                max="100000000"
                                step="1"
                              />
                            </td>
                            <td className="px-4 py-2 border-r">
                              <Input
                                type="number"
                                className="text-sm w-full"
                                value={payrollPeriods.jan_24 || "0"}
                                onChange={(e) => {
                                  const value = e.target.value;
                                  if (value === "" || (parseInt(value) >= 0 && parseInt(value) <= 100000000)) {
                                    handlePeriodChange("jan_24", value)
                                  }
                                }}
                                placeholder="0"
                                min="0"
                                max="100000000"
                                step="1"
                              />
                            </td>
                            <td className="px-4 py-2 border-r">
                              <Input
                                type="number"
                                className="text-sm w-full"
                                value={payrollPeriods.feb_24 || "0"}
                                onChange={(e) => {
                                  const value = e.target.value;
                                  if (value === "" || (parseInt(value) >= 0 && parseInt(value) <= 100000000)) {
                                    handlePeriodChange("feb_24", value)
                                  }
                                }}
                                placeholder="0"
                                min="0"
                                max="100000000"
                                step="1"
                              />
                            </td>
                            <td className="px-4 py-2 border-r">
                              <Input
                                type="number"
                                className="text-sm w-full"
                                value={payrollPeriods.mar1_10_24 || "0"}
                                onChange={(e) => {
                                  const value = e.target.value;
                                  if (value === "" || (parseInt(value) >= 0 && parseInt(value) <= 100000000)) {
                                    handlePeriodChange(
                                      "mar1_10_24",
                                      value,
                                    )
                                  }
                                }}
                                placeholder="0"
                                min="0"
                                max="100000000"
                                step="1"
                              />
                            </td>
                            <td className="px-4 py-2 border-r">
                              <Input
                                type="number"
                                className="text-sm w-full bg-gray-50"
                                value={calculateAutoVerificationTotal()}
                                readOnly
                                placeholder="0"
                              />
                            </td>
                            <td className="px-4 py-2 border-r">
                              <Input
                                type="number"
                                className="text-sm w-full bg-gray-50"
                                value={calculateAutoPayrollTotal()}
                                readOnly
                              />
                            </td>
                            <td className="px-4 py-2">
                              <Input
                                type="number"
                                className="text-sm w-full bg-gray-50"
                                value={calculatePayrollDifference()}
                                readOnly
                              />
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Warning Message and Override Section */}
                  {shouldShowWarning() && (
                    <div className="mt-6 p-6 bg-red-50 border border-red-200 rounded-lg space-y-4">
                      <div className="flex items-start gap-3">
                        <TriangleAlert className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <p className="text-sm text-gray-700">
                            <span className="text-red-600 font-medium">
                              Warning:
                            </span>{" "}
                            <span className="text-red-700">
                              Your Payroll verification amount differs from your
                              reported Payroll totals. If you are not able to
                              correct the difference, then please provide an
                              explanation for the difference in the box below
                              and click 'Override' to continue.
                            </span>
                          </p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <textarea
                          className="w-full p-3 border border-gray-300 rounded-md resize-none bg-white min-h-[80px]"
                          placeholder="Enter explanation for the payroll difference..."
                          value={payrollExplanation}
                          onChange={(e) => {
                            setPayrollExplanation(e.target.value);
                            setShowOverrideValidation(false);
                          }}
                        />
                        {showOverrideValidation && (
                          <p className="text-red-600 text-sm mt-2">
                            Please provide an explanation for the payroll
                            difference before proceeding.
                          </p>
                        )}
                      </div>

                      <button
                        className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-md font-medium"
                        onClick={handlePayrollOverride}
                      >
                        Override
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
      }
    }

    if (activeTab === "Subcontractors") {
      switch (activeSidebarItem) {
        case "Insured Subcontractors":
          return (
            <div className="space-y-4 mb-6">
              <div className="border-l-4 border-blue-500 pl-4 mb-6 pr-4">
                <p className="text-gray-600 mb-4">
                  Please list the total amount paid to each person or company
                  that performed work on a contract basis as a Subcontractor,
                  Contract Laborer and/or Independent Contractor and not as an
                  employee of your company. Please provide the business or
                  individual's name, amount paid, type of work performed, and
                  the state in which the work was performed for each. If any
                  Subcontractor has a Certificate of Insurance, please list by
                  whom they are insured, their policy #, the effective and
                  expiration dates of coverage and policy limits.
                </p>
                <p className="text-gray-600 mb-4">
                  **Please note that if you have more than 5 insured
                  subcontractors, you may enter the business or individual's
                  name, amount paid, describe the work performed and the state
                  in which the work took place for each subcontractor
                  separately, but please attach copies of the certificate of
                  insurance in the "Supporting Documents" tab in lieu of listing
                  all of the policy details on this screen.
                </p>
                <p className="text-red-600 mb-4">
                  Do not enter '1099 employees' in this section, include those
                  in Employee Payroll amounts.
                </p>
              </div>

              {/* Data Entry Grid */}
              <div className="border rounded-lg overflow-hidden">
                <div
                  className="overflow-x-auto scrollbar-thin scrollbar-track-gray-100 scrollbar-thumb-gray-300"
                  style={{ scrollbarWidth: "thin" }}
                >
                  <table className="w-full min-w-[1600px]">
                    <thead className="bg-gray-50">
                      <tr>
                        <th
                          className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[150px]"
                          title="Business Name of Subcontractor"
                        >
                          Business Name
                        </th>
                        <th
                          className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[120px]"
                          title="Total amount of money paid"
                        >
                          Total Paid
                        </th>
                        <th
                          className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[200px]"
                          title="Class Code Description"
                        >
                          Code Description
                        </th>
                        <th
                          className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[150px]"
                          title="Briefly Describe Work Performed"
                        >
                          Describe Work Performed
                        </th>
                        <th
                          className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[120px]"
                          title="State of Subcontractor's Work Performed"
                        >
                          State of Work
                        </th>
                        <th
                          className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[140px]"
                          title="Insurance Policy Limits"
                        >
                          Insurance Limits
                        </th>
                        <th
                          className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[180px]"
                          title="Subcontractor's Insurance Company Name"
                        >
                          Subcontractor's Insurance Company
                        </th>
                        <th
                          className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[180px]"
                          title="Cert of Insurance Policy Number"
                        >
                          Cert of Insurance Policy Number
                        </th>
                        <th
                          className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[160px]"
                          title="Cert of Insurance Policy Start Date"
                        >
                          Cert of Insurance Effective Date
                        </th>
                        <th
                          className="px-4 py-3 text-left text-sm font-medium text-gray-700 min-w-[160px]"
                          title="Cert of Insurance Policy End Date"
                        >
                          Cert of Insurance Expired Date
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {insuredSubcontractorRows.map((row) => (
                        <tr key={row.id} className="border-t">
                          <td
                            className="px-4 py-2 border-r"
                            title="Business Name of Subcontractor"
                          >
                            <Input
                              type="text"
                              className="text-sm w-full"
                              value={row.businessName || ""}
                              onChange={(e) =>
                                handleInsuredSubcontractorRowChange(
                                  row.id,
                                  "businessName",
                                  e.target.value,
                                )
                              }
                              placeholder="Enter business name"
                            />
                          </td>
                          <td
                            className="px-4 py-2 border-r"
                            title="Total amount of money paid"
                          >
                            <Input
                              type="number"
                              className="text-sm w-full"
                              value={row.totalPaid || "0"}
                              onChange={(e) => {
                                const value = e.target.value;
                                if (value === "" || (parseInt(value) >= 0 && parseInt(value) <= 100000000)) {
                                  handleInsuredSubcontractorRowChange(
                                    row.id,
                                    "totalPaid",
                                    value,
                                  )
                                }
                              }}
                              placeholder="0"
                              min="0"
                              max="100000000"
                              step="1"
                            />
                          </td>
                          <td
                            className="px-4 py-2 border-r"
                            title="Class Code Description"
                          >
                            <select
                              className="w-full p-1 border rounded text-sm"
                              value={row.codeDescription || ""}
                              onChange={(e) =>
                                handleInsuredSubcontractorRowChange(
                                  row.id,
                                  "codeDescription",
                                  e.target.value,
                                )
                              }
                            >
                              <option value="">Select...</option>
                              <option value="5403">
                                5403 – Carpentry ��������� NOC
                              </option>
                              <option value="5645">
                                5645 – Carpentry – Residential Construction
                              </option>
                              <option value="5474">
                                5474 ����� Painting – Interior/Exterior
                              </option>
                              <option value="5537">
                                5537 – HVAC Installation and Repair
                              </option>
                              <option value="5221">5221 – Concrete Work</option>
                              <option value="5551">
                                5551 – Roofing ��� All Kinds
                              </option>
                              <option value="5190">
                                5190 – Electrical Wiring �� NOC
                              </option>
                              <option value="5102">
                                5102 – Door/Window Installation
                              </option>
                              <option value="9015">
                                9015 – Janitorial Services – Commercial
                              </option>
                              <option value="6217">
                                6217 – Excavation – NOC
                              </option>
                              <option value="5183">
                                5183 – Plumbing – NOC
                              </option>
                              <option value="6005">
                                6005 ��� Fence Erection
                              </option>
                              <option value="8116">
                                8116 – Equipment Installation – Industrial or
                                Commercial
                              </option>
                              <option value="0000">0000 – Other</option>
                            </select>
                          </td>
                          <td
                            className="px-4 py-2 border-r"
                            title="Briefly Describe Work Performed"
                          >
                            <Input
                              type="text"
                              className="text-sm w-full"
                              value={row.describeWork || ""}
                              onChange={(e) =>
                                handleInsuredSubcontractorRowChange(
                                  row.id,
                                  "describeWork",
                                  e.target.value,
                                )
                              }
                              placeholder="Describe work"
                            />
                          </td>
                          <td
                            className="px-4 py-2 border-r"
                            title="State of Subcontractor's Work Performed"
                          >
                            <Input
                              type="text"
                              className="text-sm w-full"
                              value={row.stateOfWork || ""}
                              onChange={(e) =>
                                handleInsuredSubcontractorRowChange(
                                  row.id,
                                  "stateOfWork",
                                  e.target.value,
                                )
                              }
                              placeholder="State"
                            />
                          </td>
                          <td
                            className="px-4 py-2 border-r"
                            title="Insurance Policy Limits"
                          >
                            <Input
                              type="number"
                              className="text-sm w-full"
                              value={row.insuranceLimits || "0"}
                              onChange={(e) => {
                                const value = e.target.value;
                                if (value === "" || (parseInt(value) >= 0 && parseInt(value) <= 100000000)) {
                                  handleInsuredSubcontractorRowChange(
                                    row.id,
                                    "insuranceLimits",
                                    value,
                                  )
                                }
                              }}
                              placeholder="0"
                              min="0"
                              max="100000000"
                              step="1"
                            />
                          </td>
                          <td
                            className="px-4 py-2 border-r"
                            title="Subcontractor's Insurance Company Name"
                          >
                            <Input
                              type="text"
                              className="text-sm w-full"
                              value={row.insuranceCompany || ""}
                              onChange={(e) =>
                                handleInsuredSubcontractorRowChange(
                                  row.id,
                                  "insuranceCompany",
                                  e.target.value,
                                )
                              }
                              placeholder="Insurance company"
                            />
                          </td>
                          <td
                            className="px-4 py-2 border-r"
                            title="Cert of Insurance Policy Number"
                          >
                            <Input
                              type="text"
                              className="text-sm w-full"
                              value={row.policyNumber || ""}
                              onChange={(e) =>
                                handleInsuredSubcontractorRowChange(
                                  row.id,
                                  "policyNumber",
                                  e.target.value,
                                )
                              }
                              placeholder="Policy number"
                            />
                          </td>
                          <td
                            className="px-4 py-2 border-r"
                            title="Cert of Insurance Policy Start Date"
                          >
                            <Input
                              type="date"
                              className="text-sm w-full"
                              value={row.effectiveDate || ""}
                              onChange={(e) =>
                                handleInsuredSubcontractorRowChange(
                                  row.id,
                                  "effectiveDate",
                                  e.target.value,
                                )
                              }
                              placeholder="Effective date"
                            />
                          </td>
                          <td
                            className="px-4 py-2"
                            title="Cert of Insurance Policy End Date"
                          >
                            <Input
                              type="date"
                              className="text-sm w-full"
                              value={row.expiredDate || ""}
                              onChange={(e) =>
                                handleInsuredSubcontractorRowChange(
                                  row.id,
                                  "expiredDate",
                                  e.target.value,
                                )
                              }
                              placeholder="Expired date"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          );

        case "Uninsured Subcontractors":
          return (
            <div className="space-y-4 mb-6">
              <div className="border-l-4 border-blue-500 pl-4 mb-6 pr-4">
                <p className="text-gray-600 mb-4">
                  Please list the total amount paid to each person or company
                  that performed work on a contract basis as a Subcontractor,
                  Contract Laborer and/or Independent Contractor and not as an
                  employee of your company. Please provide the business or
                  individual's name, amount paid, type of work performed, and
                  the state in which the work was performed for each. If any
                  Subcontractor has a Certificate of Insurance, please list by
                  whom they are insured, their policy #, the effective and
                  expiration dates of coverage and policy limits.
                </p>
                <p className="text-gray-600 mb-4">
                  **Please note that if you have more than 5 insured
                  subcontractors, you may enter the business or individual's
                  name, amount paid, describe the work performed and the state
                  in which the work took place for each subcontractor
                  separately, but please attach copies of the certificate of
                  insurance in the "Supporting Documents" tab in lieu of listing
                  all of the policy details on this screen.
                </p>
                <p className="text-red-600 mb-4">
                  This section is intended for insured subcontractors only.
                  Valid Certificates of Insurance must be provided for all
                  entries below. Subcontractors without Certificates of
                  Insurance should be listed on the Uninsured Subcontractors
                  page. Do not enter 1099 subcontractors in this section,
                  include those in Employee Payroll amounts.
                </p>
              </div>

              {/* Data Entry Grid */}
              <div className="border rounded-lg overflow-hidden">
                <div
                  className="overflow-x-auto scrollbar-thin scrollbar-track-gray-100 scrollbar-thumb-gray-300"
                  style={{ scrollbarWidth: "thin" }}
                >
                  <table className="w-full min-w-[1200px]">
                    <thead className="bg-gray-50">
                      <tr>
                        <th
                          className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[150px]"
                          title="Business Name of Subcontractor"
                        >
                          Business Name
                        </th>
                        <th
                          className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[120px]"
                          title="Total amount of money paid"
                        >
                          Total Paid
                        </th>
                        <th
                          className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[200px]"
                          title="Class Code Description"
                        >
                          Code Description
                        </th>
                        <th
                          className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[150px]"
                          title="Briefly Describe Work Performed"
                        >
                          Describe Work Performed
                        </th>
                        <th
                          className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[120px]"
                          title="State of Subcontractor's Work Performed"
                        >
                          State of Work
                        </th>
                        <th
                          className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[100px]"
                          title="Subcontractor Supplied Labor"
                        >
                          Labor
                        </th>
                        <th
                          className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r min-w-[100px]"
                          title="Subcontractor Supplied Materials"
                        >
                          Materials
                        </th>
                        <th
                          className="px-4 py-3 text-left text-sm font-medium text-gray-700 min-w-[100px]"
                          title="Subcontractor Supplied Equipment"
                        >
                          Equipment
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {uninsuredSubcontractorRows.map((row) => (
                        <tr key={row.id} className="border-t">
                          <td
                            className="px-4 py-2 border-r"
                            title="Business Name of Subcontractor"
                          >
                            <Input
                              type="text"
                              className="text-sm w-full"
                              value={row.businessName || ""}
                              onChange={(e) =>
                                handleUninsuredSubcontractorRowChange(
                                  row.id,
                                  "businessName",
                                  e.target.value,
                                )
                              }
                              placeholder="Enter business name"
                            />
                          </td>
                          <td
                            className="px-4 py-2 border-r"
                            title="Total amount of money paid"
                          >
                            <Input
                              type="number"
                              className="text-sm w-full"
                              value={row.totalPaid || "0"}
                              onChange={(e) => {
                                const value = e.target.value;
                                if (value === "" || (parseInt(value) >= 0 && parseInt(value) <= 100000000)) {
                                  handleUninsuredSubcontractorRowChange(
                                    row.id,
                                    "totalPaid",
                                    value,
                                  )
                                }
                              }}
                              placeholder="0"
                              min="0"
                              max="100000000"
                              step="1"
                            />
                          </td>
                          <td
                            className="px-4 py-2 border-r"
                            title="Class Code Description"
                          >
                            <select
                              className="w-full p-1 border rounded text-sm"
                              value={row.codeDescription || ""}
                              onChange={(e) =>
                                handleUninsuredSubcontractorRowChange(
                                  row.id,
                                  "codeDescription",
                                  e.target.value,
                                )
                              }
                            >
                              <option value="">Select...</option>
                              <option value="5403">
                                5403 – Carpentry – NOC
                              </option>
                              <option value="5645">
                                5645 – Carpentry ��� Residential Construction
                              </option>
                              <option value="5474">
                                5474 – Painting – Interior/Exterior
                              </option>
                              <option value="5537">
                                5537 – HVAC Installation and Repair
                              </option>
                              <option value="5221">5221 – Concrete Work</option>
                              <option value="5551">
                                5551 ��� Roofing ���� All Kinds
                              </option>
                              <option value="5190">
                                5190 – Electrical Wiring – NOC
                              </option>
                              <option value="5102">
                                5102 – Door/Window Installation
                              </option>
                              <option value="9015">
                                9015 – Janitorial Services – Commercial
                              </option>
                              <option value="6217">
                                6217 – Excavation – NOC
                              </option>
                              <option value="5183">
                                5183 – Plumbing �� NOC
                              </option>
                              <option value="6005">
                                6005 �� Fence Erection
                              </option>
                              <option value="8116">
                                8116 – Equipment Installation – Industrial or
                                Commercial
                              </option>
                              <option value="0000">0000 – Other</option>
                            </select>
                          </td>
                          <td
                            className="px-4 py-2 border-r"
                            title="Briefly Describe Work Performed"
                          >
                            <Input
                              type="text"
                              className="text-sm w-full"
                              value={row.describeWork || ""}
                              onChange={(e) =>
                                handleUninsuredSubcontractorRowChange(
                                  row.id,
                                  "describeWork",
                                  e.target.value,
                                )
                              }
                              placeholder="Describe work"
                            />
                          </td>
                          <td
                            className="px-4 py-2 border-r"
                            title="State of Subcontractor's Work Performed"
                          >
                            <Input
                              type="text"
                              className="text-sm w-full"
                              value={row.stateOfWork || ""}
                              onChange={(e) =>
                                handleUninsuredSubcontractorRowChange(
                                  row.id,
                                  "stateOfWork",
                                  e.target.value,
                                )
                              }
                              placeholder="State"
                            />
                          </td>
                          <td
                            className="px-4 py-2 border-r"
                            title="Subcontractor Supplied Labor"
                          >
                            <div className="flex justify-center">
                              <input
                                type="checkbox"
                                checked={row.labor}
                                onChange={(e) =>
                                  handleUninsuredSubcontractorRowChange(
                                    row.id,
                                    "labor",
                                    e.target.checked,
                                  )
                                }
                                className="text-blue-600 rounded"
                              />
                            </div>
                          </td>
                          <td
                            className="px-4 py-2 border-r"
                            title="Subcontractor Supplied Materials"
                          >
                            <div className="flex justify-center">
                              <input
                                type="checkbox"
                                checked={row.materials}
                                onChange={(e) =>
                                  handleUninsuredSubcontractorRowChange(
                                    row.id,
                                    "materials",
                                    e.target.checked,
                                  )
                                }
                                className="text-blue-600 rounded"
                              />
                            </div>
                          </td>
                          <td
                            className="px-4 py-2"
                            title="Subcontractor Supplied Equipment"
                          >
                            <div className="flex justify-center">
                              <input
                                type="checkbox"
                                checked={row.equipment}
                                onChange={(e) =>
                                  handleUninsuredSubcontractorRowChange(
                                    row.id,
                                    "equipment",
                                    e.target.checked,
                                  )
                                }
                                className="text-blue-600 rounded"
                              />
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          );
      }
    }

    if (activeTab === "Cost") {
      switch (activeSidebarItem) {
        case "Cost Amount":
          return (
            <div className="space-y-4 mb-6">
              <div className="border-l-4 border-blue-500 pl-4 mb-6">
                <p className="text-gray-600 mb-4">
                  Please list your Cost figures below. You have completed this
                  section when you have one row for each description and amount
                  combination inside the grid.
                </p>
                <p className="text-gray-600">
                  If you need to add or remove a location please{" "}
                  <span className="text-blue-600 underline cursor-pointer">
                    Click here
                  </span>
                </p>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[600px]">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r">
                          Code Description
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-r">
                          Location
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                          Cost
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {costItems.map((item, index) => (
                        <tr key={item.id} className="border-t">
                          <td className="px-4 py-2 border-r">
                            <select
                              className="w-full p-1 border rounded text-sm"
                              value={item.codeDescription}
                              onChange={(e) => {
                                const newItems = [...costItems];
                                newItems[index].codeDescription =
                                  e.target.value;
                                setCostItems(newItems);
                              }}
                            >
                              <option value="">Select...</option>
                              <option value="5403">
                                5403 – Carpentry �� NOC
                              </option>
                              <option value="5645">
                                5645 ��� Carpentry – Residential Construction
                              </option>
                              <option value="5474">
                                5474 – Painting – Interior/Exterior
                              </option>
                              <option value="5537">
                                5537 �� HVAC Installation and Repair
                              </option>
                              <option value="5221">5221 – Concrete Work</option>
                              <option value="5551">
                                5551 – Roofing – All Kinds
                              </option>
                              <option value="5190">
                                5190 �� Electrical Wiring – NOC
                              </option>
                              <option value="5102">
                                5102 – Door/Window Installation
                              </option>
                              <option value="9015">
                                9015 ��� Janitorial Services ��� Commercial
                              </option>
                              <option value="6217">
                                6217 – Excavation �� NOC
                              </option>
                              <option value="5183">
                                5183 – Plumbing – NOC
                              </option>
                              <option value="6005">
                                6005 – Fence Erection
                              </option>
                              <option value="8116">
                                8116 – Equipment Installation – Industrial or
                                Commercial
                              </option>
                              <option value="0000">0000 ��� Other</option>
                            </select>
                          </td>
                          <td className="px-4 py-2 border-r">
                            <select
                              className="w-full p-1 border rounded text-sm"
                              value={item.location}
                              onChange={(e) => {
                                const newItems = [...costItems];
                                newItems[index].location = e.target.value;
                                setCostItems(newItems);
                              }}
                            >
                              <option value="">Select...</option>
                              <option value="123-main">
                                123 Main St, 00123, NJ
                              </option>
                              <option value="456-main">
                                456 Main St, 00123, NJ
                              </option>
                              <option value="789-main">
                                789 Main St, 00123, NJ
                              </option>
                              <option value="102-main">
                                102 Main St, 00123, NJ
                              </option>
                            </select>
                          </td>
                          <td className="px-4 py-2">
                            <Input
                              type="number"
                              value={item.cost || "0"}
                              onChange={(e) => {
                                const value = e.target.value;
                                if (value === "" || (parseInt(value) >= 0 && parseInt(value) <= 100000000)) {
                                  const newItems = [...costItems];
                                  newItems[index].cost = value;
                                  setCostItems(newItems);
                                }
                              }}
                              className="text-sm"
                              placeholder="0"
                              min="0"
                              max="100000000"
                              step="1"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          );

        case "Verifications":
          return (
            <div className="space-y-4 mb-6">
              <div className="border-l-4 border-blue-500 pl-4 mb-6">
                <p className="text-gray-600">
                  Please fill in verify your gross cost in the grid below.
                </p>
              </div>

              <div className="space-y-4">
                <p className="text-gray-700 font-bold">
                  Please select one of the below documents you used as
                  verification of your Cost Information.
                </p>

                <select
                  className="w-full mt-1 p-2 border rounded"
                  value={verificationDocument}
                  onChange={(e) => setVerificationDocument(e.target.value)}
                >
                  <option value="">Select...</option>
                  <option value="yes1">YES</option>
                  <option value="yes2">YES</option>
                  <option value="cash-disbursements">
                    Cash Disbursements Journal, General Ledger or checkbook
                  </option>
                  <option value="subcontractor-amounts">
                    Amounts paid to subcontractors for the audit period
                  </option>
                  <option value="insurance-each1">
                    Certificates of Insurance for EACH Subcontractor
                  </option>
                  <option value="insurance-each2">
                    Certificates of Insurance for EACH Subcontractor
                  </option>
                </select>

                <div className="mt-6">
                  <p className="text-gray-700 font-bold mb-4">
                    Cost:{" "}
                    {formatNumber(parseFloat(costTotal.replace(/,/g, "")) || 0)}
                    .00 Total
                  </p>

                  <div className="border rounded-lg overflow-hidden">
                    <div className="bg-gray-50 px-4 py-3 border-b">
                      <div className="grid grid-cols-3 gap-4">
                        <div className="text-sm font-medium text-gray-700">
                          Verification Total
                        </div>
                        <div className="text-sm font-medium text-gray-700">
                          Cost Total
                        </div>
                        <div className="text-sm font-medium text-gray-700">
                          Difference
                        </div>
                      </div>
                    </div>
                    <div className="px-4 py-3">
                      <div className="grid grid-cols-3 gap-4">
                        <div className="text-sm text-gray-900">
                          <Input
                            type="number"
                            value={verificationTotal || "0"}
                            onChange={(e) => {
                              const value = e.target.value;
                              if (value === "" || (parseInt(value) >= 0 && parseInt(value) <= 100000000)) {
                                handleVerificationTotalChange(value);
                              }
                            }}
                            className="text-sm"
                            placeholder="0"
                            min="0"
                            max="100000000"
                            step="1"
                          />
                        </div>
                        <div className="text-sm text-gray-900">
                          <Input
                            type="number"
                            value={costTotal || "0"}
                            onChange={(e) => {
                              const value = e.target.value;
                              if (value === "" || (parseInt(value) >= 0 && parseInt(value) <= 100000000)) {
                                setCostTotal(value);
                              }
                            }}
                            className="text-sm"
                            placeholder="0"
                            min="0"
                            max="100000000"
                            step="1"
                          />
                        </div>
                        <div className="text-sm text-gray-900 flex items-center">
                          {formatNumber(calculateDifference())}
                        </div>
                      </div>
                    </div>
                  </div>

                  {showWarning && (
                    <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                      <div className="flex items-start space-x-2">
                        <TriangleAlert className="h-5 w-5 text-red-500 mt-0.5" />
                        <div className="flex-1">
                          <p className="text-red-700 text-sm">
                            <strong>Warning:</strong> Your Cost verification
                            amount differs from your reported Cost totals. If
                            you are not able to correct the difference, then
                            please provide an explanation for the difference in
                            the box below and click 'Override' to continue.
                          </p>

                          <div className="mt-3 space-y-3">
                            <Textarea
                              value={explanationText}
                              onChange={(e) => {
                                setExplanationText(e.target.value);
                                setValidationError("");
                              }}
                              placeholder="Enter explanation for the cost difference..."
                              className="min-h-[80px]"
                            />

                            {validationError && (
                              <p className="text-red-600 text-sm">
                                {validationError}
                              </p>
                            )}

                            <Button
                              onClick={handleOverride}
                              className="bg-red-600 hover:bg-red-700 text-white"
                            >
                              Override
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
      }
    }

    // Default content for other sections
    switch (activeSidebarItem) {
      case "Contact Information":
        return (
          <div className="space-y-4 mb-6">
            <div className="border-l-4 border-blue-500 pl-4 mb-6">
              <p className="text-gray-600">
                Please verify that we have the correct audit contact
                information. You can edit below if needed.
              </p>
            </div>
            <div>
              <Label
                htmlFor="contact"
                className="text-sm font-medium text-gray-700"
              >
                Contact:
              </Label>
              <Input
                id="contact"
                value={contactInfo.contact}
                onChange={(e) =>
                  setContactInfo({ ...contactInfo, contact: e.target.value })
                }
                className="mt-1"
              />
            </div>
            <div>
              <Label
                htmlFor="phone"
                className="text-sm font-medium text-gray-700"
              >
                Phone #:
              </Label>
              <Input
                id="phone"
                value={contactInfo.phone}
                onChange={(e) =>
                  setContactInfo({ ...contactInfo, phone: e.target.value })
                }
                className="mt-1"
              />
            </div>
            <div>
              <Label
                htmlFor="email"
                className="text-sm font-medium text-gray-700"
              >
                Email:
              </Label>
              <Input
                id="email"
                value={contactInfo.email}
                onChange={(e) =>
                  setContactInfo({ ...contactInfo, email: e.target.value })
                }
                className="mt-1"
              />
            </div>

            {/* Number of Employees Section */}
            <div className="border-t pt-6 mt-6">
              <h3 className="text-base font-semibold text-gray-800 mb-4">
                Number of Employees
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label
                    htmlFor="fullTime"
                    className="text-sm font-medium text-gray-700"
                  >
                    Number of Full-Time Employees:
                  </Label>
                  <Input
                    id="fullTime"
                    type="number"
                    value={numberOfEmployees.fullTime}
                    onChange={(e) =>
                      setNumberOfEmployees({ ...numberOfEmployees, fullTime: e.target.value })
                    }
                    className="mt-1"
                    placeholder="0"
                  />
                </div>
                <div>
                  <Label
                    htmlFor="partTime"
                    className="text-sm font-medium text-gray-700"
                  >
                    Number of Part-Time Employees:
                  </Label>
                  <Input
                    id="partTime"
                    type="number"
                    value={numberOfEmployees.partTime}
                    onChange={(e) =>
                      setNumberOfEmployees({ ...numberOfEmployees, partTime: e.target.value })
                    }
                    className="mt-1"
                    placeholder="0"
                  />
                </div>
              </div>
              <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-md">
                <p className="text-sm text-blue-800">
                  <strong>Total Employees:</strong> {parseInt(numberOfEmployees.fullTime || 0) + parseInt(numberOfEmployees.partTime || 0)}
                </p>
              </div>
            </div>
          </div>
        );

      case "Insured Information":
        return (
          <div className="space-y-4 mb-6">
            <div className="border-l-4 border-blue-500 pl-4 mb-6">
              <p className="text-gray-600">
                Please verify insured information. You can edit below if needed.
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <Label
                  htmlFor="name"
                  className="text-sm font-medium text-gray-700"
                >
                  Name:
                </Label>
                <Input
                  id="name"
                  value={insuredInfo.name}
                  readOnly
                  className="mt-1 bg-gray-50"
                />
              </div>
              <div>
                <Label
                  htmlFor="address1"
                  className="text-sm font-medium text-gray-700"
                >
                  Address1:
                </Label>
                <Input
                  id="address1"
                  value={insuredInfo.address}
                  onChange={(e) =>
                    setInsuredInfo({ ...insuredInfo, address: e.target.value })
                  }
                  className="mt-1"
                />
              </div>
              <div>
                <Label
                  htmlFor="address2"
                  className="text-sm font-medium text-gray-700"
                >
                  Address2:
                </Label>
                <Input id="address2" placeholder="Optional" className="mt-1" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <Label
                    htmlFor="city"
                    className="text-sm font-medium text-gray-700"
                  >
                    City:
                  </Label>
                  <Input
                    id="city"
                    value={insuredInfo.city}
                    onChange={(e) =>
                      setInsuredInfo({ ...insuredInfo, city: e.target.value })
                    }
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label
                    htmlFor="state"
                    className="text-sm font-medium text-gray-700"
                  >
                    State:
                  </Label>
                  <Input
                    id="state"
                    value={insuredInfo.state}
                    onChange={(e) =>
                      setInsuredInfo({ ...insuredInfo, state: e.target.value })
                    }
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label
                    htmlFor="zip"
                    className="text-sm font-medium text-gray-700"
                  >
                    Zip:
                  </Label>
                  <Input
                    id="zip"
                    value={insuredInfo.zip}
                    onChange={(e) =>
                      setInsuredInfo({ ...insuredInfo, zip: e.target.value })
                    }
                    className="mt-1"
                  />
                </div>
              </div>
              <div>
                <Label
                  htmlFor="insured-phone"
                  className="text-sm font-medium text-gray-700"
                >
                  Phone #:
                </Label>
                <Input
                  id="insured-phone"
                  value={insuredInfo.phone}
                  onChange={(e) =>
                    setInsuredInfo({ ...insuredInfo, phone: e.target.value })
                  }
                  className="mt-1"
                />
              </div>
              <div>
                <Label
                  htmlFor="insured-email"
                  className="text-sm font-medium text-gray-700"
                >
                  Email:
                </Label>
                <Input
                  id="insured-email"
                  value="test@gmail.com"
                  readOnly
                  className="mt-1 bg-gray-50"
                />
              </div>
              <div>
                <Label
                  htmlFor="entity"
                  className="text-sm font-medium text-gray-700"
                >
                  Entity:
                </Label>
                <select
                  id="entity"
                  className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-blue-500"
                  defaultValue=""
                >
                  <option value="">Select Entity Type</option>
                  <option value="Sole Proprietorship">
                    Sole Proprietorship
                  </option>
                  <option value="Partnership">Partnership</option>
                  <option value="Corporation">Corporation</option>
                  <option value="Limited Liability Co.">
                    Limited Liability Co.
                  </option>
                  <option value="Non-Profit Org.">Non-Profit Org.</option>
                  <option value="Joint Venture">Joint Venture</option>
                </select>
              </div>
            </div>
          </div>
        );

      case "Description of Operations":
        return (
          <div className="space-y-4 mb-6">
            <div className="border-l-4 border-blue-500 pl-4 mb-6">
              <p className="text-gray-600">
                Please provide a detailed description of your business
                operations. You may also enter notes to the auditor in this
                section for any additional information you want to communicate.
              </p>
            </div>

            <div>
              <Label
                htmlFor="operations"
                className="text-sm font-medium text-gray-700"
              >
                Operations:
              </Label>
              <div className="mt-1">
                <RichTextEditor
                  value={operations}
                  onChange={setOperations}
                  placeholder="Enter description of operations..."
                />
              </div>
            </div>
          </div>
        );

      case "Policy Questions":
        return (
          <div className="space-y-4 mb-6">
            <div className="border-l-4 border-blue-500 pl-4 mb-6">
              <p className="text-gray-600">
                Please provide answers to the below questions.
              </p>
            </div>

            <div>
              <Label
                htmlFor="policyQuestions"
                className="text-sm font-medium text-gray-700"
              >
                Question seven Text - Example of industry
              </Label>
              <div className="mt-1">
                <Input
                  id="policyQuestions"
                  value={policyQuestionsText}
                  onChange={(e) => setPolicyQuestionsText(e.target.value)}
                  placeholder=""
                  className="text-sm"
                />
              </div>
            </div>
          </div>
        );

      case "Locations":
        return (
          <div className="space-y-4 mb-6">
            <div className="border-l-4 border-blue-500 pl-4 mb-6">
              <p className="text-gray-600">
                Please verify all business locations. Please add, edit or delete
                locations in the below grid to reflect your business locations
                that were active during your policy period being audited.
              </p>
            </div>

            <div className="space-y-4">
              <Button
                onClick={addLocation}
                className="bg-gray-600 hover:bg-gray-700 text-white w-full sm:w-auto"
              >
                <Plus className="h-4 w-4 mr-2" />
                ADD
              </Button>

              <div className="border rounded-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[1200px]">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-3 py-3 text-left text-xs font-medium text-gray-700">
                          Address Line 1
                        </th>
                        <th className="px-3 py-3 text-left text-xs font-medium text-gray-700">
                          Address Line 2
                        </th>
                        <th className="px-3 py-3 text-left text-xs font-medium text-gray-700">
                          City
                        </th>
                        <th className="px-3 py-3 text-left text-xs font-medium text-gray-700">
                          County
                        </th>
                        <th className="px-3 py-3 text-left text-xs font-medium text-gray-700">
                          State
                        </th>
                        <th className="px-3 py-3 text-left text-xs font-medium text-gray-700">
                          Zip Code
                        </th>
                        <th className="px-3 py-3 text-left text-xs font-medium text-gray-700">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {locations.map((location) => {
                        const hasData = location.addressLine1 && location.city && location.county && location.state && location.zipCode;
                        const isEditing = editingLocations.has(location.id);
                        return (
                          <tr key={location.id} className="border-t">
                            <td className="px-3 py-3">
                              <Input
                                value={location.addressLine1}
                                onChange={(e) => {
                                  const newLocations = locations.map((loc) =>
                                    loc.id === location.id
                                      ? { ...loc, addressLine1: e.target.value }
                                      : loc,
                                  );
                                  setLocations(newLocations);
                                }}
                                className="text-xs"
                                placeholder="Address Line 1"
                                readOnly={!isEditing && hasData}
                                style={{
                                  backgroundColor:
                                    !isEditing && hasData ? "#f9fafb" : "white",
                                  cursor:
                                    !isEditing && hasData ? "default" : "text",
                                }}
                              />
                            </td>
                            <td className="px-3 py-3">
                              <Input
                                value={location.addressLine2}
                                onChange={(e) => {
                                  const newLocations = locations.map((loc) =>
                                    loc.id === location.id
                                      ? { ...loc, addressLine2: e.target.value }
                                      : loc,
                                  );
                                  setLocations(newLocations);
                                }}
                                className="text-xs"
                                placeholder="Address Line 2 (Optional)"
                                readOnly={!isEditing && hasData}
                                style={{
                                  backgroundColor:
                                    !isEditing && hasData ? "#f9fafb" : "white",
                                  cursor:
                                    !isEditing && hasData ? "default" : "text",
                                }}
                              />
                            </td>
                            <td className="px-3 py-3">
                              <Input
                                value={location.city}
                                onChange={(e) => {
                                  const newLocations = locations.map((loc) =>
                                    loc.id === location.id
                                      ? { ...loc, city: e.target.value }
                                      : loc,
                                  );
                                  setLocations(newLocations);
                                }}
                                className="text-xs"
                                placeholder="City"
                                readOnly={!isEditing && hasData}
                                style={{
                                  backgroundColor:
                                    !isEditing && hasData ? "#f9fafb" : "white",
                                  cursor:
                                    !isEditing && hasData ? "default" : "text",
                                }}
                              />
                            </td>
                            <td className="px-3 py-3">
                              <Input
                                value={location.county}
                                onChange={(e) => {
                                  const newLocations = locations.map((loc) =>
                                    loc.id === location.id
                                      ? { ...loc, county: e.target.value }
                                      : loc,
                                  );
                                  setLocations(newLocations);
                                }}
                                className="text-xs"
                                placeholder="County"
                                readOnly={!isEditing && hasData}
                                style={{
                                  backgroundColor:
                                    !isEditing && hasData ? "#f9fafb" : "white",
                                  cursor:
                                    !isEditing && hasData ? "default" : "text",
                                }}
                              />
                            </td>
                            <td className="px-3 py-3">
                              <Input
                                value={location.state}
                                onChange={(e) => {
                                  const newLocations = locations.map((loc) =>
                                    loc.id === location.id
                                      ? { ...loc, state: e.target.value }
                                      : loc,
                                  );
                                  setLocations(newLocations);
                                }}
                                className="text-xs"
                                placeholder="State"
                                readOnly={!isEditing && hasData}
                                style={{
                                  backgroundColor:
                                    !isEditing && hasData ? "#f9fafb" : "white",
                                  cursor:
                                    !isEditing && hasData ? "default" : "text",
                                }}
                              />
                            </td>
                            <td className="px-3 py-3">
                              <Input
                                value={location.zipCode}
                                onChange={(e) => {
                                  const newLocations = locations.map((loc) =>
                                    loc.id === location.id
                                      ? { ...loc, zipCode: e.target.value }
                                      : loc,
                                  );
                                  setLocations(newLocations);
                                }}
                                className="text-xs"
                                placeholder="Zip Code"
                                readOnly={!isEditing && hasData}
                                style={{
                                  backgroundColor:
                                    !isEditing && hasData ? "#f9fafb" : "white",
                                  cursor:
                                    !isEditing && hasData ? "default" : "text",
                                }}
                              />
                            </td>
                            <td className="px-3 py-3">
                              <div className="flex gap-2">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => deleteLocation(location.id)}
                                  className={`p-2 ${hasData || isEditing ? "text-red-600 hover:text-red-800" : "text-gray-400 cursor-not-allowed"}`}
                                  title="Delete Location"
                                  disabled={!hasData && !isEditing}
                                >
                                  <svg
                                    className="h-4 w-4"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                    />
                                  </svg>
                                </Button>

                                {isEditing ? (
                                  <>
                                    {/* Save button (Tick) */}
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() =>
                                        saveLocationChanges(location.id)
                                      }
                                      className="p-2 text-green-600 hover:text-green-800"
                                      title="Save Changes"
                                    >
                                      <svg
                                        className="h-4 w-4"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <path
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                          strokeWidth={2}
                                          d="M5 13l4 4L19 7"
                                        />
                                      </svg>
                                    </Button>

                                    {/* Discard button (Wrong/X) */}
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() =>
                                        discardLocationChanges(location.id)
                                      }
                                      className="p-2 text-red-600 hover:text-red-800"
                                      title="Discard Changes"
                                    >
                                      <svg
                                        className="h-4 w-4"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <path
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                          strokeWidth={2}
                                          d="M6 18L18 6M6 6l12 12"
                                        />
                                      </svg>
                                    </Button>
                                  </>
                                ) : (
                                  /* Edit button */
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() =>
                                      toggleLocationEdit(location.id)
                                    }
                                    className={`p-2 ${hasData ? "text-blue-600 hover:text-blue-800" : "text-gray-400 cursor-not-allowed"}`}
                                    title="Edit Location"
                                    disabled={!hasData}
                                  >
                                    <svg
                                      className="h-4 w-4"
                                      fill="none"
                                      stroke="currentColor"
                                      viewBox="0 0 24 24"
                                      xmlns="http://www.w3.org/2000/svg"
                                    >
                                      <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                      />
                                    </svg>
                                  </Button>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        );

      case "Employee Details":
        return (
          <div className="space-y-4 mb-6">
            <div className="border-l-4 border-blue-500 pl-4 mb-6">
              <p className="text-gray-600">
                Please provide the number of full-time and part-time employees. The total will be calculated automatically.
              </p>
            </div>

            <div className="space-y-4">
              <div className="border rounded-lg overflow-hidden p-6 bg-white">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                  {/* Part-Time Employees */}
                  <div>
                    <Label className="text-sm font-medium text-gray-700">
                      Part-Time Employees
                    </Label>
                    <Input
                      type="number"
                      value={employeeDetails.partTimeEmployees}
                      onChange={(e) => {
                        setEmployeeDetails((prev) => ({
                          ...prev,
                          partTimeEmployees: e.target.value,
                        }));
                      }}
                      placeholder="Enter part-time employees"
                      readOnly={!employeeDetails.isEditing}
                      className="mt-2"
                      style={{
                        backgroundColor:
                          !employeeDetails.isEditing && employeeDetails.partTimeEmployees ? "#f9fafb" : "white",
                        cursor:
                          !employeeDetails.isEditing && employeeDetails.partTimeEmployees ? "default" : "text",
                      }}
                    />
                  </div>

                  {/* Full-Time Employees */}
                  <div>
                    <Label className="text-sm font-medium text-gray-700">
                      Full-Time Employees
                    </Label>
                    <Input
                      type="number"
                      value={employeeDetails.fullTimeEmployees}
                      onChange={(e) => {
                        setEmployeeDetails((prev) => ({
                          ...prev,
                          fullTimeEmployees: e.target.value,
                        }));
                      }}
                      placeholder="Enter full-time employees"
                      readOnly={!employeeDetails.isEditing}
                      className="mt-2"
                      style={{
                        backgroundColor:
                          !employeeDetails.isEditing && employeeDetails.fullTimeEmployees ? "#f9fafb" : "white",
                        cursor:
                          !employeeDetails.isEditing && employeeDetails.fullTimeEmployees ? "default" : "text",
                      }}
                    />
                  </div>

                  {/* Total Employees (Calculated) */}
                  <div>
                    <Label className="text-sm font-medium text-gray-700">
                      Total Employees
                    </Label>
                    <Input
                      type="number"
                      value={parseInt(employeeDetails.partTimeEmployees || 0) + parseInt(employeeDetails.fullTimeEmployees || 0)}
                      readOnly={true}
                      className="mt-2"
                      style={{
                        backgroundColor: "#f9fafb",
                        cursor: "default",
                      }}
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 flex gap-2">
                  {employeeDetails.isEditing ? (
                    <>
                      <Button
                        onClick={saveEmployeeDetailsChanges}
                        className="bg-green-600 hover:bg-green-700 text-white"
                      >
                        <svg
                          className="h-4 w-4 mr-2"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        Save
                      </Button>
                      <Button
                        onClick={discardEmployeeDetailsChanges}
                        className="bg-red-600 hover:bg-red-700 text-white"
                      >
                        <svg
                          className="h-4 w-4 mr-2"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                        Discard
                      </Button>
                    </>
                  ) : (
                    <Button
                      onClick={toggleEmployeeDetailsEdit}
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      <svg
                        className="h-4 w-4 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                        />
                      </svg>
                      Edit
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="space-y-6">
            <div>
              <Label
                htmlFor="contact"
                className="text-sm font-medium text-gray-700"
              >
                Contact:
              </Label>
              <Input
                id="contact"
                value={contactInfo.contact}
                onChange={(e) =>
                  setContactInfo({ ...contactInfo, contact: e.target.value })
                }
                className="mt-1"
              />
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100" onClick={handleUserInteraction}>
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 px-4 sm:px-6 py-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="bg-white rounded px-2 py-1">
              <span className="text-blue-600 font-bold text-lg">W</span>
            </div>
            <span className="text-white font-semibold text-base sm:text-lg">
              Logo
            </span>
          </div>

          <div className="flex items-center gap-1 ml-auto">
            {/* Mobile Menu - Dropdown for smaller screens */}
            <div className="block sm:hidden">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-white hover:bg-white/30 hover:text-white px-2"
                  >
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem onClick={handleTimeExtension}>
                    <Clock className="h-4 w-4 mr-2" />
                    Request a Time Extension
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleAgentInfo}>
                    <IdCard className="h-4 w-4 mr-2" />
                    Agent Info
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleFAQ}>
                    <MessageCircleQuestion className="h-4 w-4 mr-2" />
                    FAQ
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleHelp}>
                    <Headphones className="h-4 w-4 mr-2" />
                    Help?
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleLogout}>
                    <User className="h-4 w-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Desktop Menu - Show individual buttons on larger screens */}
            <div className="hidden sm:flex items-center gap-1">
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/30 hover:text-white text-xs lg:text-sm flex items-center gap-1 px-1.5 lg:px-2.5"
                onClick={handleTimeExtension}
              >
                <Clock className="h-3 w-3 lg:h-4 lg:w-4" />
                <span className="hidden lg:inline">Request a Time Extension</span>
                <span className="lg:hidden">Extension</span>
              </Button>

              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/30 hover:text-white text-xs lg:text-sm flex items-center gap-1 px-1.5 lg:px-2.5"
                onClick={handleAgentInfo}
              >
                <IdCard className="h-3 w-3 lg:h-4 lg:w-4" />
                <span className="hidden md:inline">Agent Info</span>
              </Button>

              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/30 hover:text-white text-xs lg:text-sm flex items-center gap-1 px-1.5 lg:px-2.5"
                onClick={handleFAQ}
              >
                <MessageCircleQuestion className="h-3 w-3 lg:h-4 lg:w-4" />
                <span className="hidden md:inline">FAQ</span>
              </Button>

              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/30 hover:text-white text-xs lg:text-sm flex items-center gap-1 px-1.5 lg:px-2.5"
                onClick={handleHelp}
              >
                <Headphones className="h-3 w-3 lg:h-4 lg:w-4" />
                <span className="hidden md:inline">Help?</span>
              </Button>

              {/* User Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-white hover:bg-white/20 hover:text-white h-8 w-8 lg:h-10 lg:w-10"
                  >
                    <User className="h-4 w-4 lg:h-5 lg:w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-32">
                  <DropdownMenuItem onClick={handleLogout}>
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>

      </div>

      {/* Main Content */}
      <div className="p-3 sm:p-4 space-y-3 sm:space-y-4">
        {/* Welcome Message */}
        <h1 className="text-gray-800 text-lg sm:text-xl font-medium">
          Welcome, New Test!
        </h1>

        {/* Progress Card */}
        <Card className="bg-white shadow-lg">
          <CardContent className="p-3 sm:p-4">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-3 gap-6">
              {/* Left Section - Completion Progress */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                <div className="flex justify-center sm:justify-start">
                  <CircularProgress
                    percentage={calculateCompletionPercentage()}
                  />
                </div>
                <div className="text-center sm:text-left">
                  <h3 className="font-semibold text-gray-800 text-lg">
                    Completion Progress
                  </h3>
                </div>
              </div>

              {!shouldHideTimerAndPolicy && (
                <>
                  {/* Center Section - Policy Information */}
                  <div className="flex justify-center px-2 sm:px-0">
                    <div className="bg-white border-2 border-gray-100 shadow-lg rounded-lg w-full max-w-4xl min-w-0">
                      <h4 className="text-sm sm:text-base font-bold text-gray-800 mb-2 sm:mb-3 text-center px-2 sm:px-0 py-2 sm:py-0">Policy Information</h4>

                      {/* Responsive Horizontal Table */}
                      <div className="overflow-x-auto">
                        <table className="w-full text-gray-700 border-collapse text-xs sm:text-sm">
                          <thead>
                            <tr className="bg-blue-50 border-b-2 border-blue-200">
                              <th className="py-1.5 px-1.5 sm:py-2 sm:px-3 font-semibold text-left text-xs sm:text-sm">Insurance Carrier</th>
                              <th className="py-1.5 px-1.5 sm:py-2 sm:px-3 font-semibold text-left text-xs sm:text-sm">Policy #</th>
                              <th className="py-1.5 px-1.5 sm:py-2 sm:px-3 font-semibold text-left text-xs sm:text-sm">Policy Type</th>
                              <th className="py-1.5 px-1.5 sm:py-2 sm:px-3 font-semibold text-left text-xs sm:text-sm">Audit Period</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr className="border-b border-gray-200">
                              <td className="py-1.5 px-1.5 sm:py-2 sm:px-3 font-medium text-xs sm:text-sm">Test Center</td>
                              <td className="py-1.5 px-1.5 sm:py-2 sm:px-3 text-xs sm:text-sm">4700009</td>
                              <td className="py-1.5 px-1.5 sm:py-2 sm:px-3 text-xs sm:text-sm">General Liability</td>
                              <td className="py-1.5 px-1.5 sm:py-2 sm:px-3 text-xs sm:text-sm">03/10/2023 to 03/10/2024</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>

                  {/* Right Section - Session Timer */}
                  <div className="text-center sm:text-right">
                    <div className="bg-gray-50 border border-gray-200 p-3 rounded-lg w-auto self-center">
                      {/* Session Timer - Icon, Label, and Timer in same line */}
                      <div className="mb-3 flex items-center justify-center gap-2 text-blue-800 bg-blue-50 border border-blue-200 p-2 rounded font-semibold">
                        <Timer className="w-4 h-4" />
                        <span className="font-semibold text-sm">
                          <strong className="text-violet-600 text-base">Session: </strong>
                          <strong className="text-violet-600 text-base">{formatTime(timeRemaining)}</strong>
                        </span>
                      </div>
                      {/* Session Timer Info */}
                      <div className="text-xs text-blue-600">
                        <div className="flex items-start gap-1">
                          <Info className="w-3 h-3 flex-shrink-0 mt-0.5 text-sm text-center" />
                          <div className="text-left text-sm">
                            <p>Time left before your session expires due to</p>
                            <p>inactivity. Please save to reset the timer.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Navigation Tabs */}
            <div className="mt-6">
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {tabs.map((tab) => {
                  const isActiveTab = activeTab === tab;
                  const isTabCompleted =
                    tab !== "Final Review" && areAllTabSectionsCompleted(tab);

                  const isTabDisabled = isNavigationDisabled(tab) && !isActiveTab;

                  return (
                    <Button
                      key={tab}
                      variant={isActiveTab ? "default" : "outline"}
                      size="sm"
                      disabled={isTabDisabled}
                      onClick={() => {
                        handleUserInteraction();

                        if (tab === "Final Review") {
                          handleFinalReviewNavigation();
                        } else {
                          setShouldHideTimerAndPolicy(false);
                          // Reset timer when navigating from one main section tab to another
                          if (activeTab !== tab) {
                            setTimeRemaining(20 * 60); // Reset to 20 minutes
                          }
                        }

                        setActiveTab(tab);
                        const newItems = getItemsForTab(tab);
                        setActiveSidebarItem(newItems[0].name);
                      }}
                      className={`${
                        isActiveTab
                          ? "bg-blue-600 hover:bg-blue-700"
                          : isTabCompleted
                            ? "bg-green-100 border-green-300 text-green-800 hover:bg-green-200"
                            : ""
                      } ${
                        isTabDisabled && !isActiveTab
                          ? "cursor-not-allowed opacity-50 hover:opacity-50"
                          : "hover:bg-gray-100"
                      } whitespace-nowrap flex-shrink-0 text-xs sm:text-sm transition-all duration-200`}
                      title={isTabDisabled && !isActiveTab ? "Complete prior steps to access" : ""}
                      style={{
                        cursor: isTabDisabled && !isActiveTab ? 'not-allowed !important' : 'pointer',
                        pointerEvents: isTabDisabled && !isActiveTab ? 'auto' : 'auto'
                      }}
                    >
                      {tab}
                    </Button>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Content Area */}
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
          {/* Special layout for sections with wide tables and proper horizontal scrolling */}
          {activeSidebarItem === "Principal Payroll Information" ||
          activeSidebarItem === "Employee Payroll Information" ||
          activeSidebarItem === "Verification" ||
          activeSidebarItem === "Gross Sales Amount" ||
          (activeSidebarItem === "Verification" && activeTab === "Sales") ||
          activeSidebarItem === "Insured Subcontractors" ||
          activeSidebarItem === "Uninsured Subcontractors" ? (
            <div className="overflow-x-auto scrollbar-thin scrollbar-track-gray-100 scrollbar-thumb-gray-300">
              <div className="flex flex-col lg:flex-row min-w-[1200px]">
                {/* Sidebar - always show for Payroll */}
                <div className="w-full lg:w-1/4 lg:min-w-[280px] bg-gray-50 border-b lg:border-b-0 lg:border-r flex-shrink-0">
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1">
                    {getCurrentSidebarItems().map((item) => {
                      const Icon = item.icon;
                      const isActive = item.name === activeSidebarItem;
                      const isCompleted = isSidebarItemCompleted(item.name);
                      const isItemDisabled = isNavigationDisabled(activeTab, item.name) && !isActive;

                      return (
                        <button
                          key={item.name}
                          disabled={isItemDisabled}
                          onClick={() => {
                            handleUserInteraction();
                            setActiveSidebarItem(item.name);
                          }}
                          className={`w-full flex flex-col lg:flex-row items-center lg:items-center gap-2 lg:gap-3 p-3 lg:p-4 text-center lg:text-left border-r border-b lg:border-r-0 lg:border-b border-gray-200 last:border-r-0 lg:last:border-b-0 relative ${
                            isItemDisabled
                              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                              : isActive
                                ? isCompleted
                                  ? "bg-green-600 text-white hover:bg-green-700"
                                  : "bg-blue-600 text-white hover:bg-blue-700"
                                : isCompleted
                                  ? "bg-green-50 text-green-800 hover:bg-gray-100"
                                  : "text-gray-700 hover:bg-gray-100"
                          }`}
                          title={isItemDisabled ? "Complete prior steps to access" : ""}
                          style={{
                            cursor: isItemDisabled ? 'not-allowed' : 'pointer'
                          }}
                        >
                          <Icon className="h-4 w-4 flex-shrink-0" />
                          <span className="text-xs lg:text-sm font-medium lg:flex-1 leading-tight">
                            {item.name}
                          </span>
                          {isCompleted && (
                            <Check className="h-3 w-3 lg:h-4 lg:w-4 lg:ml-2" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Content Area */}
                <div className="flex-1 lg:min-w-[800px]">
                  <div className="border-b border-gray-200 p-4">
                    <div className="flex justify-between items-center">
                      <h2 className="text-lg sm:text-xl font-semibold text-blue-600">
                        {activeSidebarItem === "Principal Payroll Information"
                          ? "Principal Payroll Officers Section"
                          : activeSidebarItem === "Gross Sales Amount"
                            ? "Gross Sales Information"
                            : activeSidebarItem === "Verification" &&
                                activeTab === "Sales"
                              ? "Gross Sales Verification"
                              : activeSidebarItem === "Verification" &&
                                  activeTab === "Payroll"
                                ? "Payroll Verification"
                                : activeSidebarItem === "Verification" &&
                                    activeTab === "Cost"
                                  ? "Cost Verification"
                                  : activeSidebarItem === "Locations"
                                    ? "Business Locations"
                                    : activeSidebarItem === "Cost Amount"
                                      ? "Cost Information"
                                      : activeSidebarItem === "Verifications" &&
                                          activeTab === "Cost"
                                        ? "Cost Verification"
                                        : activeSidebarItem ===
                                            "Insured Subcontractors"
                                          ? "Insured Subcontractors Information"
                                          : activeSidebarItem ===
                                              "Uninsured Subcontractors"
                                            ? "Uninsured Subcontractors Information"
                                            : activeSidebarItem ===
                                                "Policy Questions"
                                              ? "Policy Questions"
                                              : activeSidebarItem}
                      </h2>
                      {getCurrentSidebarItems().length > 1 && (
                        <div className="flex items-center gap-2">
                          <Button
                            variant="secondary"
                            size="sm"
                            className="bg-blue-600 text-white hover:bg-blue-700"
                            onClick={handleSave}
                          >
                            Save
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={handlePrevious}
                            disabled={isPreviousDisabled()}
                          >
                            ← Previous
                          </Button>
                          <Button
                            className="bg-green-600 hover:bg-green-700"
                            size="sm"
                            disabled={!isCurrentSectionValid()}
                            onClick={handleNext}
                          >
                            Next →
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="p-4 sm:p-6">{renderContent()}</div>
                </div>
              </div>
            </div>
          ) : (
            /* Default layout for other sections */
            <div className="flex flex-col lg:flex-row">
              {/* Sidebar - only show if there are subsections */}
              {getCurrentSidebarItems().length > 1 && (
                <div className="w-full lg:w-1/4 bg-gray-50 border-b lg:border-b-0 lg:border-r">
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1">
                    {getCurrentSidebarItems().map((item) => {
                      const Icon = item.icon;
                      const isActive = item.name === activeSidebarItem;
                      const isCompleted = isSidebarItemCompleted(item.name);
                      const isItemDisabled = isNavigationDisabled(activeTab, item.name) && !isActive;

                      return (
                        <button
                          key={item.name}
                          disabled={isItemDisabled}
                          onClick={() => {
                            handleUserInteraction();
                            setActiveSidebarItem(item.name);
                          }}
                          className={`w-full flex flex-col lg:flex-row items-center lg:items-center gap-2 lg:gap-3 p-3 lg:p-4 text-center lg:text-left border-r border-b lg:border-r-0 lg:border-b border-gray-200 last:border-r-0 lg:last:border-b-0 relative ${
                            isItemDisabled
                              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                              : isActive
                                ? isCompleted
                                  ? "bg-green-600 text-white hover:bg-green-700"
                                  : "bg-blue-600 text-white hover:bg-blue-700"
                                : isCompleted
                                  ? "bg-green-50 text-green-800 hover:bg-gray-100"
                                  : "text-gray-700 hover:bg-gray-100"
                          }`}
                          title={isItemDisabled ? "Complete prior steps to access" : ""}
                          style={{
                            cursor: isItemDisabled ? 'not-allowed' : 'pointer'
                          }}
                        >
                          <Icon className="h-4 w-4 flex-shrink-0" />
                          <span className="text-xs lg:text-sm font-medium lg:flex-1 leading-tight">
                            {item.name}
                          </span>
                          {isCompleted && (
                            <Check className="h-3 w-3 lg:h-4 lg:w-4 lg:ml-2" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Content Area */}
              <div className="flex-1">
                <div className="border-b border-gray-200 p-4">
                  <div className="flex justify-between items-center">
                    <h2 className="text-lg sm:text-xl font-semibold text-blue-600">
                      {activeTab === "Final Review"
                        ? "Final Review"
                        : activeSidebarItem === "Verification" &&
                            activeTab === "Payroll"
                          ? "Payroll Verification"
                          : activeSidebarItem === "Verification" &&
                              activeTab === "Cost"
                            ? "Cost Verification"
                            : activeSidebarItem === "Verification" &&
                                activeTab === "Sales"
                              ? "Gross Sales Verification"
                              : activeSidebarItem === "Uninsured Subcontractors"
                                ? "Uninsured Subcontractors Information"
                                : activeSidebarItem === "Insured Subcontractors"
                                  ? "Insured Subcontractors Information"
                                  : activeSidebarItem === "Gross Sales Amount"
                                    ? "Gross Sales Information"
                                    : activeSidebarItem === "Locations"
                                      ? "Business Locations"
                                      : activeSidebarItem === "Cost Amount"
                                        ? "Cost Information"
                                        : activeSidebarItem ===
                                              "Verifications" &&
                                            activeTab === "Cost"
                                          ? "Cost Verification"
                                          : activeSidebarItem ===
                                              "Policy Questions"
                                            ? "Policy Questions"
                                            : activeSidebarItem}
                    </h2>
                    {activeTab !== "Final Review" &&
                      (getCurrentSidebarItems().length > 1 ||
                        activeTab === "Miscellaneous" ||
                        activeTab === "Document Upload") && (
                        <div className="flex items-center gap-2">
                          <Button
                            variant="secondary"
                            size="sm"
                            className="bg-blue-600 text-white hover:bg-blue-700"
                            onClick={handleSave}
                          >
                            Save
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={handlePrevious}
                            disabled={isPreviousDisabled()}
                          >
                            ← Previous
                          </Button>
                          <Button
                            className="bg-green-600 hover:bg-green-700"
                            size="sm"
                            disabled={!isCurrentSectionValid()}
                            onClick={handleNext}
                          >
                            Next →
                          </Button>
                        </div>
                      )}
                  </div>
                </div>
                <div className="p-4 sm:p-6">
                  <div className="overflow-x-auto">{renderContent()}</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Save Success Alert */}
      <CustomAlert
        isOpen={showSaveAlert}
        onClose={() => setShowSaveAlert(false)}
        type="success"
        title=""
        message="✅ Your data has been saved successfully!"
        subMessage="Your session timer has been reset to 20 minutes."
        onConfirm={handleSaveConfirm}
      />

      {/* Logout Confirmation Alert */}
      <CustomAlert
        isOpen={showLogoutAlert}
        onClose={handleLogoutCancel}
        type="confirm"
        title="Confirm Logout"
        message="Are you sure you want to logout?"
        onConfirm={handleLogoutConfirm}
        onCancel={handleLogoutCancel}
        showCancel={true}
      />

      {/* Logout Success Alert */}
      <CustomAlert
        isOpen={showLogoutSuccess}
        onClose={() => setShowLogoutSuccess(false)}
        type="success"
        title=""
        message="You have been successfully logged out."
        subMessage=""
        hideOkButton={true}
        fullScreenBlank={true}
        customContent={
          <div className="mt-4 text-center">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handleLoginRedirect();
              }}
              className="text-blue-600 hover:text-blue-800 underline cursor-pointer font-medium"
            >
              Click here to login again
            </a>
          </div>
        }
      />

      {/* Agent Information Alert */}
      <CustomAlert
        isOpen={showAgentInfo}
        onClose={handleAgentInfoClose}
        type="confirm"
        title=""
        message=""
        hideOkButton={true}
        customContent={
          <div className="space-y-4">
            {/* Header with Icon and Title */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <IdCard className="h-5 w-5 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">
                Agent Information
              </h3>
            </div>

            {/* Agent Details */}
            <div className="space-y-3 text-sm">
              <div className="grid grid-cols-1 gap-3">
                <div>
                  <span className="font-bold text-gray-900">
                    Connie Wallace
                  </span>
                </div>
                <div>
                  <span className="font-bold text-gray-900">
                    A Admin Sons Inc
                  </span>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Address:</span>
                  <span className="text-gray-900 ml-2">300 Passaic Avenue</span>
                </div>
                <div>
                  <span className="font-medium text-gray-700">City:</span>
                  <span className="text-gray-900 ml-2">Fairfield</span>
                </div>
                <div>
                  <span className="font-medium text-gray-700">State:</span>
                  <span className="text-gray-900 ml-2">NJ</span>
                </div>
                <div>
                  <span className="font-medium text-gray-700">ZIP Code:</span>
                  <span className="text-gray-900 ml-2">12345-4569</span>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Phone #:</span>
                  <span className="text-gray-900 ml-2">123-456-7896</span>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Email:</span>
                  <a
                    href="mailto:test@support.com"
                    className="text-blue-600 hover:text-blue-800 underline ml-2"
                  >
                    test@support.com
                  </a>
                </div>
              </div>
            </div>

            {/* Close Button */}
            <div className="mt-6 flex justify-center">
              <button
                onClick={handleAgentInfoClose}
                className="px-8 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Close
              </button>
            </div>
          </div>
        }
      />

      {/* Help? Alert */}
      <CustomAlert
        isOpen={showHelp}
        onClose={handleHelpCancel}
        type="confirm"
        title=""
        message=""
        hideOkButton={true}
        customContent={
          <div className="space-y-4">
            {/* Header with Icon and Title */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <Headphones className="h-5 w-5 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Help?</h3>
            </div>

            {/* Help Content */}
            <div className="space-y-4 text-sm">
              <div>
                <p className="font-bold text-gray-900 mb-3">
                  Need help completing your audit?
                </p>
                <div className="space-y-2">
                  <div>
                    <span className="font-medium text-gray-700">Call: </span>
                    <span className="text-gray-900">123-456-7896</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Email: </span>
                    <a
                      href="mailto:test@support.com"
                      className="text-blue-600 hover:text-blue-800 underline"
                    >
                      test@support.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <p className="text-gray-700 mb-4">
                  Please enter your question or comments into the box below and
                  a representative from the Audit Department will respond.
                </p>
                <p className="text-gray-700 mb-4">
                  Please allow up to 2 business days for a response.
                </p>

                {/* Text Area */}
                <div className="space-y-2">
                  <Textarea
                    value={helpMessage}
                    onChange={(e) => {
                      setHelpMessage(e.target.value);
                      if (helpValidationError && e.target.value.trim()) {
                        setHelpValidationError("");
                      }
                    }}
                    placeholder="Enter your question or comments here..."
                    className="min-h-[100px] resize-none border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                  {helpValidationError && (
                    <p className="text-red-600 text-sm mt-1">
                      {helpValidationError}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex justify-center gap-3">
              <button
                onClick={handleHelpCancel}
                className="px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 text-sm font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
              >
                Cancel
              </button>
              <button
                onClick={handleHelpSend}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Send
              </button>
            </div>
          </div>
        }
      />

      {/* Time Extension Alert */}
      <CustomAlert
        isOpen={showTimeExtension}
        onClose={handleTimeExtensionCancel}
        type="confirm"
        title=""
        message=""
        hideOkButton={true}
        customContent={
          <div className="max-w-2xl max-h-[80vh] overflow-y-auto">
            {/* Header with Icon and Title */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <Clock className="h-5 w-5 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">
                Request a Time Extension
              </h3>
            </div>

            <div className="space-y-4 pr-2">
              <p className="font-bold text-gray-900">
                Need more time to complete your audit?
              </p>

              <div>
                <p className="font-bold text-gray-900 mb-2">Please Read</p>
                <p className="text-sm text-gray-700 mb-4">
                  If you need more time to complete your audit for a valid
                  reason. You can do so by filling in a short reason why you
                  need more time and clicking the "Extend Due Date" button
                  below.
                </p>
                <p className="text-sm text-gray-700 mb-4">
                  The Current Audit Due Date reflects when you need to complete
                  your audit. The Extended Audit Due Date will be the new due
                  date once you have requested a time extension.
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-sm text-gray-700">
                  <span className="font-medium">Current Audit Due Date:</span>{" "}
                  10/15/2024
                </p>
                <p className="text-sm text-gray-700">
                  <span className="font-medium">Extended Audit Due Date:</span>{" "}
                  10/25/2024
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Please verify your email address
                  </label>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-700">Email:</span>
                    <input
                      type="email"
                      value={timeExtensionEmail}
                      onChange={(e) => setTimeExtensionEmail(e.target.value)}
                      className="flex-1 px-3 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Please verify your Name
                  </label>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-700">Contact:</span>
                    <input
                      type="text"
                      value={timeExtensionContact}
                      onChange={(e) => setTimeExtensionContact(e.target.value)}
                      className="flex-1 px-3 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Please fill in a reason you need more time to complete your
                    audit
                  </label>
                  <textarea
                    value={timeExtensionReason}
                    onChange={(e) => setTimeExtensionReason(e.target.value)}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter your reason here..."
                  />
                  {timeExtensionError && (
                    <p className="text-red-600 text-sm mt-1">
                      {timeExtensionError}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex justify-center gap-3">
              <button
                onClick={handleTimeExtensionCancel}
                className="px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 text-sm font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
              >
                Cancel
              </button>
              <button
                onClick={handleTimeExtensionSubmit}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Extend Due Date
              </button>
            </div>
          </div>
        }
      />

      {/* FAQ Alert */}
      <CustomAlert
        isOpen={showFAQ}
        onClose={handleFAQClose}
        type="confirm"
        title=""
        message=""
        hideOkButton={true}
        customContent={
          <div className="space-y-4 max-w-4xl">
            {/* Header with Icon and Title */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <MessageCircleQuestion className="h-5 w-5 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">
                Frequently Asked Questions
              </h3>
            </div>

            {/* Tab Navigation */}
            <div className="flex border-b border-gray-200 mb-6">
              {[1, 2, 3, 4].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFaqActiveTab(tab)}
                  className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                    faqActiveTab === tab
                      ? "border-blue-600 text-blue-600"
                      : "border-transparent text-gray-600 hover:text-gray-800"
                  }`}
                >
                  Page {tab}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="max-h-96 overflow-y-auto text-sm space-y-4">
              {faqActiveTab === 1 && (
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      Why is an audit necessary?
                    </h4>
                    <p className="text-gray-700">
                      Your policy was estimated based on criteria at policy
                      inception. Audits are performed after your policy has
                      expired to determine the actual exposure. When the
                      information obtained from the audit, your carrier is able
                      to properly adjust the premium for your policy.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      What information is needed to complete the audit?
                    </h4>
                    <p className="text-gray-700">
                      Depending on the policy type, the auditor will need some
                      or all of the following reports: State and Federal
                      Unemployment Returns, payroll journals, individual
                      earnings records, general ledger, cash disbursement
                      journals, check register, certificates of insurance,
                      financial statements such as profit and loss statement,
                      income statement, balance sheet, trial balance, and/or a
                      tax return.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      Financial statements contain sensitive information. Is it
                      really necessary to provide this information?
                    </h4>
                    <p className="text-gray-700">
                      The requirements regarding premium audits have changed
                      drastically in the past few years. Financial are necessary
                      to the audit process as they contain infromation vital to
                      acuurately assessing the business being audited. A
                      financial report such as a profit and loss statement or an
                      income statement helps to summarize the various types of
                      accounts in the General Ledger. This aides the auditor in
                      more efficiently identifying the accounts that may contain
                      subcontract, contract or casual labour without having to
                      review the general ledger in its entirety. It also assists
                      the auditor in verifying the total payroll when leased
                      payroll is utilized.
                    </p>
                  </div>
                </div>
              )}

              {faqActiveTab === 2 && (
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      My coverage has been cancelled or is now with a new
                      carrier. Do I still need to do an audit?
                    </h4>
                    <p className="text-gray-700">
                      Yes. Audits are conducted for the period of time that
                      coverage was provided for your business. The audit will
                      encompass only that period of time which is subject to
                      premium adjustment.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      My coverage was replaced prior to the period you are
                      requesting. What do I need to provide as proof?
                    </h4>
                    <p className="text-gray-700">
                      A declarations page from the new carrier showing the
                      policy dates, policy number and the name of the carrier,
                      or a Letter of Assumption from the new carrier showing the
                      same information.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      The auditor has asked for "Gross Payroll". What does that
                      include?
                    </h4>
                    <p className="text-gray-700">
                      Gross payroll includes regular pay, overtime, tips,
                      gratuities, bonuses, PTO, vacation, sick pay, all pre-tax
                      items such as 401k, Sec 125 Cafeteria Plans, and other
                      pre-tax insurance and investment plans, housing allowances
                      or fair market value for housing provided, and full
                      officer compensation.
                    </p>
                  </div>
                </div>
              )}

              {faqActiveTab === 3 && (
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      The auditor has asked for "Gross Sales". What does that
                      include?
                    </h4>
                    <p className="text-gray-700">
                      Gross sales includes the revenue for all goods or products
                      sold, manufactured, or distributed, certain operations
                      performed, and item rental. There are available deductions
                      from gross sales which include sales tax, returns and
                      allowances, certain finance charges, and shipping or
                      freight assuming those are shown as separate line item
                      charges on billing invoices to customers.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      I have a General Liability policy, and all of my
                      subcontractors are insured. Why do I have to pay premium
                      for "Insured Subcontractors"?
                    </h4>
                    <p className="text-gray-700">
                      The premium you pay for "Insured Subcontractors" is not
                      intended to extend coverage to those subcontractors. It is
                      a measure of the vicarious liability that exists when
                      utilizing adequately insured subcontractors. "Vicarious
                      Liability" arises when the actions of the subcontractor
                      result in a general liability claim that exposes the
                      insurer to legal costs and potential judgments against the
                      hiring contractor.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      Will the auditor be able to determine if we owe money or
                      are due a refund?
                    </h4>
                    <p className="text-gray-700">
                      No. The auditor is not provided information for premium,
                      payments, etc., and is not able to calculate that
                      information. The auditor is able to provide you with the
                      net chargeable amounts by classification, which you will
                      be able to compare to policy estimates to assist you in
                      determining the overall outcome of the audit.
                    </p>
                  </div>
                </div>
              )}

              {faqActiveTab === 4 && (
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      Am I able to navigate through the screens to see what is
                      needed before I start entering information?
                    </h4>
                    <p className="text-gray-700">
                      Yes. You may sign in as many times as necessary. Your
                      access is only removed once you press the SUBMIT AUDIT
                      button.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      What is the best way to ensure my entered data has been
                      saved?
                    </h4>
                    <p className="text-gray-700">
                      Press the NEXT button until you move past the section you
                      are in. You will see the countdown timer reset to 20
                      minutes and the completion progress advance to the next
                      section.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* OK Button */}
            <div className="mt-6 flex justify-center">
              <button
                onClick={handleFAQClose}
                className="px-8 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                OK
              </button>
            </div>
          </div>
        }
      />

      {/* Success Toast for Time Extension */}
      {showExtensionSuccess && (
        <div className="fixed top-4 right-4 z-50 bg-green-500 text-white px-6 py-3 rounded-md shadow-lg flex items-center gap-2">
          <Check className="h-5 w-5" />
          <span>Your Audit Due Date has been successfully extended!</span>
        </div>
      )}

      {/* Upload Progress Modal */}
      {showUploadModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Upload className="h-5 w-5 text-blue-600" />
              Uploading...
            </h3>

            <div className="space-y-4">
              {/* Upload Statistics in Horizontal Layout */}
              <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
                {/* Current File */}
                <div className="col-span-2">
                  <span className="font-medium text-gray-700">
                    Current File:{" "}
                  </span>
                  <span className="text-gray-600 truncate">
                    {currentUploadFile}
                  </span>
                </div>

                {/* Total Size */}
                <div>
                  <span className="font-medium text-gray-700">
                    Total Size:{" "}
                  </span>
                  <span className="text-gray-600">
                    {formatFileSize(uploadStats.totalSize)}
                  </span>
                </div>

                {/* Uploaded Size */}
                <div>
                  <span className="font-medium text-gray-700">
                    Uploaded Size:{" "}
                  </span>
                  <span className="text-gray-600">
                    {formatFileSize(uploadStats.uploadedSize)}
                  </span>
                </div>

                {/* Elapsed Time */}
                <div>
                  <span className="font-medium text-gray-700">
                    Elapsed Time:{" "}
                  </span>
                  <span className="text-gray-600">
                    {formatUploadTime(uploadStats.elapsedTime)}
                  </span>
                </div>

                {/* Estimated Time */}
                <div>
                  <span className="font-medium text-gray-700">
                    Estimated Time:{" "}
                  </span>
                  <span className="text-gray-600">
                    {formatUploadTime(uploadStats.estimatedTime)}
                  </span>
                </div>

                {/* Speed */}
                <div className="col-span-2">
                  <span className="font-medium text-gray-700">Speed: </span>
                  <span className="text-gray-600">
                    {formatSpeed(uploadStats.speed)}
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Progress
                </label>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-600 mt-1">
                  {Math.round(uploadProgress)}%
                </p>
              </div>

              {/* Document Type Dropdown */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Please Select Document Type
                </label>
                <select
                  value={selectedDocumentType}
                  onChange={(e) => setSelectedDocumentType(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md text-sm"
                >
                  <option value="">Select document type...</option>
                  <option value="payroll-tax">
                    Quarterly State and Federal payroll tax reports
                  </option>
                  <option value="payroll-records">
                    Individual Payroll and Overtime Records on a
                    Quarterly/Monthly/Weekly basis
                  </option>
                  <option value="cash-disbursements">
                    Cash Disbursements Journal, General Ledger, or check
                    stubs/checkbook
                  </option>
                  <option value="subcontractor-amounts">
                    Amounts paid to subcontractors summarized for the audit
                    period (separating labor and materials)
                  </option>
                  <option value="certificates">
                    Certificates of Insurance for EACH Subcontractor (Covering
                    Your Entire Policy Period)
                  </option>
                  <option value="sales-receipts">
                    Sales or Receipts Journal, Sales Tax reports, or other
                    receipts records
                  </option>
                  <option value="tax-returns">
                    Copy of most recent Business Tax Return Forms
                  </option>
                  <option value="profit-loss">
                    Profit/Loss Statement or Income Statement
                  </option>
                </select>
              </div>

              {/* OK Button */}
              <div className="flex justify-end mt-6">
                <Button
                  onClick={handleUploadComplete}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6"
                  disabled={uploadProgress < 100}
                >
                  OK
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Error Modal */}
      {showErrorModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold text-red-600 mb-4">
              File Upload Error!
            </h3>

            <div className="mb-6">
              <p className="text-sm text-gray-700">{errorMessage}</p>
            </div>

            <div className="flex justify-end">
              <Button
                onClick={handleCloseErrorModal}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6"
              >
                OK
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Incomplete Sections Alert Modal */}
      {showIncompleteAlert && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold text-red-600 mb-4">
              Please go back and complete the below section(s)
            </h3>

            <div className="mb-6">
              <p className="text-sm font-medium text-gray-700 mb-3">
                Unfinished Sections:
              </p>
              <ul className="space-y-1">
                {incompleteSections.map((section, index) => (
                  <li key={index} className="text-sm text-gray-600">
                    • {section}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex justify-end">
              <Button
                onClick={handleIncompleteAlertClose}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6"
              >
                OK
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Completion Alert Modal */}
      {showCompletionAlert && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold text-green-600 mb-4">
              Complete
            </h3>

            <div className="mb-6">
              <p className="text-sm text-gray-700">
                You have completed all sections. Please review the next page and
                print a copy for your records. Please submit the audit by
                clicking on the green 'Submit Audit' button at the top of this
                screen.
              </p>
            </div>

            <div className="flex justify-end">
              <Button
                onClick={handleCompletionAlertClose}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6"
              >
                OK
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Session Expired Screen */}
      <CustomAlert
        isOpen={showSessionExpiredMessage}
        onClose={() => setShowSessionExpiredMessage(false)}
        type="success"
        title=""
        message="Your session has expired due to inactivity for security reasons."
        subMessage=""
        hideOkButton={true}
        fullScreenBlank={true}
        customContent={
          <div className="mt-4 text-center">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handleSessionExpiredRedirect();
              }}
              className="text-blue-600 hover:text-blue-800 underline cursor-pointer font-medium"
            >
              Click here to login again
            </a>
          </div>
        }
      />
    </div>
  );
};
