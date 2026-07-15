import { SKILL_LEVELS, levelIndex } from '../utils/format';

/**
 * Signature visual: skill level rendered as literal ladder rungs
 * (Beginner at the bottom, Expert at the top) rather than a generic bar.
 */
export default function SkillLadder({ level, size = 'default' }) {
  const idx = levelIndex(level);
  const rungs = SKILL_LEVELS.length;

  if (size === 'mini') {
    return (
      <div className="ladder-mini" title={level}>
        {SKILL_LEVELS.map((lvl, i) => (
          <div key={lvl} className={`rung ${i <= idx ? 'filled' : ''}`} style={{ height: `${8 + i * 4}px` }} />
        ))}
      </div>
    );
  }

  return (
    <div className="ladder">
      {SKILL_LEVELS.map((lvl, i) => (
        <div key={lvl} className={`ladder-rung ${i <= idx ? 'filled' : ''}`} />
      ))}
    </div>
  );
}
