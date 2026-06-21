import { Wifi } from "lucide-react";

import { AdminLoginForm } from "@/components/admin-login-form";

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen flex-col bg-radial-[at_0%_0%] from-slate-100 to-slate-20">
      {/* Header */}
      <header className="flex h-20 w-full items-center justify-between px-10">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold leading-8 text-blue-900">
            InternLink
          </span>
          <span className="rounded-xs bg-slate-900 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
            Admin Portal
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <Wifi className="size-3.5 text-gray-700" aria-hidden="true" />
          <span className="text-sm font-medium tracking-tight text-gray-700">
            Secure Session
          </span>
        </div>
      </header>
      {/* Main */}
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <AdminLoginForm />
      </main>
    </div>
  );
}
