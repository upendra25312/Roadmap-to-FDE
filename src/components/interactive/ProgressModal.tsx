import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, RotateCcw, Upload, X } from 'lucide-react';
import { STAGES, TOTAL_CHECKPOINTS, stagePath } from '../../data/stages';
import { useFocusTrap } from '../../hooks/useKeyboardShortcuts';
import { DownloadButton } from '../ui/Primitives';
import { COMPETENCIES } from '../../data/path/model';
import { QUALITY_IDS } from '../../data/stageLearning';
import { restorePath, usePathState } from '../../hooks/usePathState';
import { CRITERION_IDS, emptyPath, fromBackup, type PathState } from '../../lib/path';

interface ProgressModalProps {
  completedProofIds: string[];
  completedLabIds: string[];
  /** Saved self-check answers can also be backed up and reset. */
  hasSelfCheck: boolean;
  /** Quality criteria ticked in self-review, across all stages. */
  qualityCount: number;
  exportJson: string;
  onClose: () => void;
  onImportJson: (raw: string) => { ok: true } | { ok: false; error: string };
  onReset: () => void;
}

export function ProgressModal({
  completedProofIds,
  completedLabIds,
  hasSelfCheck,
  qualityCount,
  exportJson,
  onClose,
  onImportJson,
  onReset,
}: ProgressModalProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importError, setImportError] = useState<string | null>(null);
  const [importSuccess, setImportSuccess] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  useFocusTrap(true, containerRef, onClose);

  const totalCompleted = completedProofIds.length + completedLabIds.length;
  const { state: path } = usePathState();
  const rated = Object.keys(path.ratings).length;
  const hasPath = JSON.stringify(path) !== JSON.stringify(emptyPath());
  const hasRoadmap = totalCompleted > 0 || hasSelfCheck || qualityCount > 0;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setImportError(null);
    setImportSuccess(null);
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    // “Your path” answers travel in the same file but are stored apart, so split them off.
    let roadmap = text;
    let restored: PathState | null = null;
    try {
      const parsed = JSON.parse(text);
      if (parsed?.path) {
        restored = fromBackup(parsed);
        if (!restored) {
          setImportError('The “Your path” answers in that file are not valid. Nothing changed.');
          e.target.value = '';
          return;
        }
        delete parsed.path;
        roadmap = JSON.stringify(parsed);
      }
    } catch {
      // Not JSON: the roadmap import below reports it.
    }
    const res = onImportJson(roadmap);
    if (!res.ok) {
      setImportError(res.error);
    } else if (restored && !restorePath(restored)) {
      setImportError('Roadmap ticks restored, but this browser could not save your “Your path” answers.');
    } else {
      setImportSuccess('Backup restored.');
    }
    e.target.value = '';
  };

  return (
    <div className="dialog-backdrop items-center">
      <div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="progress-modal-title"
        className="dialog max-w-lg p-5"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="progress-modal-title" className="mt-2 text-xl font-bold text-[var(--text-primary)]">
              My progress
            </h2>
            <p className="mt-1 text-sm font-medium">Track what you’ve practised. Open a stage and tick items as you finish them.</p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {totalCompleted} of {TOTAL_CHECKPOINTS} done: things to produce and practice exercises.{qualityCount > 0 && ` ${qualityCount} of ${QUALITY_IDS.size} self-checks ticked.`} Saved in this browser only.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close my progress"
            className="btn btn-secondary btn-sm icon-btn"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-2.5">
          {STAGES.map((stage) => {
            const done =
              stage.proofOfWork.filter((p) => completedProofIds.includes(p.id)).length +
              stage.starterLabs.filter((l) => completedLabIds.includes(l.id)).length;
            return (
              <Link
                key={stage.id}
                to={{ pathname: stagePath(stage.id), hash: 'deliverables' }}
                onClick={onClose}
                className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] px-3.5 py-2.5 text-sm hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
              >
                <span className="font-semibold">{stage.number}. {stage.name}</span>
                <span className="muted flex items-center gap-2 tabular-nums">
                  {done} of {stage.proofOfWork.length + stage.starterLabs.length}
                  <ChevronRight aria-hidden="true" className="h-4 w-4" />
                </span>
              </Link>
            );
          })}
          <Link
            to="/path/assess/"
            onClick={onClose}
            className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] px-3.5 py-2.5 text-sm hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
          >
            <span className="font-semibold">Your path</span>
            <span className="muted flex items-center gap-2 text-right tabular-nums">
              {hasPath ? `${rated} of ${COMPETENCIES.length} skills rated · ${path.done.length} of ${CRITERION_IDS.size} project self-checks` : 'Not started'}
              <ChevronRight aria-hidden="true" className="h-4 w-4 shrink-0" />
            </span>
          </Link>
        </div>

        {importError && (
          <div role="alert" className="mt-3 rounded-lg border border-[var(--status-risk)]/40 bg-[var(--status-risk)]/10 p-2.5 text-xs text-[var(--status-risk)]">
            {importError}
          </div>
        )}
        {importSuccess && (
          <div role="status" className="mt-3 rounded-lg border border-[var(--accent)]/40 bg-[var(--accent-soft)] p-2.5 text-xs text-[var(--accent)]">
            {importSuccess}
          </div>
        )}

        <input ref={fileInputRef} type="file" accept="application/json,.json" onChange={handleFileChange} className="hidden" />
        {!hasRoadmap && !hasPath ? (
          <p className="mt-4 border-t border-[var(--border-subtle)] pt-3 text-sm">
            <button type="button" onClick={() => fileInputRef.current?.click()} className="link min-h-11 cursor-pointer">
              Restore a backup from another device
            </button>
          </p>
        ) : (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
            <div className="flex flex-wrap items-center gap-2">
              <DownloadButton
                filename="roadmap-checklist-backup.json"
                content={hasPath ? JSON.stringify({ ...JSON.parse(exportJson), path }, null, 2) : exportJson}
                mimeType="application/json"
                label="Save backup"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="btn btn-secondary btn-sm"
              >
                <Upload className="h-3.5 w-3.5" />
                Restore backup
              </button>
            </div>

            {!hasRoadmap ? null : !confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="btn btn-secondary btn-sm !text-[var(--status-risk)]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    onReset();
                    setConfirmReset(false);
                  }}
                  className="btn btn-sm bg-[var(--status-risk)] text-[var(--bg-surface)]"
                >
                  Confirm Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="btn btn-secondary btn-sm"
                >
                  Cancel
                </button>
              </div>
            )}
            <p className="muted w-full text-xs">
              One backup holds your roadmap ticks, self-check and Your path answers. Reset leaves Your path answers alone.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
