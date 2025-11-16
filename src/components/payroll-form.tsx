"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAppContext } from "@/contexts/app-provider";
import { format } from "date-fns";

const formSchema = z.object({
  employeeId: z.string().nonempty("Employee is required."),
  basicSalary: z.coerce.number().positive("Basic salary must be positive."),
  allowances: z.coerce.number().min(0, "Allowances cannot be negative."),
  deductions: z.coerce.number().min(0, "Deductions cannot be negative."),
});

type PayrollFormValues = z.infer<typeof formSchema>;

export function PayrollForm({ setOpen }: { setOpen: (open: boolean) => void }) {
  const { employees, addPayroll } = useAppContext();

  const form = useForm<PayrollFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      allowances: 0,
      deductions: 0,
    },
  });
  
  const selectedEmployeeId = form.watch("employeeId");
  const employee = employees.find(e => e.id === selectedEmployeeId);

  function onSubmit(values: PayrollFormValues) {
    const netSalary = values.basicSalary + values.allowances - values.deductions;
    const newPayroll = {
      ...values,
      netSalary,
      month: format(new Date(), 'yyyy-MM'),
    };
    addPayroll(newPayroll);
    setOpen(false);
    form.reset();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="employeeId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Employee</FormLabel>
              <Select onValueChange={(value) => {
                field.onChange(value);
                const selectedEmp = employees.find(e => e.id === value);
                if (selectedEmp) {
                  form.setValue("basicSalary", selectedEmp.basicSalary);
                }
              }} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select an employee" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {employees.map(emp => (
                    <SelectItem key={emp.id} value={emp.id}>
                      {emp.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="basicSalary"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Basic Salary</FormLabel>
              <FormControl>
                <Input type="number" placeholder="Enter basic salary" {...field} readOnly={!!employee}/>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="allowances"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Allowances</FormLabel>
              <FormControl>
                <Input type="number" placeholder="Enter total allowances" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="deductions"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Deductions</FormLabel>
              <FormControl>
                <Input type="number" placeholder="Enter total deductions" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {selectedEmployeeId && (
            <div className="!mt-6 space-y-1 rounded-lg bg-muted p-3">
                <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Net Salary:</span>
                    <span className="font-semibold">
                        {new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(
                           (form.getValues("basicSalary") || 0) + (form.getValues("allowances") || 0) - (form.getValues("deductions") || 0)
                        )}
                    </span>
                </div>
                <p className="text-xs text-muted-foreground">(Basic + Allowances - Deductions)</p>
            </div>
        )}

        <Button type="submit" className="w-full !mt-6" variant="default">Add Payroll</Button>
      </form>
    </Form>
  );
}
