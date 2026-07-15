/**
 * Placement-readiness visualization: a 5-step ladder that lights up
 * amber->rust as the score climbs, echoing "climbing toward job-readiness".
 */
export default function ReadinessLadder({ score = 0 }) {
  const steps = 5;
  const litSteps = Math.round((score / 100) * steps);

  return (
    <div className="readiness-ladder">
      {Array.from({ length: steps }).map((_, i) => {
        const stepFromBottom = i;
        const heightPct = 20 + stepFromBottom * 16;
        const isLit = steps - 1 - i < litSteps;
        return (
          <div
            key={i}
            className={`step ${isLit ? 'lit' : ''}`}
            style={{ height: `${heightPct}%`, order: steps - i }}
          />
        );
      })}
    </div>
  );
}
