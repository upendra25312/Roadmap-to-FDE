import { useRef } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Circle, X } from 'lucide-react';
import type { StackLens, StageId, StageTabId } from '../../types/roadmap';
import { STAGES, TOTAL_CHECKPOINTS } from '../../data/stages';
import { TOOLS } from '../../data/tools';
import { TEMPLATES } from '../../data/templates';
import { useFocusTrap } from '../../hooks/useKeyboardShortcuts';
import { Accordion, Badge, CopyButton, DownloadButton } from '../ui/Primitives';
import { CostCalculator } from './CostCalculator';
import { AzureStageSection } from '../azure/AzureLens';
import { NAMING_NOTE } from '../../data/azure';

interface StageDrawerProps {
  stageId: StageId | null;
  activeTab: StageTabId;
  stackLens: StackLens;
  completedProofIds: string[];
  completedLabIds: string[];
  onClose: () => void;
  onChangeStage: (stageId: StageId) => void;
  onChangeTab: (tab: StageTabId) => void;
  onToggleProof: (id: string) => void;
  onToggleLab: (id: string) => void;
  onAnnounce: (msg: string) => void;
}

const TABS: { id: StageTabId; label: string }[] = [
  { id: 'overview', label: 'Overview & Playbook' },
  { id: 'proof', label: 'Proof of Work' },
  { id: 'traps', label: 'Traps & Fixes' },
  { id: 'tools', label: 'Skills & Tools' },
  { id: 'templates', label: 'Templates & Aids' },
];

export function StageDrawer({
  stageId,
  activeTab,
  stackLens,
  completedProofIds,
  completedLabIds,
  onClose,
  onChangeStage,
  onChangeTab,
  onToggleProof,
  onToggleLab,
  onAnnounce,
}: StageDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const stageIndex = STAGES.findIndex((s) => s.id === stageId);
  const stage = stageIndex >= 0 ? STAGES[stageIndex] : null;

  useFocusTrap(Boolean(stage), drawerRef, onClose);

  if (!stage) return null;

  const prevStage = stageIndex > 0 ? STAGES[stageIndex - 1] : null;
  const nextStage = stageIndex < STAGES.length - 1 ? STAGES[stageIndex + 1] : null;
  const stageTools = TOOLS.filter((t) => t.stageIds.includes(stage.id));
  const stageTemplates = TEMPLATES.filter((tpl) => tpl.stageIds.includes(stage.id));

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = TABS[(idx + step + TABS.length) % TABS.length].id;
    document.getElementById(`stage-tab-${next}`)?.focus();
    onChangeTab(next);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs">
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="stage-drawer-title"
        tabIndex={-1}
        className="flex h-full w-full max-w-2xl flex-col border-l border-[var(--border-strong)] bg-[var(--bg-canvas)] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-4">
          <div>
            <div className="flex items-center gap-2">
              <Badge tone="accent">STAGE {stage.number}</Badge>
              <Badge tone="neutral">
                {stackLens === 'azure' ? 'Azure Enterprise Lens' : 'Vendor-Neutral Lens'}
              </Badge>
            </div>
            <h2 id="stage-drawer-title" className="mt-2 text-2xl font-bold text-[var(--text-primary)]">
              {stage.name} — <span className="text-[var(--text-secondary)]">{stage.tagline}</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close stage drawer"
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Stage sections"
          className="flex overflow-x-auto border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4"
        >
          {TABS.map((tab, idx) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                id={`stage-tab-${tab.id}`}
                aria-controls="stage-tabpanel"
                tabIndex={selected ? 0 : -1}
                type="button"
                aria-selected={selected}
                onClick={() => onChangeTab(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`shrink-0 border-b-2 px-3 py-2.5 text-xs font-medium transition-colors ${
                  selected
                    ? 'border-[var(--accent)] text-[var(--accent)]'
                    : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div
          id="stage-tabpanel"
          role="tabpanel"
          aria-labelledby={`stage-tab-${activeTab}`}
          className="flex-1 overflow-y-auto p-5 space-y-5"
        >
          {activeTab === 'overview' && (
            <div className="space-y-5">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
                <div className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                  Core Objective
                </div>
                <p className="mt-1.5 text-sm text-[var(--text-primary)]">{stage.objective}</p>
              </div>

              {stackLens === 'azure' && (
                <div className="rounded-xl border border-[var(--status-info)]/35 bg-[var(--status-info)]/10 p-4">
                  <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--status-info)]">
                    Azure Enterprise Lens Tip
                  </div>
                  <p className="mt-1 text-sm text-[var(--text-primary)]">{stage.azureEnterpriseTip}</p>
                  <p className="mt-2 text-xs text-[var(--text-secondary)]">{NAMING_NOTE}</p>
                </div>
              )}

              {stage.expertUpgradeNote && (
                <div className="rounded-xl border border-[var(--status-warn)]/35 bg-[var(--status-warn)]/10 p-4">
                  <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--status-warn)]">
                    FDE Expert Upgrade
                  </div>
                  <p className="mt-1 text-sm text-[var(--text-primary)]">{stage.expertUpgradeNote}</p>
                </div>
              )}

              <div>
                <h3 className="mb-3 text-sm font-semibold text-[var(--text-primary)]">
                  In the Field (3 Core Plays)
                </h3>
                <div className="space-y-3">
                  {stage.fieldPlays.map((play, i) => (
                    <div
                      key={play.title}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
                    >
                      <div className="font-mono text-xs text-[var(--accent)]">PLAY 0{i + 1}</div>
                      <div className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                        {play.title}
                      </div>
                      <p className="mt-1 text-sm text-[var(--text-secondary)]">{play.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {stackLens === 'azure' && <AzureStageSection key={stage.id} stageId={stage.id} />}
            </div>
          )}

          {activeTab === 'proof' && (
            <div className="space-y-4">
              <p className="text-sm text-[var(--text-secondary)]">
                Check off each verifiable artifact as you produce it. Progress updates your global{' '}
                <span className="font-mono text-[var(--text-primary)]">x / {TOTAL_CHECKPOINTS}</span> tracker.
              </p>
              {stage.proofOfWork.map((item) => {
                const checked = completedProofIds.includes(item.id);
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-3"
                  >
                    <div className="flex items-start gap-3">
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        aria-label={`Mark ${item.title} complete`}
                        onClick={() => onToggleProof(item.id)}
                        className="mt-0.5 shrink-0 text-[var(--accent)]"
                      >
                        {checked ? (
                          <CheckCircle2 className="h-5 w-5" />
                        ) : (
                          <Circle className="h-5 w-5 text-[var(--text-secondary)]" />
                        )}
                      </button>
                      <div>
                        <div className="text-sm font-semibold text-[var(--text-primary)]">
                          {item.title}
                        </div>
                        <p className="mt-0.5 text-sm text-[var(--text-secondary)]">{item.summary}</p>
                      </div>
                    </div>

                    <Accordion title="What good looks like">
                      <ul className="list-disc space-y-1 pl-4 text-sm">
                        {item.whatGoodLooksLike.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </Accordion>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === 'traps' && (
            <div className="space-y-3">
              {stage.traps.map((trap) => (
                <Accordion
                  key={trap.id}
                  title={`Trap: ${trap.trap}`}
                  subtitle={`Do instead: ${trap.doInstead}`}
                  defaultOpen
                >
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-[var(--status-risk)]/30 bg-[var(--status-risk)]/10 p-3">
                      <div className="font-mono text-xs font-semibold uppercase text-[var(--status-risk)]">
                        The Trap
                      </div>
                      <p className="mt-1 text-sm text-[var(--text-primary)]">{trap.trap}</p>
                    </div>
                    <div className="rounded-lg border border-[var(--accent)]/30 bg-[var(--accent-soft)] p-3">
                      <div className="font-mono text-xs font-semibold uppercase text-[var(--accent)]">
                        Do This Instead
                      </div>
                      <p className="mt-1 text-sm text-[var(--text-primary)]">{trap.doInstead}</p>
                    </div>
                  </div>
                  <p className="mt-2.5 text-sm text-[var(--text-secondary)]">
                    <strong className="text-[var(--text-primary)]">Real Failure Consequence:</strong>{' '}
                    {trap.consequence}
                  </p>
                </Accordion>
              ))}
            </div>
          )}

          {activeTab === 'tools' && (
            <div className="space-y-5">
              <div>
                <h3 className="mb-2 text-sm font-semibold text-[var(--text-primary)]">Core Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {stage.coreSkills.map((skill) => (
                    <Badge key={skill} tone="neutral">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-2 text-sm font-semibold text-[var(--text-primary)]">
                  Dual-Lens Tooling ({stackLens === 'azure' ? 'Azure Enterprise' : 'Vendor-Neutral'})
                </h3>
                <div className="space-y-2.5">
                  {stageTools.map((tool) => (
                    <div
                      key={tool.id}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="text-sm font-semibold text-[var(--text-primary)]">
                          {stackLens === 'azure' ? tool.azureEquivalent : tool.name}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Badge tone={tool.priority === 'learn-first' ? 'accent' : 'neutral'}>
                            {tool.priority.replace('-', ' ')}
                          </Badge>
                          <Badge tone="info">{tool.category}</Badge>
                        </div>
                      </div>
                      <p className="mt-1 text-sm text-[var(--text-secondary)]">{tool.purpose}</p>
                      <div className="mt-2 text-xs text-[var(--text-secondary)]">
                        <span className="font-mono text-[var(--text-primary)]">
                          {stackLens === 'azure' ? 'Vendor-Neutral: ' : 'Azure Equivalent: '}
                        </span>
                        {stackLens === 'azure' ? tool.name : tool.azureEquivalent}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-2 text-sm font-semibold text-[var(--text-primary)]">
                  Stage Starter Labs (Checkable)
                </h3>
                <div className="space-y-2">
                  {stage.starterLabs.map((lab) => {
                    const done = completedLabIds.includes(lab.id);
                    return (
                      <div
                        key={lab.id}
                        className="flex items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5"
                      >
                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={done}
                          aria-label={`Mark ${lab.title} complete`}
                          onClick={() => onToggleLab(lab.id)}
                          className="mt-0.5 shrink-0 text-[var(--accent)]"
                        >
                          {done ? (
                            <CheckCircle2 className="h-5 w-5" />
                          ) : (
                            <Circle className="h-5 w-5 text-[var(--text-secondary)]" />
                          )}
                        </button>
                        <div>
                          <div className="text-sm font-medium text-[var(--text-primary)]">{lab.title}</div>
                          <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                            {stackLens === 'azure' ? lab.azureTask : lab.task}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'templates' && (
            <div className="space-y-4">
              {stageTemplates.map((tpl) => (
                <div
                  key={tpl.id}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="font-mono text-xs text-[var(--accent)]">{tpl.filename}</div>
                      <div className="text-sm font-semibold text-[var(--text-primary)]">{tpl.title}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <CopyButton
                        text={tpl.content}
                        onCopied={() => onAnnounce(`Copied ${tpl.filename}`)}
                      />
                      <DownloadButton
                        filename={tpl.filename}
                        pdfTitle={tpl.title}
                        label="Download PDF"
                        content={tpl.content}
                        mimeType={tpl.format === 'json' ? 'application/json' : 'text/markdown'}
                        onDownloaded={() => onAnnounce(`Downloaded ${tpl.title} as PDF`)}
                      />
                    </div>
                  </div>
                  <p className="mt-1.5 text-sm text-[var(--text-secondary)]">{tpl.summary}</p>
                </div>
              ))}

              {(stage.id === 'prototype' || stage.id === 'ship') && (
                <CostCalculator compact showFinopsLink={stackLens === 'azure'} />
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3">
          {prevStage ? (
            <button
              type="button"
              onClick={() => onChangeStage(prevStage.id)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Stage {prevStage.number}: {prevStage.name}
            </button>
          ) : (
            <span />
          )}

          {nextStage ? (
            <button
              type="button"
              onClick={() => onChangeStage(nextStage.id)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 py-1.5 text-xs font-semibold text-[var(--text-on-accent)] hover:opacity-90"
            >
              Stage {nextStage.number}: {nextStage.name}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onChangeStage('hear')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--accent)]"
            >
              Loop Back to Stage 01: HEAR
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
