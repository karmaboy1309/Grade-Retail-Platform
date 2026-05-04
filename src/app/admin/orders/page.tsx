import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ShoppingCart } from "lucide-react";

export default function OrdersPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Order History</h2>
          <p className="text-slate-500">View and manage past transactions from the POS.</p>
        </div>
      </div>
      
      <Card className="border-slate-200 dark:border-slate-800 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center">
            <ShoppingCart className="w-5 h-5 mr-2 text-indigo-600" />
            Recent Orders
          </CardTitle>
          <CardDescription>
            This section will contain a list of all historical sales, searchable by receipt ID or date.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl flex items-center justify-center text-slate-400">
            [ Orders Data Table Placeholder ]
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
