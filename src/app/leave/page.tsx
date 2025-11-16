"use client";

import { useState } from "react";
import { useAppContext } from "@/contexts/app-provider";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { LeaveRequestForm } from "@/components/leave-request-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format, parseISO } from "date-fns";
import { Skeleton } from "@/components/ui/skeleton";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";

export default function LeavePage() {
    const { employees, leaveRequests, loading, updateLeaveRequestStatus, getEmployeeName } = useAppContext();
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const getEmployeeNameById = (employeeId: string) => {
        const employee = employees.find(e => e.id === employeeId);
        return employee ? employee.name : "Unknown Employee";
    };

    const sortedLeaveRequests = [...leaveRequests].sort((a,b) => parseISO(b.startDate).getTime() - parseISO(a.startDate).getTime());

    const statusBadgeVariant = {
        Pending: "secondary",
        Approved: "default",
        Rejected: "destructive",
    } as const;

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                <h1 className="text-3xl font-bold">Leave Management</h1>
                <p className="text-muted-foreground">
                    Review and manage employee leave requests.
                </p>
                </div>
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                    <Button variant="default">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    New Leave Request
                    </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                    <DialogTitle>Submit Leave Request</DialogTitle>
                    </DialogHeader>
                    <LeaveRequestForm setOpen={setIsDialogOpen} />
                </DialogContent>
                </Dialog>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Leave Requests</CardTitle>
                    <CardDescription>
                        {leaveRequests.length > 0 
                            ? "A list of all submitted leave requests." 
                            : "No leave requests have been submitted yet."}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Employee</TableHead>
                                <TableHead>Start Date</TableHead>
                                <TableHead>End Date</TableHead>
                                <TableHead>Reason</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {loading.leave ? (
                                [...Array(3)].map((_, i) => (
                                    <TableRow key={i}>
                                        <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                                        <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                                        <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                                        <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                                        <TableCell><Skeleton className="h-6 w-20 rounded-full" /></TableCell>
                                        <TableCell className="text-right"><Skeleton className="h-8 w-8 ml-auto" /></TableCell>
                                    </TableRow>
                                ))
                            ) : sortedLeaveRequests.length > 0 ? (
                                sortedLeaveRequests.map((request) => (
                                <TableRow key={request.id}>
                                    <TableCell className="font-medium">{getEmployeeNameById(request.employeeId)}</TableCell>
                                    <TableCell>{format(parseISO(request.startDate), "MMMM d, yyyy")}</TableCell>
                                    <TableCell>{format(parseISO(request.endDate), "MMMM d, yyyy")}</TableCell>
                                    <TableCell className="max-w-xs truncate">{request.reason}</TableCell>
                                    <TableCell>
                                        <Badge variant={statusBadgeVariant[request.status]}>
                                            {request.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                    {request.status === 'Pending' && (
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" className="h-8 w-8 p-0">
                                                    <span className="sr-only">Open menu</span>
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem onClick={() => updateLeaveRequestStatus(request.id, 'Approved')}>
                                                    Approve
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => updateLeaveRequestStatus(request.id, 'Rejected')}>
                                                    Reject
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                     )}
                                    </TableCell>
                                </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={6} className="h-24 text-center">
                                        No leave requests found.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
