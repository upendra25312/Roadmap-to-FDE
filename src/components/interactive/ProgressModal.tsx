import { useRef, useState } from 'react';
import { RotateCcw, Upload, X } from 'lucide-react';
import { STAGES } from '../../data/stages';
import { useFocusTrap } from '../../hooks/useKeyboardShortcuts';
import { Badge, DownloadButton } from '../ui/Primitives';

interface ProgressModalProps {
  isOpen: boolean;
  completedProofIds: string[];
  completedLabIds: string[];
  exportJson: string;
  onClose: () => void;
  onImportJson: (raw: string) => { ok: true } | { ok: false; error: string };
  onReset: () => void;
}

export function ProgressModal({
  isOpen,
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

  useFocusTrap(isOpen, containerRef, onClose);

  if (!isOpen) return null;

  const totalCompleted = completedProofIds.length + completedLabIds.length;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setImportError(null);
    setImportSuccess(null);
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = onImportJson(text);
    if (res.ok) {
      setImportSuccess('Progress imported and restored.');
    } else {
      setImportError(res.error);
    }
    e.target.value = '';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 px-4 backdrop-blur-xs">
      <div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="progress-modal-title"
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <Badge tone="accent">LOCAL-FIRST PROGRESS</Badge>
            <h2 id="progress-modal-title" className="mt-2 text-xl font-bold text-[var(--text-primary)]">
              {totalCompleted} / 30 Checkpoints Completed
            </h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Stored locally in your browser (`fde_map_state_v1`). Export or import JSON anytime.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close progress modal"
            className="rounded-lg border border-[var(--border-subtle)] p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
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
                  <span className="font-mono text-[var(--accent)]">{stage.number}</span>{' '}
                  <span className="font-semibold text-[var(--text-primary)]">{stage.name}</span>
                  <span className="ml-2 text-[var(--text-secondary)]">
                    ({powDone}/3 Proof · {labDone}/3 Labs)
                  </span>
                </div>
                <span className="font-mono font-semibold text-[var(--text-primary)]">{done} / 6</span>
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
              filename="fde-map-progress.json"
              content={exportJson}
              mimeType="application/json"
              label="Export JSON"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)]"
            >
              <Upload className="h-3.5 w-3.5" />
              Import JSON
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
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--status-risk)]/40 px-2.5 py-1.5 text-xs text-[var(--status-risk)] hover:bg-[var(--status-risk)]/10"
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
                className="rounded-lg bg-[var(--status-risk)] px-2.5 py-1.5 text-xs font-semibold text-white"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-[var(--border-subtle)] px-2 py-1.5 text-xs text-[var(--text-secondary)]"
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
