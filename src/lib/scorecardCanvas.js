import { formatDurationCompact, formatPenalty } from './scoring';

function drawRoundedRect(ctx, x, y, w, h, r) {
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

function wrapText(ctx, text, maxWidth) {
  const words = String(text || '').split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawLogo(ctx, x, y, size) {
  drawRoundedRect(ctx, x, y, size, size, size * 0.25);
  const grad = ctx.createLinearGradient(x, y, x + size, y + size);
  grad.addColorStop(0, '#6366f1');
  grad.addColorStop(1, '#4338ca');
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = Math.max(2.5, size * 0.085);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(x + size * 0.18, y + size * 0.55);
  ctx.lineTo(x + size * 0.34, y + size * 0.55);
  ctx.lineTo(x + size * 0.43, y + size * 0.32);
  ctx.lineTo(x + size * 0.56, y + size * 0.7);
  ctx.lineTo(x + size * 0.65, y + size * 0.48);
  ctx.lineTo(x + size * 0.82, y + size * 0.48);
  ctx.stroke();

  ctx.fillStyle = '#c7d2fe';
  ctx.beginPath();
  ctx.arc(x + size * 0.78, y + size * 0.3, size * 0.065, 0, Math.PI * 2);
  ctx.fill();
}

function drawAccuracyRing(ctx, cx, cy, radius, thickness, accuracy) {
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
  ctx.lineWidth = thickness;
  ctx.stroke();

  const ratio = Math.min(1, Math.max(0, (Number(accuracy) || 0) / 100));
  const start = -Math.PI / 2;
  const end = start + Math.PI * 2 * ratio;

  const grad = ctx.createLinearGradient(cx - radius, cy - radius, cx + radius, cy + radius);
  grad.addColorStop(0, '#818cf8');
  grad.addColorStop(1, '#34d399');

  ctx.beginPath();
  ctx.arc(cx, cy, radius, start, end);
  ctx.strokeStyle = grad;
  ctx.lineWidth = thickness;
  ctx.lineCap = 'round';
  ctx.stroke();

  ctx.fillStyle = '#f8fafc';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `800 ${Math.round(radius * 0.48)}px Inter, system-ui, sans-serif`;
  ctx.fillText(`${Math.round(accuracy)}%`, cx, cy - radius * 0.08);

  ctx.fillStyle = '#94a3b8';
  ctx.font = `600 ${Math.round(radius * 0.17)}px Inter, system-ui, sans-serif`;
  ctx.fillText('ACCURACY', cx, cy + radius * 0.28);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
}

export function renderScorecardCanvas(attempt, { candidateName = 'Aspirant', layout = 'portrait' } = {}) {
  const isPortrait = layout === 'portrait';
  const width = isPortrait ? 1080 : 1200;
  const height = isPortrait ? 1350 : 630;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  // Deep slate-indigo gradient backdrop
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#0f172a');
  bg.addColorStop(0.55, '#1e1b4b');
  bg.addColorStop(1, '#0f172a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle decorative glow orbs
  const orb1 = ctx.createRadialGradient(width * 0.85, height * 0.12, 10, width * 0.85, height * 0.12, 360);
  orb1.addColorStop(0, 'rgba(99, 102, 241, 0.28)');
  orb1.addColorStop(1, 'rgba(99, 102, 241, 0)');
  ctx.fillStyle = orb1;
  ctx.fillRect(0, 0, width, height);

  const orb2 = ctx.createRadialGradient(width * 0.12, height * 0.88, 10, width * 0.12, height * 0.88, 320);
  orb2.addColorStop(0, 'rgba(16, 185, 129, 0.18)');
  orb2.addColorStop(1, 'rgba(16, 185, 129, 0)');
  ctx.fillStyle = orb2;
  ctx.fillRect(0, 0, width, height);

  // Subtle grid pattern
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
  ctx.lineWidth = 1;
  for (let gx = 0; gx < width; gx += 60) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, height);
    ctx.stroke();
  }
  for (let gy = 0; gy < height; gy += 60) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(width, gy);
    ctx.stroke();
  }

  const r = attempt.result || {};
  const pad = isPortrait ? 64 : 52;
  const dateStr = new Date(attempt.completedAt || Date.now()).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  if (isPortrait) {
    // Header
    drawLogo(ctx, pad, pad, 62);
    ctx.fillStyle = '#f8fafc';
    ctx.font = '800 32px Inter, system-ui, sans-serif';
    ctx.fillText('RankPulse', pad + 78, pad + 29);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 18px Inter, system-ui, sans-serif';
    ctx.fillText('Mock Test Scorecard', pad + 78, pad + 54);

    // Date pill
    const badgeText = attempt.examTag || 'PRACTICE MOCK';
    ctx.font = '700 17px Inter, system-ui, sans-serif';
    const bw = ctx.measureText(badgeText).width + 36;
    drawRoundedRect(ctx, width - pad - bw, pad + 10, bw, 42, 21);
    ctx.fillStyle = 'rgba(99, 102, 241, 0.24)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(129, 140, 248, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#c7d2fe';
    ctx.fillText(badgeText, width - pad - bw + 18, pad + 37);

    // Title block
    ctx.fillStyle = '#f8fafc';
    ctx.font = '800 44px Inter, system-ui, sans-serif';
    const titleLines = wrapText(ctx, attempt.mockTitle || 'CBT Mock Test', width - pad * 2).slice(0, 2);
    let ty = 195;
    for (const line of titleLines) {
      ctx.fillText(line, pad, ty);
      ty += 54;
    }

    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 22px Inter, system-ui, sans-serif';
    ctx.fillText(`Candidate: ${candidateName}   •   ${dateStr}   •   Penalty: ${formatPenalty(r.negativeMark)}`, pad, ty + 6);

    // Main Score Card
    const cardY = ty + 48;
    const cardH = 310;
    drawRoundedRect(ctx, pad, cardY, width - pad * 2, cardH, 28);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#a5b4fc';
    ctx.font = '700 20px Inter, system-ui, sans-serif';
    ctx.fillText('FINAL SCORE', pad + 48, cardY + 62);

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 108px Inter, system-ui, sans-serif';
    const scoreStr = String(r.score ?? 0);
    ctx.fillText(scoreStr, pad + 48, cardY + 172);
    const sw = ctx.measureText(scoreStr).width;
    ctx.fillStyle = '#94a3b8';
    ctx.font = '700 40px Inter, system-ui, sans-serif';
    ctx.fillText(`/ ${r.maxScore ?? 0}`, pad + 60 + sw, cardY + 172);

    drawRoundedRect(ctx, pad + 48, cardY + 210, 260, 50, 25);
    ctx.fillStyle = 'rgba(16, 185, 129, 0.16)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(52, 211, 153, 0.4)';
    ctx.stroke();
    ctx.fillStyle = '#6ee7b7';
    ctx.font = '700 20px Inter, system-ui, sans-serif';
    ctx.fillText(`Est. Band: ${r.estimatedPercentile || '—'}`, pad + 72, cardY + 242);

    drawAccuracyRing(ctx, width - pad - 165, cardY + cardH / 2, 108, 18, r.accuracyPercent || 0);

    // 4 Stat Pills
    const statsY = cardY + cardH + 34;
    const gap = 22;
    const boxW = (width - pad * 2 - gap * 3) / 4;
    const statItems = [
      { label: 'CORRECT', val: `${r.correct ?? 0}`, color: '#34d399' },
      { label: 'WRONG', val: `${r.wrong ?? 0}`, color: '#fb7185' },
      { label: 'TIME TAKEN', val: formatDurationCompact(r.elapsedSeconds || 0), color: '#c7d2fe' },
      { label: 'TIME TRAPS', val: `${r.timeTrapsCount ?? 0}`, color: '#fbbf24' },
    ];
    statItems.forEach((st, idx) => {
      const bx = pad + idx * (boxW + gap);
      drawRoundedRect(ctx, bx, statsY, boxW, 118, 22);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.09)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = '#94a3b8';
      ctx.font = '700 15px Inter, system-ui, sans-serif';
      ctx.fillText(st.label, bx + 22, statsY + 38);

      ctx.fillStyle = st.color;
      ctx.font = '800 38px Inter, system-ui, sans-serif';
      ctx.fillText(st.val, bx + 22, statsY + 86);
    });

    // Section Breakdown Card
    const secY = statsY + 150;
    const sections = (r.sectionBreakdown || []).slice(0, 4);
    const secCardH = Math.max(220, 96 + sections.length * 74);
    drawRoundedRect(ctx, pad, secY, width - pad * 2, secCardH, 26);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.stroke();

    ctx.fillStyle = '#e2e8f0';
    ctx.font = '700 22px Inter, system-ui, sans-serif';
    ctx.fillText('Section Performance', pad + 36, secY + 48);

    const barMaxW = width - pad * 2 - 72;
    sections.forEach((sec, i) => {
      const ry = secY + 90 + i * 74;
      ctx.fillStyle = '#f8fafc';
      ctx.font = '600 21px Inter, system-ui, sans-serif';
      ctx.fillText(sec.section, pad + 36, ry);

      const meta = `${sec.correct}/${sec.total} right  •  ${Math.round(sec.accuracyPercent || 0)}% acc  •  Score ${sec.score}`;
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '600 18px Inter, system-ui, sans-serif';
      const mw = ctx.measureText(meta).width;
      ctx.fillText(meta, width - pad - 36 - mw, ry);

      // Bar track
      drawRoundedRect(ctx, pad + 36, ry + 16, barMaxW, 16, 8);
      ctx.fillStyle = 'rgba(148, 163, 184, 0.18)';
      ctx.fill();

      const fillRatio = sec.total > 0 ? Math.min(1, Math.max(0.03, sec.correct / sec.total)) : 0;
      if (fillRatio > 0) {
        drawRoundedRect(ctx, pad + 36, ry + 16, barMaxW * fillRatio, 16, 8);
        const barGrad = ctx.createLinearGradient(pad + 36, 0, pad + 36 + barMaxW, 0);
        barGrad.addColorStop(0, '#6366f1');
        barGrad.addColorStop(1, '#34d399');
        ctx.fillStyle = barGrad;
        ctx.fill();
      }
    });

    // Footer
    ctx.fillStyle = '#64748b';
    ctx.font = '600 19px Inter, system-ui, sans-serif';
    ctx.fillText('Beat negative marks. Turn mistakes into rank.', pad, height - 62);
    ctx.fillStyle = '#a5b4fc';
    ctx.font = '700 20px Inter, system-ui, sans-serif';
    const brandFoot = 'RANKPULSE EXAM SIMULATOR';
    const fw = ctx.measureText(brandFoot).width;
    ctx.fillText(brandFoot, width - pad - fw, height - 62);
  } else {
    // Landscape 1200 x 630
    drawLogo(ctx, pad, 42, 52);
    ctx.fillStyle = '#f8fafc';
    ctx.font = '800 28px Inter, system-ui, sans-serif';
    ctx.fillText('RankPulse', pad + 66, 67);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 16px Inter, system-ui, sans-serif';
    ctx.fillText('Exam Scorecard', pad + 66, 88);

    const badgeText = attempt.examTag || 'CBT MOCK';
    ctx.font = '700 15px Inter, system-ui, sans-serif';
    const bw = ctx.measureText(badgeText).width + 30;
    drawRoundedRect(ctx, width - pad - bw, 46, bw, 38, 19);
    ctx.fillStyle = 'rgba(99, 102, 241, 0.25)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(129, 140, 248, 0.5)';
    ctx.stroke();
    ctx.fillStyle = '#c7d2fe';
    ctx.fillText(badgeText, width - pad - bw + 15, 70);

    // Title
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 40px Inter, system-ui, sans-serif';
    const titleLines = wrapText(ctx, attempt.mockTitle || 'CBT Mock Test', 740).slice(0, 1);
    ctx.fillText(titleLines[0] || '', pad, 160);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 20px Inter, system-ui, sans-serif';
    ctx.fillText(`${candidateName}  •  ${dateStr}  •  Penalty ${formatPenalty(r.negativeMark)}`, pad, 194);

    // Score panel
    drawRoundedRect(ctx, pad, 224, width - pad * 2, 220, 24);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.stroke();

    ctx.fillStyle = '#a5b4fc';
    ctx.font = '700 16px Inter, system-ui, sans-serif';
    ctx.fillText('FINAL SCORE', pad + 38, 270);
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 84px Inter, system-ui, sans-serif';
    const scoreStr = String(r.score ?? 0);
    ctx.fillText(scoreStr, pad + 38, 355);
    const sw = ctx.measureText(scoreStr).width;
    ctx.fillStyle = '#94a3b8';
    ctx.font = '700 32px Inter, system-ui, sans-serif';
    ctx.fillText(`/ ${r.maxScore ?? 0}`, pad + 48 + sw, 355);

    ctx.fillStyle = '#6ee7b7';
    ctx.font = '700 18px Inter, system-ui, sans-serif';
    ctx.fillText(`Est. Percentile Band: ${r.estimatedPercentile || '—'}  •  Attempt Rate: ${Math.round(r.attemptRatePercent || 0)}%`, pad + 38, 405);

    drawAccuracyRing(ctx, width - pad - 140, 334, 80, 14, r.accuracyPercent || 0);

    // Bottom 4 metrics
    const gap = 18;
    const bwStat = (width - pad * 2 - gap * 3) / 4;
    const items = [
      { label: 'CORRECT', val: `${r.correct ?? 0}`, color: '#34d399' },
      { label: 'WRONG', val: `${r.wrong ?? 0}`, color: '#fb7185' },
      { label: 'TIME', val: formatDurationCompact(r.elapsedSeconds || 0), color: '#c7d2fe' },
      { label: 'TIME TRAPS (>60s)', val: `${r.timeTrapsCount ?? 0}`, color: '#fbbf24' },
    ];
    items.forEach((it, i) => {
      const x = pad + i * (bwStat + gap);
      drawRoundedRect(ctx, x, 472, bwStat, 94, 18);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.stroke();
      ctx.fillStyle = '#94a3b8';
      ctx.font = '700 13px Inter, system-ui, sans-serif';
      ctx.fillText(it.label, x + 20, 502);
      ctx.fillStyle = it.color;
      ctx.font = '800 32px Inter, system-ui, sans-serif';
      ctx.fillText(it.val, x + 20, 544);
    });

    ctx.fillStyle = '#64748b';
    ctx.font = '600 15px Inter, system-ui, sans-serif';
    ctx.fillText('Generated with RankPulse Exam Simulator', pad, 600);
  }

  return canvas;
}

export function downloadCanvasPng(canvas, filename = 'rankpulse-scorecard.png') {
  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL('image/png');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
