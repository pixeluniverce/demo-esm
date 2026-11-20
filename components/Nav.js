'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { logout } from '@/app/actions';

const links = [['/', 'Dashboard'], ['/employees', 'Employees'], ['/groups', 'Employee Groups'], ['/assign', 'Daily Groups & Attendance'], ['/items', 'Items & Rates'], ['/work', 'Daily Production'], ['/distribution', 'Earnings Distribution'], ['/advances', 'Advances'], ['/payments', 'Payments'], ['/reports', 'Reports & Settlement'], ['/settings', 'Settings'], ['/status', 'System status']];

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [open]);
  const on = (h) => (h === '/' ? path === '/' : path.startsWith(h));
  return (
    <>
      <header className="no-print sticky top-0 z-30 flex items-center justify-between bg-navy px-4 py-3 text-white shadow md:hidden">
        <div className="leading-tight"><div className="text-sm font-semibold">Mahadev Cement Product</div><div className="text-[11px] text-slate-400">Employee Management System</div></div>
        <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="rounded-md p-2 hover:bg-white/10">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">{open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
        </button>
      </header>
      {open && <div className="no-print fixed inset-0 z-40 bg-black/50 md:hidden" onClick={() => setOpen(false)} />}
      <aside className={`no-print fixed inset-y-0 left-0 z-50 w-64 overflow-y-auto bg-navy text-slate-200 transition-transform duration-200 md:w-60 md:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="px-5 py-4 leading-tight"><div className="text-base font-semibold text-white">Mahadev Cement Product</div><div className="text-xs text-slate-400">Employee Management System</div></div>
        <nav className="flex flex-col gap-0.5 px-2 pb-6">
          {links.map(([h, l]) => (<Link key={h} href={h} className={`rounded-md px-3 py-2.5 text-sm ${on(h) ? 'bg-white/15 font-medium text-white' : 'hover:bg-white/10'}`}>{l}</Link>))}
          <form action={logout}><button className="w-full rounded-md px-3 py-2.5 text-left text-sm text-slate-400 hover:bg-white/10">Sign out</button></form>
        </nav>
      </aside>
    </>
  );
}
