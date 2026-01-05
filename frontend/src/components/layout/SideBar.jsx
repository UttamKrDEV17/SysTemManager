import React from "react";
import { Link, NavLink } from "react-router-dom";

const SideBar = () => {
  const UserName = "DESKTOP-X42";
  const StatusColor = "bg-green-500"
  const Status = "All systems Operational"
  const uptime = "4d 21h 4m"

  console.log(`${StatusColor}`)

  return (
    <aside className="w-16 lg:w-64 bg-white dark:bg-[#111722] border-r border-slate-200 dark:border-border-dark flex flex-col h-full shrink-0 z-20 transition-all duration-300">
      <Link
        className="p-4 lg:p-6 flex items-center gap-3 justify-center lg:justify-start"
        to="/"
      >
        <div className="bg-primary/10 dark:bg-primary/20 p-2 rounded-lg text-primary shrink-0">
          <span className="material-symbols-outlined text-2xl">monitoring</span>
        </div>
        <div className="hidden lg:block overflow-hidden whitespace-nowrap">
          <h1 className="font-bold text-lg leading-tight tracking-tight">
            System Monitor
          </h1>
          <p className="text-xs text-text-secondary">Host: {UserName}</p>
        </div>
      </Link>
      <nav className="flex-1 px-2 lg:px-4 py-2 flex flex-col gap-1 overflow-y-auto">
        <NavLink
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5  rounded-lg text-slate-500 dark:text-text-secondary hover:bg-slate-100 dark:hover:bg-surface-dark hover:text-slate-900 dark:hover:text-white transition-colors group justify-center lg:justify-start ${isActive ? 'dark:bg-primary dark:text-white bg-primary/10 text-primary font-medium justify-center lg:justify-start': ''}`
          }
          to="/processes"
        >
          <span className="material-symbols-outlined group-hover:text-primary transition-colors">
            list_alt
          </span>
          <span className="hidden lg:block font-medium">Processes</span>
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5  rounded-lg text-slate-500 dark:text-text-secondary hover:bg-slate-100 dark:hover:bg-surface-dark hover:text-slate-900 dark:hover:text-white transition-colors group justify-center lg:justify-start ${isActive ? 'dark:bg-primary dark:text-white bg-primary/10 text-primary font-medium justify-center lg:justify-start': ''}`
          }
          to="/performance"
        >
          <span className="material-symbols-outlined group-hover:text-primary transition-colors">
            ssid_chart
          </span>
          <span className="hidden lg:block font-medium">Perfromance</span>
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5  rounded-lg text-slate-500 dark:text-text-secondary hover:bg-slate-100 dark:hover:bg-surface-dark hover:text-slate-900 dark:hover:text-white transition-colors group justify-center lg:justify-start ${isActive ? 'dark:bg-primary dark:text-white bg-primary/10 text-primary font-medium justify-center lg:justify-start': ''}`
          }
          to="/startup_apps"
        >
          <span className="material-symbols-outlined group-hover:text-primary transition-colors">
            rocket_launch
          </span>
          <span className="hidden lg:block font-medium">Startup Apps</span>
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5  rounded-lg text-slate-500 dark:text-text-secondary hover:bg-slate-100 dark:hover:bg-surface-dark hover:text-slate-900 dark:hover:text-white transition-colors group justify-center lg:justify-start ${isActive ? 'dark:bg-primary dark:text-white bg-primary/10 text-primary font-medium justify-center lg:justify-start': ''}`
          }
          to="/app_history"
        >
          <span className="material-symbols-outlined group-hover:text-primary transition-colors">
            history
          </span>
          <span className="hidden lg:block font-medium">App History</span>
        </NavLink>
        <div className="my-2 border-t border-slate-200 dark:border-border-dark mx-2"></div>
        <NavLink
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5  rounded-lg text-slate-500 dark:text-text-secondary hover:bg-slate-100 dark:hover:bg-surface-dark hover:text-slate-900 dark:hover:text-white transition-colors group justify-center lg:justify-start ${isActive ? 'dark:bg-primary dark:text-white bg-primary/10 text-primary font-medium justify-center lg:justify-start': ''}`
          }
          to="/settings"
        >
          <span className="material-symbols-outlined group-hover:text-primary transition-colors">
            settings
          </span>
          <span className="hidden lg:block font-medium">Settings</span>
        </NavLink>
      </nav>
      <div className="p-4 hidden lg:block">
          <div className="w-full items-center p-4 gap-2 bg-slate-100 dark:bg-surface-dark hover:bg-slate-200 dark:hover:bg-[#252b36] text-slate-700 dark:text-white py-2 rounded-lg font-medium transition-colors border border-slate-200 dark:border-border-dark">
            <div className="flex items-center gap-2 mb-2">
              <span className={`w-2 h-2 animate-pulse rounded-full ${StatusColor}`}></span>
              <h3 className="text-xs font-medium text-text-secondary">System status</h3>
            </div>
            <p className="text-sm font-medium text-white">{Status}</p>
            <div className="mt-3 text-xs font-mono text-text-secondary">Uptime: {uptime}</div>
          </div>
      </div>
    </aside>
  );
};

export default SideBar;
