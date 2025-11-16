
"use client";

import React, { createContext, useContext, ReactNode, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import type { Employee, AttendanceRecord, Payroll, LeaveRequest } from "@/lib/definitions";

// Initial mock data
const initialEmployees: Employee[] = [];
const initialAttendance: AttendanceRecord[] = [];
const initialPayrolls: Payroll[] = [];
const initialLeaveRequests: LeaveRequest[] = [];

// Simulated User
const simulatedUser = {
    name: "Admin User",
    email: "admin@staffhub.com",
};

interface AppContextType {
  user: typeof simulatedUser | null;
  login: () => void;
  logout: () => void;
  employees: Employee[];
  addEmployee: (employee: Omit<Employee, "id">) => void;
  removeEmployee: (employeeId: string) => void;
  attendanceRecords: AttendanceRecord[];
  markAttendance: (employeeId: string, date: string, status: "Present" | "Absent") => void;
  payrolls: Payroll[];
  addPayroll: (payroll: Payroll) => void;
  leaveRequests: LeaveRequest[];
  addLeaveRequest: (request: Omit<LeaveRequest, "id" | "status">) => void;
  updateLeaveRequestStatus: (requestId: string, status: "Approved" | "Rejected") => void;
  loading: {
    employees: boolean;
    attendance: boolean;
    payrolls: boolean;
    leave: boolean;
  };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<typeof simulatedUser | null>(null);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);
  const [payrolls, setPayrolls] = useState<Payroll[]>(initialPayrolls);
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>(initialLeaveRequests);
  const [loading, setLoading] = useState({ employees: true, attendance: true, payrolls: true, leave: true });
  const router = useRouter();

  useEffect(() => {
    // Simulate checking auth status
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    if (isLoggedIn) {
        setUser(simulatedUser);
    } else {
        router.push("/login");
    }
  }, [router]);

  useEffect(() => {
    if(user) {
        // Simulate fetching data
        const timer = setTimeout(() => {
        setEmployees(initialEmployees);
        setAttendanceRecords(initialAttendance);
        setPayrolls(initialPayrolls);
        setLeaveRequests(initialLeaveRequests);
        setLoading({ employees: false, attendance: false, payrolls: false, leave: false });
        }, 1000); // 1 second delay
        return () => clearTimeout(timer);
    }
  }, [user]);

  const login = () => {
    localStorage.setItem("isLoggedIn", "true");
    setUser(simulatedUser);
    router.push("/dashboard");
  };

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    setUser(null);
    router.push("/login");
  };
  
  const addEmployee = (employee: Omit<Employee, "id">) => {
    const newEmployee = { ...employee, id: (Math.random() + 1).toString(36).substring(7) };
    setEmployees(prev => [...prev, newEmployee]);
  };

  const removeEmployee = (employeeId: string) => {
    setEmployees(prev => prev.filter(e => e.id !== employeeId));
  };
  
  const markAttendance = (employeeId: string, date: string, status: "Present" | "Absent") => {
    // Check if a record for this employee and date already exists
    const existingRecordIndex = attendanceRecords.findIndex(
      record => record.employeeId === employeeId && record.date === date
    );

    if (existingRecordIndex > -1) {
      // Update existing record
      const updatedRecords = [...attendanceRecords];
      updatedRecords[existingRecordIndex].status = status;
      setAttendanceRecords(updatedRecords);
    } else {
      // Add new record
      const newRecord: AttendanceRecord = {
        id: `att-${Date.now()}`,
        employeeId,
        date,
        status,
      };
      setAttendanceRecords(prev => [...prev, newRecord]);
    }
  };

  const addPayroll = (payroll: Payroll) => {
    setPayrolls(prev => [...prev, payroll]);
  };

  const addLeaveRequest = (request: Omit<LeaveRequest, "id" | "status">) => {
    const newRequest: LeaveRequest = {
      ...request,
      id: `leave-${Date.now()}`,
      status: "Pending",
    };
    setLeaveRequests(prev => [newRequest, ...prev]);
  };

  const updateLeaveRequestStatus = (requestId: string, status: "Approved" | "Rejected") => {
    setLeaveRequests(prev => prev.map(req => 
      req.id === requestId ? { ...req, status } : req
    ));
  };

  const value = {
    user,
    login,
    logout,
    employees,
    addEmployee,
    removeEmployee,
    attendanceRecords,
    markAttendance,
    payrolls,
    addPayroll,
    leaveRequests,
    addLeaveRequest,
    updateLeaveRequestStatus,
    loading
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
}
