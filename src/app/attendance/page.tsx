"use client";

import { useState } from "react";
import { useAppContext } from "@/contexts/app-provider";
import { format, parseISO } from 'date-fns';
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

export default function AttendancePage() {
    const { employees, attendanceRecords, markAttendance, loading } = useAppContext();
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
    const dateStr = format(selectedDate || new Date(), 'yyyy-MM-dd');

    const handleAttendanceChange = (employeeId: string, status: "Present" | "Absent") => {
        markAttendance(employeeId, dateStr, status);
    };

    const getAttendanceStatus = (employeeId: string, date: string) => {
        return attendanceRecords?.find(r => r.employeeId === employeeId && r.date === date)?.status;
    };
    
    const getEmployeeName = (employeeId: string) => {
        return employees?.find(e => e.id === employeeId)?.name || "Unknown Employee";
    }

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold">Attendance</h1>
                <p className="text-muted-foreground">Mark and view employee attendance.</p>
            </div>
            <Tabs defaultValue="mark" className="w-full">
                <TabsList>
                    <TabsTrigger value="mark">Mark Attendance</TabsTrigger>
                    <TabsTrigger value="records">View Records</TabsTrigger>
                </TabsList>
                <TabsContent value="mark" className="mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Mark Attendance for {format(selectedDate || new Date(), 'MMMM d, yyyy')}</CardTitle>
                            <CardDescription>Select "Present" or "Absent" for each employee.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6 pt-6">
                             <Popover>
                                <PopoverTrigger asChild>
                                    <Button
                                    variant={"outline"}
                                    className={cn(
                                        "w-[280px] justify-start text-left font-normal",
                                        !selectedDate && "text-muted-foreground"
                                    )}
                                    >
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {selectedDate ? format(selectedDate, "PPP") : <span>Pick a date</span>}
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0">
                                    <Calendar
                                    mode="single"
                                    selected={selectedDate}
                                    onSelect={setSelectedDate}
                                    initialFocus
                                    />
                                </PopoverContent>
                            </Popover>
                            <div className="space-y-4">
                                {loading.employees ? (
                                    <div className="space-y-4">
                                        {[...Array(3)].map((_, i) => (
                                            <div key={i} className="flex items-center justify-between rounded-lg border p-4">
                                                <Skeleton className="h-5 w-24" />
                                                <div className="flex gap-4">
                                                   <Skeleton className="h-5 w-20" />
                                                   <Skeleton className="h-5 w-20" />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : employees && employees.length > 0 ? (
                                    employees.map(employee => (
                                        <div key={employee.id} className="flex items-center justify-between rounded-lg border p-4">
                                            <p className="font-medium">{employee.name}</p>
                                            <RadioGroup
                                                value={getAttendanceStatus(employee.id, dateStr)}
                                                onValueChange={(status: "Present" | "Absent") => handleAttendanceChange(employee.id, status)}
                                                className="flex gap-4"
                                            >
                                                <div className="flex items-center space-x-2">
                                                    <RadioGroupItem value="Present" id={`present-${employee.id}`} />
                                                    <Label htmlFor={`present-${employee.id}`}>Present</Label>
                                                </div>
                                                <div className="flex items-center space-x-2">
                                                    <RadioGroupItem value="Absent" id={`absent-${employee.id}`} />
                                                    <Label htmlFor={`absent-${employee.id}`}>Absent</Label>
                                                </div>
                                            </RadioGroup>
                                        </div>
                                    ))
                                ) : (
                                    <p>No employees to mark attendance for.</p>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="records" className="mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Attendance History</CardTitle>
                            <CardDescription>A log of all attendance records.</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <Table>
                                <TableHeader>
                                    <TableRow>
                                    <TableHead>Employee</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Status</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {loading.attendance ? (
                                        [...Array(5)].map((_, i) => (
                                            <TableRow key={i}>
                                                <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                                                <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                                                <TableCell><Skeleton className="h-6 w-20 rounded-full" /></TableCell>
                                            </TableRow>
                                        ))
                                    ) : attendanceRecords && attendanceRecords.length > 0 ? (
                                        [...attendanceRecords].sort((a,b) => parseISO(b.date).getTime() - parseISO(a.date).getTime()).map(record => (
                                            <TableRow key={record.id}>
                                                <TableCell className="font-medium">{getEmployeeName(record.employeeId)}</TableCell>
                                                <TableCell>{format(parseISO(record.date), 'MMMM d, yyyy')}</TableCell>
                                                <TableCell>
                                                    <Badge variant={record.status === "Present" ? "secondary" : "destructive"}>
                                                        {record.status}
                                                    </Badge>
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    ) : (
                                        <TableRow>
                                            <TableCell colSpan={3} className="h-24 text-center">
                                                No attendance records found.
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
