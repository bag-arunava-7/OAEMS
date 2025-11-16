export type Employee = {
  id: string;
  name: string;
  department: string;
  designation: string;
  basicSalary: number; // Monthly basic salary
};

export type AttendanceRecord = {
  id: string;
  employeeId: string;
  date: string; // YYYY-MM-DD
  status: "Present" | "Absent";
};

export type Payroll = {
  employeeId: string;
  basicSalary: number;
  allowances: number;
  deductions: number;
  netSalary: number;
  month: string; // YYYY-MM
};

export type LeaveRequest = {
  id: string;
  employeeId: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  reason: string;
  status: "Pending" | "Approved" | "Rejected";
};
