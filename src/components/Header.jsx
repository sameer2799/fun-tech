import { rankFor, BADGES } from '../lib/rewards';

export default function Header({ store, total, darkMode, onToggleDarkMode, onEditProfile, onReset }) {
  const { points, streak } = store.stats;
  const rank = rankFor(points);
  const solved = Object.values(store.progress).filter((p) => p.solved).length;
  return (
    <header className="top">
      <div className="brandBlock">
        <div className="brand">Bloom SQL</div>
        <span className="welcome-name">A little learning, {store.profile.name}</span>
      </div>
      <div className="headerControls">
        <details className="progress-menu">
          <summary>My progress <span className="progress-chevron" aria-hidden="true" /></summary>
          <div className="progress-popover" aria-label="Your progress">
            <div className="progress-rank">
              <span className="progress-emoji" aria-hidden="true">{rank.emoji}</span>
              <span><strong>{rank.name}</strong><small>Current rank</small></span>
            </div>
            <div className="progress-stats">
              <span><strong>{points}</strong><small>points</small></span>
              <span><strong>{streak}</strong><small>current streak</small></span>
              <span><strong>{solved}/{total}</strong><small>questions solved</small></span>
            </div>
            <div className="progress-badges">
              <strong>Badges</strong>
              {BADGES.filter((b) => store.badges.includes(b.id)).length ? (
                <span className="badges">
                  {BADGES.filter((b) => store.badges.includes(b.id)).map((b) => <span key={b.id} title={b.name} aria-label={b.name}>{b.emoji}</span>)}
                </span>
              ) : <small>Earn your first badge as you learn.</small>}
            </div>
          </div>
        </details>
        <button className="theme-toggle" type="button" onClick={onToggleDarkMode} aria-pressed={darkMode}>
          <span aria-hidden="true">{darkMode ? '☀' : '☾'}</span> {darkMode ? 'Light mode' : 'Dark mode'}
        </button>
        <div className="actions">
          <button className="link" onClick={onEditProfile}>Edit profile</button>
          <button className="link" onClick={() => window.confirm('Erase all progress?') && onReset()}>Reset</button>
        </div>
      </div>
    </header>
  );
}
