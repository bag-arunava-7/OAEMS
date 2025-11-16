"use client";

import { useState, useMemo } from "react";
import { useAppContext } from "@/contexts/app-provider";
import { format } from 'date-fns';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableFooter,
} from "@/components/ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { Payroll } from "@/lib/definitions";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { PayrollForm } from "@/components/payroll-form";

const formatCurrency = (amount: number) => new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
}).format(amount);


export default function PayrollPage() {
    const { payrolls, employees } = useAppContext();
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const getEmployeeName = (employeeId: string) => {
        return employees?.find(e => e.id === employeeId)?.name || "Unknown Employee";
    }

    const totals = useMemo(() => {
        return payrolls.reduce((acc, curr) => {
            acc.basic += curr.basicSalary;
            acc.allowances += curr.allowances;
            acc.deductions += curr.deductions;
            acc.net += curr.netSalary;
            return acc;
        }, { basic: 0, allowances: 0, deductions: 0, net: 0 });
    }, [payrolls]);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Payroll</h1>
          <p className="text-muted-foreground">
            Manually add and view payroll for your employees.
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="default">
              <PlusCircle className="mr-2 h-4 w-4" />
              Add Payroll Entry
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add Payroll Entry</DialogTitle>
            </DialogHeader>
            <PayrollForm setOpen={setIsDialogOpen} />
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
            <CardTitle>Payroll for {format(new Date(), 'MMMM yyyy')}</CardTitle>
            <CardDescription>
                {payrolls.length > 0 ? "Below are the payroll entries you have added." : "No payroll data to display. Click 'Add Payroll Entry' to start."}
            </CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Employee</TableHead>
                        <TableHead className="text-right">Basic Salary</TableHead>
                        <TableHead className="text-right">Allowances</TableHead>
                        <TableHead className="text-right">Deductions</TableHead>
                        <TableHead className="text-right font-bold">Final Salary</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {payrolls.length > 0 ? payrolls.map((payroll) => (
                        <TableRow key={`${payroll.employeeId}-${payroll.month}`}>
                            <TableCell className="font-medium">{getEmployeeName(payroll.employeeId)}</TableCell>
                            <TableCell className="text-right">{formatCurrency(payroll.basicSalary)}</TableCell>
                            <TableCell className="text-right text-green-600">{formatCurrency(payroll.allowances)}</TableCell>
                            <TableCell className="text-right text-destructive">{formatCurrency(payroll.deductions)}</TableCell>
                            <TableCell className="text-right font-semibold">{formatCurrency(payroll.netSalary)}</TableCell>
                        </TableRow>
                    )) : (
                        <TableRow>
                            <TableCell colSpan={5} className="h-24 text-center">
                                No payroll data added yet.
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
                {payrolls.length > 0 && (
                    <TableFooter>
                        <TableRow>
                            <TableCell className="font-bold">Totals</TableCell>
                            <TableCell className="text-right font-bold">{formatCurrency(totals.basic)}</TableCell>
                            <TableCell className="text-right font-bold text-green-600">{formatCurrency(totals.allowances)}</TableCell>
                            <TableCell className="text-right font-bold text-destructive">{formatCurrency(totals.deductions)}</TableCell>
                            <TableCell className="text-right font-bold">{formatCurrency(totals.net)}</TableCell>
                        </TableRow>
                    </TableFooter>
                )}
            </Table>
        </CardContent>
      </Card>
    </div>
  );
}
