import React, { useState, useMemo } from 'react';
import { Athlete, StatusType } from '../../types';
import { StatusBadge } from '../common/StatusBadge';
import { Search, ArrowUpDown, ChevronDown, ChevronUp, ArrowRight, User } from 'lucide-react';

interface AthleteTableProps {
  athletes: Athlete[];
  onSelectAthlete: (athleteId: string) => void;
  statusFilter: string;
  onStatusFilterChange: (status: string) => void;
}

type SortField = 'name' | 'readiness' | 'trainingLoad' | 'sleepHours' | 'fatigue';
type SortDirection = 'asc' | 'desc';

export const AthleteTable: React.FC<AthleteTableProps> = ({
  athletes,
  onSelectAthlete,
  statusFilter,
  onStatusFilterChange,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState<SortField>('readiness');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc'); // lower readiness first for attention

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(prev => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      // default numerical sorts: readiness asc, load desc
      setSortDirection(field === 'name' ? 'asc' : 'asc');
    }
  };

  const filteredAndSortedAthletes = useMemo(() => {
    return athletes
      .filter(athlete => {
        // Status filter
        if (statusFilter !== 'all' && athlete.status !== statusFilter) {
          return false;
        }
        // Search query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          return (
            athlete.name.toLowerCase().includes(q) ||
            athlete.id.toLowerCase().includes(q) ||
            athlete.position.toLowerCase().includes(q)
          );
        }
        return true;
      })
      .sort((a, b) => {
        let valA: string | number = a[sortField];
        let valB: string | number = b[sortField];

        if (typeof valA === 'string') {
          return sortDirection === 'asc'
            ? valA.localeCompare(valB as string)
            : (valB as string).localeCompare(valA);
        }

        return sortDirection === 'asc'
          ? (valA as number) - (valB as number)
          : (valB as number) - (valA as number);
      });
  }, [athletes, statusFilter, searchQuery, sortField, sortDirection]);

  return (
    <div className="bg-[#0D1422] border border-[#182337] rounded-xl shadow-sm overflow-hidden">
      {/* Table Toolbar */}
      <div className="p-4 sm:p-5 border-b border-[#182337] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[#121B2B]/60">
        <div>
          <h2 className="text-base md:text-lg font-bold tracking-tight text-[#F4F7FB]">
            Team Overview
          </h2>
          <p className="text-xs text-[#8D99AB]">
            Showing {filteredAndSortedAthletes.length} of {athletes.length} squad athletes
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Table Search */}
          <div className="relative flex-1 sm:w-60">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#5D697B]" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Filter athlete or pos..."
              className="w-full bg-[#070B14] border border-[#182337] rounded-lg pl-8 pr-3 py-1.5 text-xs text-[#F4F7FB] placeholder-[#5D697B] focus:outline-none focus:border-[#7167FF]"
            />
          </div>

          {/* Status selector */}
          <select
            value={statusFilter}
            onChange={e => onStatusFilterChange(e.target.value)}
            className="bg-[#070B14] border border-[#182337] text-xs text-[#8D99AB] rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-[#7167FF]"
          >
            <option value="all">All Statuses</option>
            <option value="stable">Stable Only</option>
            <option value="monitor">Monitor Only</option>
            <option value="attention">Attention Only</option>
          </select>
        </div>
      </div>

      {/* Desktop / Tablet Table View (hidden on small screens) */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#182337] bg-[#070B14]/80 text-[11px] font-mono uppercase tracking-wider text-[#8D99AB]">
              <th className="py-3 px-4">
                <button
                  onClick={() => handleSort('name')}
                  className="flex items-center gap-1.5 hover:text-[#F4F7FB]"
                >
                  <span>Athlete</span>
                  <ArrowUpDown className="w-3 h-3" />
                </button>
              </th>
              <th className="py-3 px-4 text-right">
                <button
                  onClick={() => handleSort('readiness')}
                  className="flex items-center gap-1.5 ml-auto hover:text-[#F4F7FB]"
                >
                  <span>Readiness</span>
                  <ArrowUpDown className="w-3 h-3" />
                </button>
              </th>
              <th className="py-3 px-4 text-right">
                <button
                  onClick={() => handleSort('trainingLoad')}
                  className="flex items-center gap-1.5 ml-auto hover:text-[#F4F7FB]"
                >
                  <span>Training Load</span>
                  <ArrowUpDown className="w-3 h-3" />
                </button>
              </th>
              <th className="py-3 px-4 text-right">
                <button
                  onClick={() => handleSort('sleepHours')}
                  className="flex items-center gap-1.5 ml-auto hover:text-[#F4F7FB]"
                >
                  <span>Sleep</span>
                  <ArrowUpDown className="w-3 h-3" />
                </button>
              </th>
              <th className="py-3 px-4 text-right">
                <button
                  onClick={() => handleSort('fatigue')}
                  className="flex items-center gap-1.5 ml-auto hover:text-[#F4F7FB]"
                >
                  <span>Fatigue</span>
                  <ArrowUpDown className="w-3 h-3" />
                </button>
              </th>
              <th className="py-3 px-4 text-center">Trend</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#182337]">
            {filteredAndSortedAthletes.map(athlete => {
              const isNegativeTrend = athlete.readinessDelta < 0;
              const isStableTrend = athlete.readinessDelta === 0;

              return (
                <tr
                  key={athlete.id}
                  onClick={() => onSelectAthlete(athlete.id)}
                  className="hover:bg-[#121B2B] transition-colors cursor-pointer group text-xs"
                >
                  {/* Athlete info */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded bg-[#182337] border border-[#25354e] flex items-center justify-center font-mono font-bold text-[11px] text-[#F4F7FB]">
                        {athlete.jerseyNumber}
                      </div>
                      <div>
                        <div className="font-semibold text-[#F4F7FB] group-hover:text-[#42D9FF] transition-colors">
                          {athlete.name}
                        </div>
                        <div className="text-[11px] font-mono text-[#5D697B]">
                          {athlete.id} · {athlete.position}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Readiness */}
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums">
                    <span
                      className={`text-sm font-bold ${
                        athlete.readiness < 65
                          ? 'text-[#FF5C67]'
                          : athlete.readiness < 75
                          ? 'text-[#F4B740]'
                          : 'text-[#27D69A]'
                      }`}
                    >
                      {athlete.readiness}
                    </span>
                    <span className="text-[10px] text-[#5D697B] block">
                      {athlete.readinessDelta >= 0 ? `+${athlete.readinessDelta}%` : `${athlete.readinessDelta}%`}
                    </span>
                  </td>

                  {/* Training Load */}
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums">
                    <span className="font-medium text-[#F4F7FB]">
                      {athlete.trainingLoad}{' '}
                      <span className="text-[11px] text-[#8D99AB]">AU</span>
                    </span>
                    <span
                      className={`text-[10px] block ${
                        athlete.trainingLoad > 80 ? 'text-[#F4B740]' : 'text-[#5D697B]'
                      }`}
                    >
                      {athlete.trainingLoadDelta >= 0 ? `+${athlete.trainingLoadDelta}%` : `${athlete.trainingLoadDelta}%`}
                    </span>
                  </td>

                  {/* Sleep */}
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums">
                    <span className="font-medium text-[#F4F7FB]">{athlete.sleepHours}h</span>
                    <span
                      className={`text-[10px] block ${
                        athlete.sleepHours < 6.5 ? 'text-[#FF5C67]' : 'text-[#5D697B]'
                      }`}
                    >
                      {athlete.sleepDelta >= 0 ? `+${athlete.sleepDelta}h` : `${athlete.sleepDelta}h`}
                    </span>
                  </td>

                  {/* Fatigue */}
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums">
                    <span
                      className={`font-semibold ${
                        athlete.fatigue >= 7 ? 'text-[#FF5C67]' : 'text-[#F4F7FB]'
                      }`}
                    >
                      {athlete.fatigue}/10
                    </span>
                    <span className="text-[10px] text-[#5D697B] block">
                      {athlete.fatigueDelta >= 0 ? `+${athlete.fatigueDelta}` : `${athlete.fatigueDelta}`}
                    </span>
                  </td>

                  {/* Trend Indicator */}
                  <td className="py-3.5 px-4 text-center font-mono text-xs">
                    {isNegativeTrend ? (
                      <span className="text-[#FF5C67] font-bold">↓</span>
                    ) : isStableTrend ? (
                      <span className="text-[#8D99AB]">—</span>
                    ) : (
                      <span className="text-[#27D69A] font-bold">↑</span>
                    )}
                  </td>

                  {/* Status */}
                  <td className="py-3.5 px-4">
                    <StatusBadge status={athlete.status} size="sm" />
                  </td>

                  {/* Action */}
                  <td className="py-3.5 px-4 text-right">
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#8D99AB] group-hover:text-[#42D9FF] transition-colors">
                      Profile <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Card Grid (Fallback on small screens) */}
      <div className="md:hidden divide-y divide-[#182337]">
        {filteredAndSortedAthletes.map(athlete => {
          return (
            <div
              key={athlete.id}
              onClick={() => onSelectAthlete(athlete.id)}
              className="p-4 hover:bg-[#121B2B] transition-colors cursor-pointer space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded bg-[#182337] border border-[#25354e] flex items-center justify-center font-mono font-bold text-xs text-[#F4F7FB]">
                    {athlete.jerseyNumber}
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-[#F4F7FB]">{athlete.name}</div>
                    <div className="text-xs font-mono text-[#5D697B]">
                      {athlete.id} · {athlete.position}
                    </div>
                  </div>
                </div>
                <StatusBadge status={athlete.status} />
              </div>

              {/* Mobile 4-Metric Grid */}
              <div className="grid grid-cols-4 gap-2 pt-2 border-t border-[#182337] text-center font-mono">
                <div className="p-2 bg-[#070B14] rounded">
                  <div className="text-[10px] text-[#5D697B] uppercase">Readiness</div>
                  <div
                    className={`text-sm font-bold mt-0.5 ${
                      athlete.readiness < 65 ? 'text-[#FF5C67]' : 'text-[#27D69A]'
                    }`}
                  >
                    {athlete.readiness}
                  </div>
                </div>

                <div className="p-2 bg-[#070B14] rounded">
                  <div className="text-[10px] text-[#5D697B] uppercase">Load</div>
                  <div className="text-sm font-bold text-[#F4F7FB] mt-0.5">
                    {athlete.trainingLoad}
                  </div>
                </div>

                <div className="p-2 bg-[#070B14] rounded">
                  <div className="text-[10px] text-[#5D697B] uppercase">Sleep</div>
                  <div className="text-sm font-bold text-[#F4F7FB] mt-0.5">
                    {athlete.sleepHours}h
                  </div>
                </div>

                <div className="p-2 bg-[#070B14] rounded">
                  <div className="text-[10px] text-[#5D697B] uppercase">Fatigue</div>
                  <div className="text-sm font-bold text-[#F4F7FB] mt-0.5">
                    {athlete.fatigue}/10
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-[#8D99AB] pt-1">
                <span className="truncate">{athlete.statusReason}</span>
                <span className="text-[#42D9FF] font-medium shrink-0 ml-2">Inspect →</span>
              </div>
            </div>
          );
        })}
      </div>

      {filteredAndSortedAthletes.length === 0 && (
        <div className="p-8 text-center text-xs text-[#5D697B]">
          No athletes match current search criteria or status filter.
        </div>
      )}
    </div>
  );
};
