import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Users, Eye, MousePointerClick, Layers, RefreshCw, Download } from "lucide-react";
import { readVisitorReport } from "@/lib/visitor-analytics.functions";
import { presetPeriod, type Breakdown } from "@/lib/visitor-metrics";
import { VisitorMap } from "@/components/admin-visitor-map";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const labels: Record<string, string> = { desktop: "Ordinateur", mobile: "Mobile", tablet: "Tablette", "/": "Accueil", "/golf": "Golf", "/chambres": "Chambres", "/restaurants": "Restaurants", "/evenements": "Événements", "/reservation": "Réservation" };
const nf = new Intl.NumberFormat("fr-FR");
function countryName(code: string) {
  if (!code) return "Pays inconnu";
  try { return new Intl.DisplayNames(["fr"], { type: "region" }).of(code) || code; } catch { return code; }
}
function BreakdownTable({ title, rows, total, countries = false }: { title: string; rows: Breakdown[]; total: number; countries?: boolean }) {
  return <section className="min-w-0 border-t border-border pt-5">
    <h3 className="font-display text-xl mb-4">{title}</h3>
    {!rows.length && <p className="text-muted-foreground text-sm py-4">Aucune donnée sur cette période.</p>}
    <table className="w-full text-sm"><tbody>{rows.map((r) => <tr key={r.label} className="border-b border-border/60">
      <td className="py-3 break-all pr-2">{countries ? countryName(r.label) : labels[r.label] || r.label || "Accès direct"}</td>
      <td className="py-3 text-right tabular-nums">{nf.format(r.count)}</td>
      <td className="py-3 text-right text-muted-foreground w-16 tabular-nums">{total ? Math.round(r.count / total * 100) : 0} %</td>
    </tr>)}</tbody></table>
  </section>;
}
export function VisitorAnalytics() {
  const [preset, setPreset] = useState("30");
  const [period, setPeriod] = useState(() => presetPeriod(30));
  const [draft, setDraft] = useState(period);
  const [validation, setValidation] = useState("");
  const readReport = useServerFn(readVisitorReport);
  const query = useQuery({ queryKey: ["visitor-report", period], queryFn: () => readReport({ data: period }), staleTime: 60000, retry: false });
  const data = query.data;
  const exportCsv = () => {
    if (!data) return;
    const rows = ["Date;Consultations;Visites", ...data.daily.map((r) => `${r.day};${r.views};${r.visits}`)];
    const url = URL.createObjectURL(new Blob(["\uFEFF" + rows.join("\n")], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a"); a.href = url; a.download = `visiteurs-${period.from}-${period.to}.csv`; a.click(); URL.revokeObjectURL(url);
  };
  const choose = (v: string) => {
    setPreset(v); setValidation("");
    if (v !== "custom") { const next = presetPeriod(Number(v)); setPeriod(next); setDraft(next); }
  };
  const apply = () => {
    if (!draft.from || !draft.to || draft.from > draft.to || (new Date(draft.to).getTime() - new Date(draft.from).getTime()) > 365 * 86400000) return setValidation("Choisissez une période valide, de 366 jours maximum.");
    setPeriod(draft); setValidation("");
  };
  const days = Math.round((new Date(period.to).getTime() - new Date(period.from).getTime()) / 86400000) + 1;
  const timeline = Array.from({ length: days }, (_, index) => {
    const day = new Date(new Date(period.from).getTime() + index * 86400000).toISOString().slice(0, 10);
    return data?.daily.find((row) => row.day === day) || { day, visits: 0, views: 0 };
  });
  const max = Math.max(1, ...timeline.map((d) => d.views));
  return <section className="space-y-7">
    <div className="flex flex-wrap justify-between gap-4 items-end">
      <div><span className="text-xs font-mono uppercase text-accent">Audience du site</span><h2 className="font-display text-3xl mt-2">Statistiques visiteurs</h2></div>
      <div className="flex items-center gap-2 flex-wrap">
        <Select value={preset} onValueChange={choose}><SelectTrigger className="w-44" aria-label="Période"><SelectValue /></SelectTrigger><SelectContent>{[["1", "Aujourd’hui"], ["7", "7 derniers jours"], ["30", "30 derniers jours"], ["90", "90 derniers jours"], ["custom", "Personnalisée"]].map(([value, label]) => <SelectItem key={value} value={value}>{label}</SelectItem>)}</SelectContent></Select>
        <Button size="icon" variant="outline" onClick={() => query.refetch()} disabled={query.isFetching} title="Actualiser" aria-label="Actualiser"><RefreshCw className={`size-4 ${query.isFetching ? "animate-spin" : ""}`} /></Button>
        <Button size="icon" variant="outline" onClick={exportCsv} disabled={!data?.daily.length} title="Exporter CSV" aria-label="Exporter CSV"><Download className="size-4" /></Button>
      </div>
    </div>
    {preset === "custom" && <div className="flex flex-wrap gap-3 items-end"><label className="text-xs space-y-2">Du<Input type="date" aria-label="Début de période" value={draft.from} onChange={(e) => setDraft({ ...draft, from: e.target.value })} /></label><label className="text-xs space-y-2">Au<Input type="date" aria-label="Fin de période" value={draft.to} onChange={(e) => setDraft({ ...draft, to: e.target.value })} /></label><Button onClick={apply}>Appliquer</Button>{validation && <p role="alert" className="text-sm text-destructive">{validation}</p>}</div>}
    <p className="text-xs text-muted-foreground">Du {period.from} au {period.to} inclus · UTC · site publié uniquement</p>
    {query.isError && <p role="alert" className="text-destructive">Impossible de charger les statistiques. <Button variant="link" onClick={() => query.refetch()}>Réessayer</Button></p>}
    <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
      {[{ label: "Visites", value: data?.visits, icon: Users }, { label: "Pages consultées", value: data?.views, icon: Eye }, { label: "Pages / visite", value: data ? (data.visits ? (data.views / data.visits).toFixed(1) : "0") : undefined, icon: Layers }, { label: "Clics réservation", value: data?.bookingClicks, icon: MousePointerClick }].map(({ label, value, icon: Icon }) => <div className="bg-background border border-border p-5" key={label}><Icon className="size-4 text-accent mb-3" /><p className="text-xs text-muted-foreground">{label}</p><p className="text-3xl font-display mt-2 tabular-nums">{value === undefined ? "—" : typeof value === "number" ? nf.format(value) : value}</p></div>)}
    </div>
    <div className="border-t border-border pt-5"><h3 className="font-display text-xl">Consultations par jour</h3>{!data?.daily.length ? <p className="text-sm text-muted-foreground py-12 text-center">{query.isFetching ? "Chargement des statistiques…" : "Aucune visite enregistrée sur cette période."}</p> : <><div className="flex items-end gap-1 h-48 mt-5 border-b border-border" role="img" aria-label="Évolution quotidienne des consultations">{timeline.map((d) => <div key={d.day} className="flex-1 bg-primary min-w-0 max-w-10 mx-auto" style={{ height: `${d.views / max * 100}%` }} title={`${d.day} : ${d.views} consultations, ${d.visits} visites`} />)}</div><div className="flex justify-between text-xs text-muted-foreground mt-2"><span>{period.from}</span><span>{period.to}</span></div></>}</div>
    <div className="grid xl:grid-cols-[2fr_1fr] gap-8"><section className="border-t border-border pt-5 min-w-0"><h3 className="font-display text-xl mb-4">Provenance géographique</h3><VisitorMap countries={data?.countries || []} /><p className="text-xs text-muted-foreground mt-3">Position approximative, pas une localisation personnelle. Les pays non déterminés restent dans le tableau.</p></section><BreakdownTable title="Pays" rows={data?.countries || []} total={data?.views || 0} countries /></div>
    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8"><BreakdownTable title="Appareils" rows={data?.devices || []} total={data?.views || 0} /><BreakdownTable title="Navigateurs" rows={data?.browsers || []} total={data?.views || 0} /><BreakdownTable title="Systèmes" rows={data?.systems || []} total={data?.views || 0} /><BreakdownTable title="Pages populaires" rows={data?.pages || []} total={data?.views || 0} /><BreakdownTable title="Sources de trafic" rows={data?.sources || []} total={data?.views || 0} /></div>
    <p className="text-xs text-muted-foreground border-t border-border pt-4">Une visite correspond à un onglet ouvert ; les visiteurs récurrents ne sont pas identifiés. Comptage intégré depuis sa mise en place, sans cookies ni stockage sur l’appareil. Les consultations de l’admin et de l’aperçu sont exclues.</p>
  </section>;
}