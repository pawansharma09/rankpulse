import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Peer from 'peerjs';
import {
  Swords,
  Copy,
  Share2,
  Loader2,
  Clock,
  Trophy,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Wifi,
  WifiOff,
  Download,
  Send,
  ArrowRight,
  Users,
} from 'lucide-react';
import { BUILT_IN_MOCKS } from '../data/builtInMocks';
import { useApp } from '../context/AppContext';
import { localizeOptions, localizeText } from '../lib/i18n';
import { formatClock, formatDurationCompact, formatPenalty, NEGATIVE_MARK_OPTIONS, roundScore } from '../lib/scoring';
import { renderDuelScorecardCanvas } from '../lib/duelScorecard';
import { downloadCanvasPng } from '../lib/scorecardCanvas';
import { ANALYTICS_EVENTS, trackEvent } from '../utils/analytics';

const ROOM_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function makeRoomCode() {
  let code = '';
  for (let i = 0; i < 6; i += 1) {
    code += ROOM_CHARS[Math.floor(Math.random() * ROOM_CHARS.length)];
  }
  return code;
}

function peerIdFor(code) {
  return `rankpulse-duel-v2-${String(code || '').trim().toUpperCase()}`;
}

function shuffleSample(list, count) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(count, copy.length));
}

function computeStats(questions, answers, negMark, elapsedSec, finished) {
  let correct = 0;
  let wrong = 0;
  let answered = 0;
  for (const q of questions) {
    const pick = answers[q.id];
    if (pick === undefined || pick === null) continue;
    answered += 1;
    if (pick === Number(q.correctIndex)) correct += 1;
    else wrong += 1;
  }
  return {
    answered,
    correct,
    wrong,
    score: roundScore(correct - wrong * (Number(negMark) || 0)),
    elapsedSec,
    finished,
  };
}

export default function LiveDuel() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { allMocks, profileName, setProfileName, language, showToast } = useApp();

  const [phase, setPhase] = useState('lobby'); // 'lobby' | 'hosting' | 'joining' | 'playing' | 'results'
  const [playerName, setPlayerName] = useState(profileName || 'Aspirant');
  const [selectedPackId, setSelectedPackId] = useState(BUILT_IN_MOCKS[0]?.id || '');
  const [questionCount, setQuestionCount] = useState(10);
  const [durationMin, setDurationMin] = useState(8);
  const [negativeMark, setNegativeMark] = useState(1 / 3);

  const [roomCode, setRoomCode] = useState('');
  const [joinInput, setJoinInput] = useState(() => (searchParams.get('duel') || '').toUpperCase().slice(0, 6));
  const [isHost, setIsHost] = useState(false);
  const [connStatus, setConnStatus] = useState('idle'); // 'idle' | 'waiting' | 'connected' | 'disconnected' | 'error'
  const [statusMessage, setStatusMessage] = useState('');

  // Active Duel state
  const [duelMeta, setDuelMeta] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [myAnswers, setMyAnswers] = useState({});
  const [myLocked, setMyLocked] = useState({});
  const [remainingSec, setRemainingSec] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [myFinished, setMyFinished] = useState(false);
  const [opponentState, setOpponentState] = useState({
    name: 'Opponent',
    answered: 0,
    correct: 0,
    wrong: 0,
    score: 0,
    elapsedSec: 0,
    finished: false,
  });

  const peerRef = useRef(null);
  const connRef = useRef(null);
  const timeoutRef = useRef(null);

  const cleanupPeer = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    try {
      connRef.current?.close();
    } catch {
      // ignore
    }
    try {
      peerRef.current?.destroy();
    } catch {
      // ignore
    }
    connRef.current = null;
    peerRef.current = null;
  }, []);

  useEffect(() => () => cleanupPeer(), [cleanupPeer]);

  const sendPacket = useCallback((packet) => {
    try {
      if (connRef.current && connRef.current.open) {
        connRef.current.send(packet);
      }
    } catch {
      // ignore transient channel errors
    }
  }, []);

  const startLocalDuel = useCallback((payload) => {
    setDuelMeta({
      packTitle: payload.packTitle,
      negativeMark: payload.negativeMark,
      durationSec: payload.durationSec,
      roomCode: payload.roomCode,
    });
    setQuestions(payload.questions);
    setCurrentIdx(0);
    setMyAnswers({});
    setMyLocked({});
    setElapsedSec(0);
    setRemainingSec(payload.durationSec);
    setMyFinished(false);
    setOpponentState({
      name: payload.opponentName || 'Opponent',
      answered: 0,
      correct: 0,
      wrong: 0,
      score: 0,
      elapsedSec: 0,
      finished: false,
    });
    setPhase('playing');
    setConnStatus('connected');
    setStatusMessage('');
  }, []);

  const attachConnectionHandlers = useCallback(
    (conn, hostMode, hostPayloadFactory) => {
      connRef.current = conn;

      conn.on('open', () => {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
          timeoutRef.current = null;
        }
        setConnStatus('connected');
        if (hostMode && hostPayloadFactory) {
          const pkt = hostPayloadFactory();
          conn.send({ type: 'START_DUEL', payload: pkt });
          startLocalDuel({ ...pkt, opponentName: 'Opponent' });
        } else {
          conn.send({ type: 'JOIN_HELLO', name: (playerName || 'Challenger').trim() });
        }
      });

      conn.on('data', (msg) => {
        if (!msg || typeof msg !== 'object') return;
        if (msg.type === 'JOIN_HELLO') {
          setOpponentState((prev) => ({ ...prev, name: msg.name || 'Challenger' }));
        } else if (msg.type === 'START_DUEL' && msg.payload) {
          startLocalDuel({
            ...msg.payload,
            opponentName: msg.payload.hostName || 'Host',
          });
          conn.send({ type: 'JOIN_HELLO', name: (playerName || 'Challenger').trim() });
        } else if (msg.type === 'PROGRESS' && msg.stats) {
          setOpponentState((prev) => ({
            ...prev,
            ...msg.stats,
            name: msg.name || prev.name,
          }));
        } else if (msg.type === 'REMATCH' && msg.payload) {
          startLocalDuel({
            ...msg.payload,
            opponentName: opponentState.name,
          });
          showToast('Rematch started!', 'success', 2200);
        }
      });

      conn.on('close', () => {
        setConnStatus('disconnected');
        setStatusMessage('Opponent disconnected. You can finish solo or start a new room.');
      });

      conn.on('error', () => {
        setConnStatus('error');
        setStatusMessage('Direct connection interrupted. Try a quick rematch or fresh room.');
      });
    },
    [opponentState.name, playerName, showToast, startLocalDuel]
  );

  const selectedMock = useMemo(
    () => allMocks.find((m) => m.id === selectedPackId) || BUILT_IN_MOCKS[0],
    [allMocks, selectedPackId]
  );

  const buildDuelPacket = useCallback(
    (code) => {
      const qs = shuffleSample(selectedMock.questions || [], questionCount);
      return {
        roomCode: code,
        packTitle: selectedMock.title,
        hostName: (playerName || 'Host').trim(),
        negativeMark,
        durationSec: durationMin * 60,
        questions: qs,
      };
    },
    [selectedMock, questionCount, playerName, negativeMark, durationMin]
  );

  function handleHostRoom() {
    cleanupPeer();
    const trimmedName = (playerName || 'Aspirant').trim().slice(0, 24);
    setProfileName(trimmedName);
    const code = makeRoomCode();
    setRoomCode(code);
    setIsHost(true);
    setPhase('hosting');
    setConnStatus('waiting');
    setStatusMessage('Waiting for your opponent to join using the code or link…');

    trackEvent(ANALYTICS_EVENTS.DUEL_CREATED, {
      pack: selectedMock.examTag || 'mock',
      count: questionCount,
    });

    const peer = new Peer(peerIdFor(code), {
      config: {
        iceServers: [
          { urls: 'stun:stun.l.google.com:19302' },
          { urls: 'stun:stun1.l.google.com:19302' },
        ],
      },
    });
    peerRef.current = peer;

    peer.on('open', () => {
      setConnStatus('waiting');
    });

    peer.on('connection', (conn) => {
      attachConnectionHandlers(conn, true, () => buildDuelPacket(code));
    });

    peer.on('error', () => {
      setConnStatus('error');
      setStatusMessage('Could not create live room right now. Check your network and try again.');
    });
  }

  function handleJoinRoom(codeOverride) {
    const code = String(codeOverride ?? joinInput).trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (code.length < 4) {
      showToast('Please enter the 6-character room code.', 'error');
      return;
    }

    cleanupPeer();
    const trimmedName = (playerName || 'Challenger').trim().slice(0, 24);
    setProfileName(trimmedName);
    setRoomCode(code);
    setIsHost(false);
    setPhase('joining');
    setConnStatus('waiting');
    setStatusMessage(`Connecting to Room ${code}…`);

    const peer = new Peer({
      config: {
        iceServers: [
          { urls: 'stun:stun.l.google.com:19302' },
          { urls: 'stun:stun1.l.google.com:19302' },
        ],
      },
    });
    peerRef.current = peer;

    timeoutRef.current = setTimeout(() => {
      if (!connRef.current || !connRef.current.open) {
        setConnStatus('error');
        setStatusMessage('Connection timed out. Make sure the host room is open and retry.');
      }
    }, 20_000);

    peer.on('open', () => {
      const conn = peer.connect(peerIdFor(code), { reliable: true });
      attachConnectionHandlers(conn, false);
    });

    peer.on('error', () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      setConnStatus('error');
      setStatusMessage('Room not found or host went offline. Double-check the code.');
    });
  }

  // Clear ?duel param nicely after loading input
  useEffect(() => {
    const fromUrl = searchParams.get('duel');
    if (fromUrl) {
      setJoinInput(fromUrl.toUpperCase().slice(0, 6));
      setSearchParams({}, { replace: true });
    }
  }, []);

  // Countdown clock during live duel
  useEffect(() => {
    if (phase !== 'playing' || myFinished) return undefined;
    const timer = setInterval(() => {
      setElapsedSec((prev) => prev + 1);
      setRemainingSec((prev) => {
        if (prev <= 1) {
          setMyFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [phase, myFinished]);

  // Sync final state when player finishes
  const myStats = useMemo(
    () =>
      computeStats(
        questions,
        myLocked,
        duelMeta?.negativeMark ?? negativeMark,
        elapsedSec,
        myFinished
      ),
    [questions, myLocked, duelMeta?.negativeMark, negativeMark, elapsedSec, myFinished]
  );

  useEffect(() => {
    if (phase === 'playing' && myFinished) {
      sendPacket({ type: 'PROGRESS', name: playerName, stats: myStats });
      setPhase('results');
    }
  }, [phase, myFinished, myStats, playerName, sendPacket]);

  function handleLockAndNext() {
    const q = questions[currentIdx];
    if (!q) return;
    const selected = myAnswers[q.id];
    const nextLocked = {
      ...myLocked,
      ...(selected !== undefined && selected !== null ? { [q.id]: selected } : {}),
    };
    setMyLocked(nextLocked);

    const updatedStats = computeStats(
      questions,
      nextLocked,
      duelMeta?.negativeMark ?? negativeMark,
      elapsedSec,
      currentIdx === questions.length - 1
    );
    sendPacket({ type: 'PROGRESS', name: playerName, stats: updatedStats });

    if (currentIdx === questions.length - 1) {
      setMyFinished(true);
    } else {
      setCurrentIdx((i) => i + 1);
    }
  }

  function handleRematch() {
    if (isHost && connRef.current?.open) {
      const pkt = buildDuelPacket(roomCode);
      sendPacket({ type: 'REMATCH', payload: pkt });
      startLocalDuel({ ...pkt, opponentName: opponentState.name });
      showToast('Rematch launched!', 'success');
    } else {
      cleanupPeer();
      setPhase('lobby');
      setConnStatus('idle');
    }
  }

  const shareUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}/duel?duel=${roomCode}`;
  const telegramShareUrl = `https://t.me/share/url?url=${encodeURIComponent(
    shareUrl
  )}&text=${encodeURIComponent(`Challenge me to a live 1v1 RankPulse mock duel! Room Code: ${roomCode}`)}`;

  async function copyText(text, msg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(msg, 'success');
    } catch {
      showToast('Could not copy automatically.', 'info');
    }
  }

  function handleDownloadDuelCard() {
    const outcome =
      myStats.score > opponentState.score
        ? 'win'
        : myStats.score < opponentState.score
          ? 'loss'
          : myStats.elapsedSec < opponentState.elapsedSec
            ? 'win'
            : myStats.elapsedSec > opponentState.elapsedSec
              ? 'loss'
              : 'draw';

    const canvas = renderDuelScorecardCanvas({
      packTitle: duelMeta?.packTitle || '1v1 Live Duel',
      roomCode,
      totalQuestions: questions.length,
      me: { name: playerName, ...myStats },
      opponent: opponentState,
      outcome,
    });
    downloadCanvasPng(canvas, `rankpulse-duel-${roomCode || 'result'}.png`);
    showToast('Head-to-Head Scorecard PNG downloaded!', 'success');
  }

  // --- Phase: LOBBY ---
  if (phase === 'lobby') {
    return (
      <div className="space-y-6 animate-rp-in max-w-5xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 px-6 py-8 sm:px-9 text-white shadow-soft">
          <div className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full bg-indigo-500/25 blur-3xl" />
          <div className="relative max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-bold text-amber-200 mb-3">
              <Swords className="h-3.5 w-3.5" />
              Live Direct Match • Zero Setup
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              1v1 Live Quiz Duel
            </h1>
            <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
              Battle a friend head-to-head on the exact same randomized questions, live countdown
              timer, and real-time score bar — share a single room code or Telegram link.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-col sm:flex-row sm:items-center gap-3 shadow-card">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 shrink-0">
            Your Display Name
          </label>
          <input
            type="text"
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            maxLength={24}
            placeholder="Enter your name"
            className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2 text-sm font-bold text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Host Duel Card */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-card space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="h-10 w-10 rounded-xl bg-indigo-100 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                <Users className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  Host a Duel Room
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Pick a pack &amp; invite a friend with a 6-character code
                </p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                Question Pack
              </label>
              <select
                value={selectedPackId}
                onChange={(e) => setSelectedPackId(e.target.value)}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-sm font-semibold text-slate-900 dark:text-white"
              >
                {allMocks.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.title} ({m.questions.length} Qs)
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                  Questions
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {[5, 10, 15].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => {
                        setQuestionCount(n);
                        setDurationMin(n === 5 ? 4 : n === 10 ? 8 : 12);
                      }}
                      className={`rounded-lg border py-2 text-xs font-bold ${
                        questionCount === n
                          ? 'border-indigo-600 bg-indigo-600 text-white'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {n} Qs
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                  Timer (min)
                </label>
                <select
                  value={durationMin}
                  onChange={(e) => setDurationMin(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm font-bold text-slate-900 dark:text-white"
                >
                  {[4, 5, 8, 10, 12, 15].map((m) => (
                    <option key={m} value={m}>{m} minutes</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                Negative Marking
              </label>
              <div className="grid grid-cols-3 gap-2">
                {NEGATIVE_MARK_OPTIONS.map((opt) => (
                  <button
                    key={opt.shortLabel}
                    type="button"
                    onClick={() => setNegativeMark(opt.value)}
                    className={`rounded-xl border py-2 text-xs font-bold ${
                      Math.abs(negativeMark - opt.value) < 0.001
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {opt.shortLabel}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleHostRoom}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-5 py-3 text-sm font-extrabold text-white shadow-sm transition-colors"
            >
              <Swords className="h-4 w-4" />
              Create Duel Room
            </button>
          </div>

          {/* Join Duel Card */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-card flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="h-10 w-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <Wifi className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    Join with Room Code
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Enter your friend&apos;s 6-character code to jump right in
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                  Room Code
                </label>
                <input
                  type="text"
                  value={joinInput}
                  onChange={(e) => setJoinInput(e.target.value.toUpperCase().slice(0, 6))}
                  placeholder="E.G. RK7P9X"
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-4 text-center text-2xl font-extrabold tracking-[0.25em] text-slate-900 dark:text-white uppercase focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80 p-3.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Both devices sync directly over a peer-to-peer connection — no login required, works
                instantly on mobile or desktop.
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleJoinRoom()}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-3 text-sm font-extrabold text-white shadow-sm transition-colors"
            >
              <ArrowRight className="h-4 w-4" />
              Join Live Match
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- Phase: HOSTING / JOINING ---
  if (phase === 'hosting' || phase === 'joining') {
    return (
      <div className="max-w-lg mx-auto py-8 animate-rp-in">
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-soft text-center space-y-5">
          <div className="mx-auto h-14 w-14 rounded-2xl bg-indigo-100 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            {connStatus === 'error' ? (
              <WifiOff className="h-7 w-7 text-rose-500" />
            ) : (
              <Loader2 className="h-7 w-7 animate-spin" />
            )}
          </div>

          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {phase === 'hosting' ? 'Room Ready — Invite Opponent' : 'Joining Duel Room'}
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{statusMessage}</p>
          </div>

          <div className="rounded-2xl bg-slate-900 text-white py-5 px-4">
            <div className="text-[11px] font-bold uppercase tracking-widest text-indigo-300">
              Room Code
            </div>
            <div className="mt-1 text-4xl font-extrabold tracking-[0.28em] tabular-nums">
              {roomCode}
            </div>
          </div>

          {phase === 'hosting' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => copyText(roomCode, `Copied Room Code: ${roomCode}`)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <Copy className="h-3.5 w-3.5" /> Copy Code
              </button>
              <button
                type="button"
                onClick={() => copyText(shareUrl, 'Invite link copied! Share it on Telegram or WhatsApp.')}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 py-2.5 text-xs font-bold text-white"
              >
                <Share2 className="h-3.5 w-3.5" /> Share Link
              </button>
              <a
                href={telegramShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-sky-500 hover:bg-sky-600 py-2.5 text-xs font-bold text-white"
              >
                <Send className="h-3.5 w-3.5" /> Telegram
              </a>
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              cleanupPeer();
              setPhase('lobby');
              setConnStatus('idle');
            }}
            className="text-xs font-bold text-slate-500 hover:text-rose-600"
          >
            Cancel &amp; Back to Lobby
          </button>
        </div>
      </div>
    );
  }

  // --- Phase: PLAYING ---
  if (phase === 'playing') {
    const q = questions[currentIdx];
    const qText = localizeText(q?.questionEn || q?.question, q?.questionHi, language);
    const qOpts = localizeOptions(q?.optionsEn || q?.options, q?.optionsHi, language);
    const myPct = questions.length > 0 ? Math.round((myStats.answered / questions.length) * 100) : 0;
    const oppPct =
      questions.length > 0 ? Math.round((opponentState.answered / questions.length) * 100) : 0;

    return (
      <div className="space-y-5 max-w-4xl mx-auto animate-rp-in">
        {/* Live Head-to-Head Ticker */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-card space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs font-bold">
            <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
              {connStatus === 'connected' ? (
                <Wifi className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <WifiOff className="h-3.5 w-3.5 text-amber-500" />
              )}
              Room {roomCode} • {duelMeta?.packTitle}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 tabular-nums text-white ${
                remainingSec <= 60 ? 'bg-rose-600 animate-pulse-soft' : 'bg-slate-900'
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              {formatClock(remainingSec)}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-extrabold">
                <span className="text-indigo-600 dark:text-indigo-400">You ({playerName})</span>
                <span className="tabular-nums">
                  {myStats.score} pts • {myStats.answered}/{questions.length}
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div className="h-full bg-indigo-600 transition-all duration-300" style={{ width: `${myPct}%` }} />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs font-extrabold">
                <span className="text-emerald-600 dark:text-emerald-400">
                  {opponentState.name} {opponentState.finished ? '✓' : ''}
                </span>
                <span className="tabular-nums">
                  {opponentState.score} pts • {opponentState.answered}/{questions.length}
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div className="h-full bg-emerald-500 transition-all duration-300" style={{ width: `${oppPct}%` }} />
              </div>
            </div>
          </div>

          {statusMessage && (
            <div className="text-[11px] font-semibold text-amber-600 dark:text-amber-400">
              {statusMessage}
            </div>
          )}
        </div>

        {/* Question Card */}
        {q && (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-card space-y-5">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>
                Question {currentIdx + 1} of {questions.length} • {q.subject || q.section}
              </span>
              <span className="rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5">
                +1 / {formatPenalty(duelMeta?.negativeMark)}
              </span>
            </div>

            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white whitespace-pre-line leading-relaxed">
              {qText}
            </h2>

            <div className="space-y-2.5">
              {qOpts.map((opt, idx) => {
                const selected = myAnswers[q.id] === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setMyAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                    className={`w-full text-left flex items-center gap-3 rounded-xl border p-3.5 text-sm font-medium transition-all ${
                      selected
                        ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-900 dark:text-indigo-100 ring-2 ring-indigo-500/20'
                        : 'border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-slate-600'
                    }`}
                  >
                    <span
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-full border-2 text-xs font-extrabold shrink-0 ${
                        selected
                          ? 'border-indigo-600 bg-indigo-600 text-white'
                          : 'border-slate-300 dark:border-slate-600 text-slate-500'
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setMyFinished(true)}
                className="text-xs font-bold text-slate-500 hover:text-rose-600"
              >
                Finish Early
              </button>
              <button
                type="button"
                onClick={handleLockAndNext}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-5 py-2.5 text-sm font-extrabold text-white transition-colors"
              >
                {currentIdx === questions.length - 1 ? 'Lock & Finish Duel' : 'Lock & Next →'}
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // --- Phase: RESULTS ---
  const myAcc = myStats.answered > 0 ? Math.round((myStats.correct / myStats.answered) * 100) : 0;
  const oppAcc =
    opponentState.answered > 0
      ? Math.round((opponentState.correct / opponentState.answered) * 100)
      : 0;
  const outcome =
    myStats.score > opponentState.score
      ? 'win'
      : myStats.score < opponentState.score
        ? 'loss'
        : myStats.elapsedSec < opponentState.elapsedSec
          ? 'win'
          : myStats.elapsedSec > opponentState.elapsedSec
            ? 'loss'
            : 'draw';

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-rp-in">
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-7 text-center shadow-soft space-y-2">
        <Trophy
          className={`h-12 w-12 mx-auto ${
            outcome === 'win' ? 'text-amber-300' : outcome === 'loss' ? 'text-slate-400' : 'text-emerald-300'
          }`}
        />
        <h1 className="text-2xl sm:text-3xl font-extrabold">
          {outcome === 'win'
            ? 'Victory! You Won the Duel!'
            : outcome === 'loss'
              ? `${opponentState.name} Took This Round!`
              : 'Deadlock! Exact Tie!'}
        </h1>
        <p className="text-xs sm:text-sm text-indigo-200">
          {duelMeta?.packTitle} • Room {roomCode}
          {!opponentState.finished && ' • Opponent is still finishing…'}
        </p>
      </div>

      {/* Head-to-Head Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {[
          { label: `You (${playerName})`, stats: myStats, acc: myAcc, winner: outcome === 'win', accent: 'indigo' },
          { label: opponentState.name, stats: opponentState, acc: oppAcc, winner: outcome === 'loss', accent: 'emerald' },
        ].map((p) => (
          <div
            key={p.label}
            className={`rounded-2xl border bg-white dark:bg-slate-900 p-6 shadow-card space-y-4 ${
              p.winner
                ? 'border-amber-400 ring-2 ring-amber-400/25'
                : 'border-slate-200 dark:border-slate-800'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-base font-extrabold text-slate-900 dark:text-white">
                {p.label}
              </span>
              {p.winner && (
                <span className="rounded-full bg-amber-100 dark:bg-amber-900/50 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-800 dark:text-amber-300">
                  WINNER
                </span>
              )}
            </div>
            <div className="text-5xl font-extrabold tabular-nums text-indigo-600 dark:text-indigo-400">
              {p.stats.score}
              <span className="text-xl text-slate-400 font-bold"> / {questions.length}</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 p-2.5">
                <div className="font-extrabold text-emerald-700 dark:text-emerald-300 text-base tabular-nums">
                  {p.stats.correct}
                </div>
                <div className="text-[10px] font-semibold text-emerald-600">Right</div>
              </div>
              <div className="rounded-xl bg-rose-50 dark:bg-rose-950/40 p-2.5">
                <div className="font-extrabold text-rose-700 dark:text-rose-300 text-base tabular-nums">
                  {p.stats.wrong}
                </div>
                <div className="text-[10px] font-semibold text-rose-600">Wrong</div>
              </div>
              <div className="rounded-xl bg-slate-100 dark:bg-slate-800 p-2.5">
                <div className="font-extrabold text-slate-800 dark:text-white text-base tabular-nums">
                  {p.acc}%
                </div>
                <div className="text-[10px] font-semibold text-slate-500">Accuracy</div>
              </div>
            </div>
            <div className="text-xs font-semibold text-slate-500 tabular-nums">
              Time taken: {formatDurationCompact(p.stats.elapsedSec)}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={handleDownloadDuelCard}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-5 py-3 text-sm font-bold text-white"
        >
          <Download className="h-4 w-4" />
          Export Winner Scorecard PNG
        </button>
        <button
          type="button"
          onClick={handleRematch}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 px-5 py-3 text-sm font-bold text-slate-800 dark:text-slate-100"
        >
          <RotateCcw className="h-4 w-4" />
          {isHost && connStatus === 'connected' ? 'Instant Rematch' : 'New Duel Room'}
        </button>
      </div>

      {/* Answer Key Review */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden shadow-card">
        {questions.map((q, idx) => {
          const picked = myLocked[q.id];
          const isRight = picked === Number(q.correctIndex);
          const qText = localizeText(q.questionEn || q.question, q.questionHi, language);
          const qOpts = localizeOptions(q.optionsEn || q.options, q.optionsHi, language);
          return (
            <div key={q.id} className="p-4 space-y-1.5">
              <div className="flex items-start gap-2.5 text-sm font-semibold text-slate-900 dark:text-white">
                {isRight ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-1" />
                ) : (
                  <XCircle className="h-4 w-4 text-rose-500 shrink-0 mt-1" />
                )}
                <span>
                  Q{idx + 1}. {qText}
                </span>
              </div>
              <div className="pl-6 text-xs text-slate-500 dark:text-slate-400">
                Correct: <strong className="text-emerald-600 dark:text-emerald-400">{qOpts[q.correctIndex]}</strong>
                {q.shortcutTrick || q.shortcut ? ` • Trick: ${q.shortcutTrick || q.shortcut}` : ''}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
