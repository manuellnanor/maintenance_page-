import { useState } from "react";
import { motion } from "motion/react";
import { Server, Database, ShieldCheck, Globe, CheckCircle2, AlertTriangle, Play, Loader2 } from "lucide-react";

type ServiceStatus = "operational" | "maintenance" | "upgrading" | "testing";

interface ServiceItem {
  id: string;
  name: string;
  description: string;
  status: ServiceStatus;
  icon: any;
}

export default function StatusDashboard() {
  const [services, setServices] = useState<ServiceItem[]>([
    {
      id: "cdn",
      name: "Global Asset CDN",
      description: "Caching and asset optimization engine",
      status: "operational",
      icon: Globe,
    },
    {
      id: "db",
      name: "Core database storage",
      description: "Primary database migration & backups",
      status: "maintenance",
      icon: Database,
    },
    {
      id: "api",
      name: "Backend Application Gateway",
      description: "API routes and logic controller",
      status: "upgrading",
      icon: Server,
    },
    {
      id: "auth",
      name: "User Authentication Services",
      description: "OAuth keys and secure sessions",
      status: "operational",
      icon: ShieldCheck,
    },
  ]);

  const [checking, setChecking] = useState(false);

  const triggerStatusCheck = () => {
    if (checking) return;
    setChecking(true);

    // Simulate diagnostic check sequence
    services.forEach((service, index) => {
      setTimeout(() => {
        setServices((prev) =>
          prev.map((s) => {
            if (s.id === service.id) {
              return { ...s, status: "testing" };
            }
            return s;
          })
        );
      }, index * 400);

      setTimeout(() => {
        setServices((prev) =>
          prev.map((s) => {
            if (s.id === service.id) {
              // Simulate finished state changes
              let finalStatus: ServiceStatus = "operational";
              if (s.id === "db") {
                finalStatus = "maintenance"; // stays under maintenance
              } else if (s.id === "api") {
                finalStatus = "upgrading"; // stays upgrading
              }
              return { ...s, status: finalStatus };
            }
            return s;
          })
        );
        if (index === services.length - 1) {
          setChecking(false);
        }
      }, index * 400 + 800);
    });
  };

  const getStatusColor = (status: ServiceStatus) => {
    switch (status) {
      case "operational":
        return "bg-emerald-500 text-emerald-700 border-emerald-200";
      case "maintenance":
        return "bg-amber-500 text-amber-700 border-amber-200";
      case "upgrading":
        return "bg-blue-500 text-blue-700 border-blue-200";
      case "testing":
        return "bg-purple-500 text-purple-700 border-purple-200";
    }
  };

  const getStatusLabel = (status: ServiceStatus) => {
    switch (status) {
      case "operational":
        return "Operational";
      case "maintenance":
        return "Maintenance Mode";
      case "upgrading":
        return "System Upgrading";
      case "testing":
        return "Testing Node...";
    }
  };

  return (
    <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4" id="status-dashboard-container">
      <div className="flex justify-between items-center pb-2 border-b border-slate-100">
        <h3 className="font-display font-semibold text-slate-800 text-sm">
          Service Cluster Status
        </h3>
        <button
          onClick={triggerStatusCheck}
          disabled={checking}
          className={`flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full border transition-all ${
            checking
              ? "bg-slate-50 text-slate-400 border-slate-200 cursor-not-allowed"
              : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50 active:bg-slate-100"
          }`}
          id="btn-status-check"
        >
          {checking ? (
            <>
              <Loader2 className="w-3 h-3 animate-spin text-blue-500" />
              Checking Cluster...
            </>
          ) : (
            <>
              <Play className="w-3 h-3 text-slate-500" />
              Verify Nodes
            </>
          )}
        </button>
      </div>

      <div className="space-y-3" id="service-list">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <div
              key={service.id}
              className="flex items-center justify-between p-2.5 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition"
              id={`service-row-${service.id}`}
            >
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-white rounded-lg border border-slate-200/60 shadow-2xs text-slate-500">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-700">
                    {service.name}
                  </h4>
                  <p className="text-[10px] text-slate-400">
                    {service.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-medium font-mono text-slate-500">
                  {getStatusLabel(service.status)}
                </span>
                
                {/* Status Dot */}
                <span className="relative flex h-2 w-2">
                  {service.status !== "maintenance" && (
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                      service.status === "operational" ? "bg-emerald-400" : service.status === "upgrading" ? "bg-blue-400" : "bg-purple-400"
                    }`}></span>
                  )}
                  <span className={`relative inline-flex rounded-full h-2 w-2 ${
                    service.status === "operational" ? "bg-emerald-500" : service.status === "maintenance" ? "bg-amber-500" : service.status === "upgrading" ? "bg-blue-500" : "bg-purple-500"
                  }`}></span>
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
