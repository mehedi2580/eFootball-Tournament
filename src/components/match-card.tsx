import Link from "next/link";
import { StatusBadge } from "@/components/status-badge";
import { Card } from "@/components/ui/card";
import { formatDateTime } from "@/lib/utils";

type MatchCardProps = {
  tournamentCode: string;
  matchId: string;
  matchNumber: number;
  groupName: string | null;
  /** Shown instead of the group name for knockout matches. */
  stageLabel?: string | null;
  participant1Name: string;
  participant2Name: string;
  participant1Score: number | null;
  participant2Score: number | null;
  status: "UPCOMING" | "COMPLETED";
  playedAt: Date | string | null;
};

export function MatchCard(props: MatchCardProps) {
  const {
    tournamentCode,
    matchId,
    matchNumber,
    groupName,
    stageLabel,
    participant1Name,
    participant2Name,
    participant1Score,
    participant2Score,
    status,
    playedAt,
  } = props;

  const isCompleted = status === "COMPLETED";
  const p1Won = isCompleted && (participant1Score ?? 0) > (participant2Score ?? 0);
  const p2Won = isCompleted && (participant2Score ?? 0) > (participant1Score ?? 0);

  return (
    <Link
      href={`/tournament/${tournamentCode}/match/${matchId}`}
      className="block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
    >
      <Card className="card-hover p-4">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-xs font-medium text-muted-foreground">
            {stageLabel ?? groupName ?? "Match"} · Match {String(matchNumber).padStart(2, "0")}
          </p>
          <StatusBadge status={isCompleted ? "COMPLETED" : "UPCOMING"} />
        </div>
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-3">
          <p className="truncate text-right text-sm font-medium">{participant1Name}</p>
          <div className="flex items-center justify-center gap-2 rounded-sm bg-navy px-2 py-1 font-mono text-sm tabular-nums text-white sm:px-3 sm:py-1.5">
            <span className={isCompleted && !p1Won ? "text-white/50" : undefined}>
              {isCompleted ? participant1Score : "—"}
            </span>
            <span className="text-xs text-white/40">
              {isCompleted ? "–" : "vs"}
            </span>
            <span className={isCompleted && !p2Won ? "text-white/50" : undefined}>
              {isCompleted ? participant2Score : "—"}
            </span>
          </div>
          <p className="truncate text-sm font-medium">{participant2Name}</p>
        </div>
        {isCompleted && playedAt && (
          <p className="mt-3 text-center text-xs text-muted-foreground">{formatDateTime(playedAt)}</p>
        )}
      </Card>
    </Link>
  );
}
