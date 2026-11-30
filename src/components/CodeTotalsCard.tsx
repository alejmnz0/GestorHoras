/**
 * Histórico → «Horas por código»: suma de horas de cada código de proyecto (sobre lo filtrado)
 * y, debajo, el desglose por proyecto. Útil cuando varios proyectos comparten código.
 */
import { ChevronDown, Hash } from 'lucide-react';
import { useState } from 'react';
import { PROJECT_KINDS, formatHours, percentOf, formatPercent } from '../../shared/rules';
import type { CodeTotal } from '../../shared/types';
import { Badge, Card, cx } from './ui';

const STORAGE_KEY = 'history.codeTotals.open';

export function CodeTotalsCard({ totals, totalMinutes }: { totals: CodeTotal[]; totalMinutes: number }) {
  const [open, setOpen] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) !== '0';
    } catch {
      return true;
    }
  });
  const toggle = () => {
    setOpen((v) => {
      try {
        localStorage.setItem(STORAGE_KEY, v ? '0' : '1');
      } catch {
        /* sin almacenamiento: solo dura esta sesión */
      }
      return !v;
    });
  };
  if (totals.length === 0) return null;
  const shared = totals.filter((c) => c.projects.length > 1).length;

  return (
    <Card className="mb-4 shrink-0 overflow-hidden">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        className="flex w-full items-center gap-2 px-5 py-3 text-left hover:bg-slate-50/70"
      >
        <Hash className="size-4 text-slate-400" />
        <span className="text-sm font-semibold text-slate-800">Horas por código</span>
        <span className="text-xs text-slate-400">
          {totals.length} código(s)
          {shared > 0 && ` · ${shared} compartido(s) por varios proyectos`}
        </span>
        <ChevronDown className={cx('ml-auto size-4 text-slate-400 transition-transform', open && 'rotate-180')} />
      </button>
      {open && (
        <div className="max-h-[260px] overflow-y-auto border-t border-slate-100">
          <table className="w-full border-collapse text-[13px]" aria-label="Horas por código">
            <thead className="sticky top-0 bg-slate-50 text-left text-xs font-semibold text-slate-500">
              <tr>
                <th className="px-5 py-2">Código / proyecto</th>
                <th className="w-[38%] px-3 py-2">Reparto</th>
                <th className="w-24 px-3 py-2 text-right">Horas</th>
                <th className="w-24 px-5 py-2 text-right">%</th>
              </tr>
            </thead>
            <tbody>
              {totals.map((c) => {
                const pct = percentOf(c.minutes, totalMinutes);
                return [
                  <tr key={c.code} className="border-t border-slate-100" data-code-row={c.code}>
                    <td className="px-5 py-2">
                      <span className="font-mono text-xs font-semibold text-slate-800">{c.code}</span>
                      {c.projects.length > 1 && (
                        <Badge tone="orange" className="ml-2">
                          {c.projects.length} proyectos
                        </Badge>
                      )}
                      {c.projects.length === 1 && <span className="ml-2 text-slate-500">{c.projects[0].name}</span>}
                    </td>
                    <td className="px-3 py-2">
                      <div className="h-1.5 rounded-full bg-slate-100">
                        <div className="h-1.5 rounded-full bg-brand-500" style={{ width: `${Math.min(100, pct)}%` }} />
                      </div>
                    </td>
                    <td className="px-3 py-2 text-right font-semibold tabular-nums text-slate-900">{formatHours(c.minutes)} h</td>
                    <td className="px-5 py-2 text-right tabular-nums text-slate-500">{formatPercent(pct)}</td>
                  </tr>,
                  ...(c.projects.length > 1
                    ? c.projects.map((p) => {
                        const kind = PROJECT_KINDS.find((k) => k.value === p.kind);
                        const share = percentOf(p.minutes, c.minutes);
                        return (
                          <tr key={`${c.code}-${p.projectId}`} className="text-slate-600">
                            <td className="py-1.5 pr-3 pl-10">
                              <span className="text-slate-300">└</span> {kind?.emoji ? `${kind.emoji} ` : ''}
                              {p.name}
                              {!p.active && <span className="ml-1.5 text-xs text-slate-400">(inactivo)</span>}
                            </td>
                            <td className="px-3 py-1.5">
                              <div className="h-1 rounded-full bg-slate-100">
                                <div className="h-1 rounded-full bg-brand-500/50" style={{ width: `${Math.min(100, share)}%` }} />
                              </div>
                            </td>
                            <td className="px-3 py-1.5 text-right tabular-nums">{formatHours(p.minutes)} h</td>
                            <td
                              className="px-5 py-1.5 text-right text-xs whitespace-nowrap tabular-nums text-slate-400"
                              title={`${formatPercent(share)} de las horas del código ${c.code}`}
                            >
                              {formatPercent(share)}
                            </td>
                          </tr>
                        );
                      })
                    : []),
                ];
              })}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}
