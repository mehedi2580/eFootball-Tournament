"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Select } from "@/components/ui/select";
import { EmptyState } from "@/components/ui/empty-state";
import { ListChecks } from "lucide-react";
import { MatchResultRow } from "@/components/match-result-row";
import { stageLabel } from "@/lib/knockout";

type Match = {
  id: string;
  matchNumber: number;
  groupId: string | null;
  groupName: string | null;
  stage: string;
  participant1Id: string;
  participant1Name: string;
  participant2Id: string;
  participant2Name: string;
  participant1Score: number | null;
  participant2Score: number | null;
  status: "UPCOMING" | "COMPLETED";
};

export function FixturesPanel({
  tournamentId,
  locked,
  groups,
  matches,
}: {
  tournamentId: string;
  locked: boolean;
  groups: { id: string; name: string }[];
  matches: Match[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Filters live in the URL so a refresh or shared link keeps your place.
  const [groupFilter, setGroupFilter] = useState(searchParams.get("group") ?? "all");
  const [statusFilter, setStatusFilter] = useState(searchParams.get("status") ?? "all");

  function updateFilters(next: { group?: string; status?: string }) {
    const params = new URLSearchParams(searchParams.toString());
    const group = next.group ?? groupFilter;
    const status = next.status ?? statusFilter;
    if (group === "all") params.delete("group");
    else params.set("group", group);
    if (status === "all") params.delete("status");
    else params.set("status", status);
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  const hasKnockout = matches.some((m) => m.stage !== "GROUP");

  const filtered = useMemo(() => {
    return matches.filter((m) => {
      if (groupFilter === "knockout" && m.stage === "GROUP") return false;
      if (groupFilter !== "all" && groupFilter !== "knockout" && m.groupId !== groupFilter) return false;
      if (statusFilter !== "all" && m.status !== statusFilter) return false;
      return true;
    });
  }, [matches, groupFilter, statusFilter]);

  if (!locked) {
    return (
      <EmptyState
        icon={<ListChecks className="h-8 w-8" />}
        title="Fixtures haven't been generated yet"
        description="Randomize and lock groups in the Groups tab to automatically generate fixtures"
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <Select
          value={groupFilter}
          aria-label="Filter by group"
          onChange={(e) => {
            setGroupFilter(e.target.value);
            updateFilters({ group: e.target.value });
          }}
          className="w-full sm:w-40"
        >
          <option value="all">All Groups</option>
          {groups.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
          {hasKnockout && <option value="knockout">Knockout</option>}
        </Select>
        <Select
          value={statusFilter}
          aria-label="Filter by status"
          onChange={(e) => {
            setStatusFilter(e.target.value);
            updateFilters({ status: e.target.value });
          }}
          className="w-full sm:w-40"
        >
          <option value="all">All Statuses</option>
          <option value="UPCOMING">Upcoming</option>
          <option value="COMPLETED">Completed</option>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={<ListChecks className="h-8 w-8" />} title="No matches match this filter" />
      ) : (
        <div className="space-y-2">
          {filtered.map((m) => (
            <MatchResultRow
              key={m.id}
              tournamentId={tournamentId}
              match={m}
              label={m.stage !== "GROUP" ? stageLabel(m.stage) : m.groupName ?? "Group Stage"}
            />
          ))}
        </div>
      )}
    </div>
  );
}
