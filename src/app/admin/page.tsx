import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { DollarSign, ShoppingCart, Package, TrendingUp, AlertCircle } from "lucide-react";
import { useAppStore } from "@/store/appStore";

export default function AdminDashboard() {
  const { products, orders, grossSales, itemsSold } = useAppStore();

  const LOW_STOCK_ALERTS = products.filter(p => p.stock_quantity <= p.low_stock_threshold);
  
  // Basic mock best sellers logic based on products list just for display
  const BEST_SELLERS = [...products].sort((a, b) => b.price - a.price).slice(0, 5).map((p, i) => ({
    id: p.id,
    name: p.name,
    sold: 45 - (i * 5), // Mock decreasing sold count
    revenue: p.price * (45 - (i * 5))
  }));

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* KPI Cards */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="border-slate-200 shadow-sm dark:border-slate-800 dark:bg-slate-900/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500 dark:text-slate-400">Gross Sales (Today)</CardTitle>
            <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-full">
              <DollarSign className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold tracking-tight">${grossSales.toFixed(2)}</div>
            <p className="text-xs text-emerald-600 font-medium mt-1 flex items-center">
              <TrendingUp className="w-3 h-3 mr-1" /> +12.5% from yesterday
            </p>
          </CardContent>
        </Card>
        
        <Card className="border-slate-200 shadow-sm dark:border-slate-800 dark:bg-slate-900/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Orders (Today)</CardTitle>
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-full">
              <ShoppingCart className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold tracking-tight">{orders.length + 42}</div>
            <p className="text-xs text-slate-500 mt-1">
              across all cashiers
            </p>
          </CardContent>
        </Card>
        
        <Card className="border-slate-200 shadow-sm dark:border-slate-800 dark:bg-slate-900/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500 dark:text-slate-400">Items Sold (Today)</CardTitle>
            <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-full">
              <Package className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold tracking-tight">{itemsSold}</div>
            <p className="text-xs text-slate-500 mt-1">
              Average {orders.length ? (itemsSold / (orders.length + 42)).toFixed(1) : "3.0"} items/order
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-7">
        {/* Best Sellers */}
        <Card className="md:col-span-4 border-slate-200 shadow-sm dark:border-slate-800 dark:bg-slate-900/50">
          <CardHeader>
            <CardTitle>Top Best Sellers</CardTitle>
            <CardDescription>Highest volume items over the last 30 days.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {BEST_SELLERS.map((item, index) => (
                <div key={item.id} className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-sm text-slate-500 mr-4">
                    {index + 1}
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">{item.name}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {item.sold} units sold
                    </p>
                  </div>
                  <div className="font-medium text-sm">
                    ${item.revenue.toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Low Stock Alerts */}
        <Card className="md:col-span-3 border-slate-200 shadow-sm dark:border-slate-800 dark:bg-slate-900/50 border-rose-100 dark:border-rose-900/30">
          <CardHeader>
            <CardTitle className="flex items-center text-rose-600 dark:text-rose-400">
              <AlertCircle className="w-5 h-5 mr-2" />
              Low Stock Alerts
            </CardTitle>
            <CardDescription>Items at or below their low stock threshold.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {LOW_STOCK_ALERTS.map(item => (
                <div key={item.id} className="flex items-center justify-between p-4 bg-rose-50 dark:bg-rose-950/20 rounded-xl border border-rose-100 dark:border-rose-900/30">
                  <div className="space-y-1">
                    <p className="font-semibold text-sm text-rose-900 dark:text-rose-200">{item.name}</p>
                    <p className="text-xs text-rose-600 dark:text-rose-400">Threshold: {item.threshold}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-black text-rose-600 dark:text-rose-400">{item.stock}</p>
                    <p className="text-xs text-rose-500">remaining</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
      
    </div>
  );
}
