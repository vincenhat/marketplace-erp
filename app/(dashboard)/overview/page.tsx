export default function OverviewPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">Overview</h1>
      <p className="text-muted-foreground">
        Cash flow forecast, settlement status, and operational KPIs will live here.
      </p>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <KpiCard label="Pending settlements (USD)" value="$ 0" />
        <KpiCard label="Open orders" value="0" />
        <KpiCard label="Reorder alerts" value="0" />
      </div>
    </div>
  );
}

function KpiCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border p-4">
      <p className="text-sm text-[color:var(--color-muted-foreground)]">
        {label}
      </p>
      <p className="mt-2 text-2xl font-semibold">{value}</p>
    </div>
  );
}
