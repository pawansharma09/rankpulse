import { formatDurationCompact } from './scoring';

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export function renderDuelScorecardCanvas({
  packTitle,
  roomCode,
  totalQuestions,
  me,
  opponent,
  outcome, // 'win' | 'loss' | 'draw'
}) {
  const width = 1200;
  const height = 680;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  // Deep dramatic backdrop
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#0f172a');
  bg.addColorStop(0.5, '#1e1b4b');
  bg.addColorStop(1, '#0f172a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  const glow1 = ctx.createRadialGradient(260, 340, 20, 260, 340, 340);
  glow1.addColorStop(0, 'rgba(99, 102, 241, 0.25)');
  glow1.addColorStop(1, 'rgba(99, 102, 241, 0)');
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, width, height);

  const glow2 = ctx.createRadialGradient(940, 340, 20, 940, 340, 340);
  glow2.addColorStop(0, 'rgba(16, 185, 129, 0.2)');
  glow2.addColorStop(1, 'rgba(16, 185, 129, 0)');
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, width, height);

  // Header
  ctx.fillStyle = '#a5b4fc';
  ctx.font = '800 18px Inter, system-ui, sans-serif';
  ctx.fillText('RANKPULSE • 1V1 LIVE QUIZ DUEL', 60, 62);

  ctx.fillStyle = '#f8fafc';
  ctx.font = '800 34px Inter, system-ui, sans-serif';
  const banner =
    outcome === 'win'
      ? `🏆 ${me.name} Wins the Duel!`
      : outcome === 'loss'
        ? `🏆 ${opponent.name} Wins the Duel!`
        : '🤝 Deadlock! It’s a Tie!';
  ctx.fillText(banner, 60, 112);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 18px Inter, system-ui, sans-serif';
  ctx.fillText(`${packTitle}  •  ${totalQuestions} Questions  •  Room ${roomCode}`, 60, 146);

  // Two player cards
  const cards = [
    { data: me, x: 60, accent: '#818cf8', isWinner: outcome === 'win' },
    { data: opponent, x: 650, accent: '#34d399', isWinner: outcome === 'loss' },
  ];

  for (const c of cards) {
    roundRect(ctx, c.x, 195, 490, 395, 28);
    ctx.fillStyle = c.isWinner ? 'rgba(99, 102, 241, 0.14)' : 'rgba(255, 255, 255, 0.05)';
    ctx.fill();
    ctx.strokeStyle = c.isWinner ? '#fbbf24' : 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = c.isWinner ? 3 : 1.5;
    ctx.stroke();

    if (c.isWinner) {
      roundRect(ctx, c.x + 34, 222, 130, 32, 16);
      ctx.fillStyle = 'rgba(251, 191, 36, 0.2)';
      ctx.fill();
      ctx.fillStyle = '#fde68a';
      ctx.font = '800 14px Inter, system-ui, sans-serif';
      ctx.fillText('WINNER', c.x + 68, 244);
    }

    ctx.fillStyle = '#f8fafc';
    ctx.font = '800 32px Inter, system-ui, sans-serif';
    ctx.fillText((c.data.name || 'Player').slice(0, 18), c.x + 34, c.isWinner ? 300 : 270);

    ctx.fillStyle = c.accent;
    ctx.font = '800 84px Inter, system-ui, sans-serif';
    ctx.fillText(String(c.data.score ?? 0), c.x + 34, 395);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '700 26px Inter, system-ui, sans-serif';
    ctx.fillText(`/ ${totalQuestions}`, c.x + 34 + ctx.measureText(String(c.data.score ?? 0)).width + 14, 395);

    const acc = c.data.answered > 0 ? Math.round((c.data.correct / c.data.answered) * 100) : 0;
    const rows = [
      ['Correct', `${c.data.correct ?? 0}`],
      ['Wrong', `${c.data.wrong ?? 0}`],
      ['Accuracy', `${acc}%`],
      ['Time Taken', formatDurationCompact(c.data.elapsedSec || 0)],
    ];

    let ry = 452;
    ctx.font = '600 19px Inter, system-ui, sans-serif';
    for (const [k, v] of rows) {
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(k, c.x + 34, ry);
      ctx.fillStyle = '#f8fafc';
      const vw = ctx.measureText(v).width;
      ctx.fillText(v, c.x + 456 - vw, ry);
      ry += 32;
    }
  }

  // VS badge
  ctx.beginPath();
  ctx.arc(600, 392, 34, 0, Math.PI * 2);
  ctx.fillStyle = '#0f172a';
  ctx.fill();
  ctx.strokeStyle = '#6366f1';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 22px Inter, system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('VS', 600, 400);
  ctx.textAlign = 'left';

  // Footer
  ctx.fillStyle = '#64748b';
  ctx.font = '600 16px Inter, system-ui, sans-serif';
  ctx.fillText('Zero-lag Peer-to-Peer Exam Duel • Challenge friends on RankPulse', 60, 640);

  return canvas;
}
