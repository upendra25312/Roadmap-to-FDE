import { useRef, useState } from 'react';
import { RotateCcw, Upload, X } from 'lucide-react';
import { STAGES, TOTAL_CHECKPOINTS, TOTAL_DELIVERABLES, TOTAL_EXERCISES } from '../../data/stages';
import { useFocusTrap } from '../../hooks/useKeyboardShortcuts';
import { DownloadButton } from '../ui/Primitives';

interface ProgressModalProps {
  completedProofIds: string[];
  completedLabIds: string[];
  exportJson: string;
  onClose: () => void;
  onImportJson: (raw: string) => { ok: true } | { ok: false; error: string };
  onReset: () => void;
}

export function ProgressModal({
  completedProofIds,
  completedLabIds,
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

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setImportError(null);
    setImportSuccess(null);
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = onImportJson(text);
    if (res.ok) {
      setImportSuccess('Backup restored.');
    } else {
      setImportError(res.error);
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
              Your checklist
            </h2>
            <p className="mt-1 text-sm font-medium">{totalCompleted} of {TOTAL_CHECKPOINTS} done: {TOTAL_DELIVERABLES} deliverables and {TOTAL_EXERCISES} practice exercises in total.</p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Self-reported. Saved in this browser. Save a backup to use it elsewhere.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checklist"
            className="btn btn-secondary btn-sm icon-btn"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-2.5">
          {STAGES.map((stage) => {
            const powDone = stage.proofOfWork.filter((p) => completedProofIds.includes(p.id)).length;
            const labDone = stage.starterLabs.filter((l) => completedLabIds.includes(l.id)).length;
            const done = powDone + labDone;
            return (
              <div
                key={stage.id}
                className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-3.5 py-2.5 text-xs"
              >
                <div>
                  <span className="text-[var(--accent)]">{stage.number}.</span>{' '}
                  <span className="font-semibold text-[var(--text-primary)]">{stage.name}</span>
                  <span className="ml-2 text-[var(--text-secondary)]">
                    ({powDone}/{stage.proofOfWork.length} deliverables · {labDone}/{stage.starterLabs.length} exercises)
                  </span>
                </div>
                <span className="font-semibold">{done} / {stage.proofOfWork.length + stage.starterLabs.length}</span>
              </div>
            );
          })}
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

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
          <div className="flex flex-wrap items-center gap-2">
            <DownloadButton
              filename="roadmap-checklist-backup.json"
              content={exportJson}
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
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>

          {!confirmReset ? (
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
        </div>
      </div>
    </div>
  );
}
