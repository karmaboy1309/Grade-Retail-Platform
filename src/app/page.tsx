import Link from "next/link";
import { ArrowRight, ShoppingBag, BarChart3, Settings } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-4">
      <div className="max-w-3xl w-full text-center space-y-8">
        <div className="inline-flex items-center justify-center p-4 bg-blue-100 dark:bg-blue-900/30 rounded-full mb-4">
          <ShoppingBag className="w-12 h-12 text-blue-600 dark:text-blue-400" />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-slate-900 dark:text-white">
          Unified <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Retail Platform</span>
        </h1>
        
        <p className="text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
          The ultimate point-of-sale and inventory management system designed to eliminate stock mismatches and drive sales.
        </p>

        <div className="flex justify-center pt-8">
          <Link href="/login" className="group relative flex items-center justify-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg hover:shadow-blue-600/25 transition-all overflow-hidden text-lg font-bold">
            <span className="relative z-10 flex items-center">
              Sign In to Platform
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
