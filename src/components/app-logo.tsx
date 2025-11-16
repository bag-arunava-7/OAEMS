import { cn } from "@/lib/utils";

export function AppLogo({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("flex items-center", className)} {...props}>
      <h1 className="text-xl font-bold tracking-tight">StaffHub</h1>
    </div>
  );
}
