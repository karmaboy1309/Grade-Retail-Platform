import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Users } from "lucide-react";

export default function StaffPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Staff Management</h2>
          <p className="text-slate-500">Manage cashier accounts and administrative access.</p>
        </div>
      </div>
      
      <Card className="border-slate-200 dark:border-slate-800 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Users className="w-5 h-5 mr-2 text-emerald-600" />
            Team Members
          </CardTitle>
          <CardDescription>
            This section will allow you to create, edit, and revoke access for staff members.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl flex items-center justify-center text-slate-400">
            [ Staff Directory Placeholder ]
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
