const WIDTH = 600;
const HEIGHT = 220;
const usd = (v: number) => `${v < 0 ? '-' : ''}$${Math.abs(Math.round(v)).toLocaleString('en-US')}`;

/** Monthly net value against task volume, from none to twice today’s. Text stays outside the SVG so it never shrinks. */
export function BreakEvenChart({ marginPerTask, fixedMonthly, volume, breakEven }: { marginPerTask: number; fixedMonthly: number; volume: number; breakEven: number | null }) {
  const maxVolume = volume * 2;
  if (maxVolume <= 0) return <p className="muted text-sm">Enter a monthly task volume to draw the break-even line.</p>;
  const net = (v: number) => marginPerTask * v - fixedMonthly;
  const high = Math.max(0, net(0), net(maxVolume));
  const low = Math.min(0, net(0), net(maxVolume));
  const span = high - low || 1;
  const x = (v: number) => (v / maxVolume) * WIDTH;
  const y = (value: number) => HEIGHT - ((value - low) / span) * HEIGHT;
  const shown = breakEven !== null && breakEven <= maxVolume ? breakEven : null;
  const summary = breakEven === null
    ? 'No break-even: each task costs at least as much as the manual baseline.'
    : shown === null
      ? `Break-even needs ${breakEven.toLocaleString('en-US')} tasks a month, more than twice today’s volume.`
      : `Break-even at ${breakEven.toLocaleString('en-US')} tasks a month.`;

  return (
    <figure className="space-y-2">
      <figcaption className="text-sm font-semibold">Break-even: monthly net value by task volume</figcaption>
      <p role="status" className="text-sm">{summary} At {volume.toLocaleString('en-US')} tasks the net is {usd(net(volume))} a month.</p>
      <p className="muted text-xs">Top of chart {usd(high)}; bottom {usd(low)}. The dashed line is zero. The dot is break-even and the vertical line is today’s volume.</p>
      <svg viewBox={`-8 -8 ${WIDTH + 16} ${HEIGHT + 16}`} className="h-auto w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]" role="img" aria-label={`Net value rises with volume when a task is cheaper than the manual baseline. ${summary}`}>
        <line x1="0" y1={y(0)} x2={WIDTH} y2={y(0)} stroke="var(--text-secondary)" strokeDasharray="6 6" />
        <line x1={x(volume)} y1="0" x2={x(volume)} y2={HEIGHT} stroke="var(--border-strong)" />
        <line x1="0" y1={y(net(0))} x2={WIDTH} y2={y(net(maxVolume))} stroke="var(--accent)" strokeWidth="3" />
        {shown !== null && <circle data-testid="break-even-point" cx={x(shown)} cy={y(0)} r="7" fill="var(--accent)" />}
      </svg>
      <p className="muted flex justify-between text-xs"><span>0 tasks</span><span>{volume.toLocaleString('en-US')}</span><span>{maxVolume.toLocaleString('en-US')} tasks</span></p>
    </figure>
  );
}
