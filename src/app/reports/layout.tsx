import Link from "next/link";

export default function ReportsLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="appShell">
      <header className="topBar">
        <div>
          <h1>Car Damage Reports</h1>
          <p className="subtitle">Feature-flag evaluation demo client</p>
        </div>
        <nav className="topNav">
          <Link href="/reports">Reports</Link>
          <Link href="/reports/new">Create report</Link>
        </nav>
      </header>
      {children}
    </main>
  );
}
