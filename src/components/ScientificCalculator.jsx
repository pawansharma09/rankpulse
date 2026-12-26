import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, GripHorizontal, Delete } from 'lucide-react';
import { evaluateScientific, formatCalcNumber } from '../lib/calcEngine';

export default function ScientificCalculator({ open, onClose }) {
  const [expr, setExpr] = useState('');
  const [display, setDisplay] = useState('0');
  const [angleMode, setAngleMode] = useState('deg');
  const [memory, setMemory] = useState(0);
  const [hasError, setHasError] = useState(false);
  const [pos, setPos] = useState(() => ({
    x: typeof window !== 'undefined' ? Math.max(16, window.innerWidth - 360) : 40,
    y: 78,
  }));
  const dragRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    setPos((prev) => ({
      x: Math.min(Math.max(8, prev.x), Math.max(8, window.innerWidth - 344)),
      y: Math.min(Math.max(8, prev.y), Math.max(8, window.innerHeight - 460)),
    }));
  }, [open]);

  useEffect(() => {
    function onMove(e) {
      if (!dragRef.current) return;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      const nx = Math.min(
        Math.max(8, clientX - dragRef.current.offsetX),
        Math.max(8, window.innerWidth - 344)
      );
      const ny = Math.min(
        Math.max(8, clientY - dragRef.current.offsetY),
        Math.max(8, window.innerHeight - 100)
      );
      setPos({ x: nx, y: ny });
    }
    function onUp() {
      dragRef.current = null;
    }
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('touchend', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onUp);
    };
  }, []);

  if (!open) return null;

  function startDrag(e) {
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    dragRef.current = {
      offsetX: clientX - pos.x,
      offsetY: clientY - pos.y,
    };
  }

  function append(token) {
    if (hasError) {
      setExpr(token);
      setDisplay(token);
      setHasError(false);
      return;
    }
    const next = expr === '' && display !== '0' && '+-*/^'.includes(token)
      ? `${display}${token}`
      : `${expr}${token}`;
    setExpr(next);
    setDisplay(next || '0');
  }

  function applyUnary(fnName) {
    try {
      const target = expr || display;
      const wrapped = fnName === 'sq'
        ? `(${target})^2`
        : fnName === 'cube'
          ? `(${target})^3`
          : fnName === 'inv'
            ? `1/(${target})`
            : fnName === 'tenpow'
              ? `10^(${target})`
              : fnName === 'epow'
                ? `exp(${target})`
                : fnName === 'neg'
                  ? `-(${target})`
                  : fnName === 'fact'
                    ? `(${target})!`
                    : `${fnName}(${target})`;
      const val = evaluateScientific(wrapped, { angleMode });
      const formatted = formatCalcNumber(val);
      setDisplay(formatted);
      setExpr(formatted === 'Error' ? '' : formatted);
      setHasError(formatted === 'Error');
    } catch {
      setDisplay('Error');
      setExpr('');
      setHasError(true);
    }
  }

  function handleEvaluate() {
    if (!expr.trim()) return;
    try {
      const val = evaluateScientific(expr, { angleMode });
      const formatted = formatCalcNumber(val);
      setDisplay(formatted);
      setExpr(formatted);
      setHasError(formatted === 'Error');
    } catch (err) {
      setDisplay(err?.message === 'Cannot divide by zero' ? 'Div by 0' : 'Error');
      setExpr('');
      setHasError(true);
    }
  }

  function handleClear() {
    setExpr('');
    setDisplay('0');
    setHasError(false);
  }

  function handleBackspace() {
    if (hasError) {
      handleClear();
      return;
    }
    const next = expr.slice(0, -1);
    setExpr(next);
    setDisplay(next || '0');
  }

  function getCurrentVal() {
    try {
      return evaluateScientific(expr || display, { angleMode });
    } catch {
      return 0;
    }
  }

  const keyBtn =
    'rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-slate-700 active:scale-95 py-2 text-[11px] font-bold text-slate-800 dark:text-slate-100 transition-all select-none';
  const sciBtn =
    'rounded-lg border border-slate-200 dark:border-slate-700/80 bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 active:scale-95 py-1.5 text-[10px] font-bold text-slate-700 dark:text-slate-200 transition-all select-none';
  const opBtn =
    'rounded-lg bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/70 active:scale-95 py-2 text-xs font-extrabold text-indigo-700 dark:text-indigo-300 transition-all select-none';

  return createPortal(
    <div
      style={{ left: `${pos.x}px`, top: `${pos.y}px` }}
      className="fixed z-[90] w-[332px] max-w-[calc(100vw-16px)] rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 shadow-2xl shadow-slate-950/30 overflow-hidden"
      role="dialog"
      aria-label="Scientific Virtual Calculator"
    >
      {/* Draggable Title Bar */}
      <div
        onMouseDown={startDrag}
        onTouchStart={startDrag}
        className="flex items-center justify-between gap-2 bg-slate-900 text-white px-3.5 py-2 cursor-move select-none"
      >
        <div className="flex items-center gap-2 text-xs font-extrabold">
          <GripHorizontal className="h-4 w-4 text-slate-400" />
          <span>Scientific Calculator</span>
          {memory !== 0 && (
            <span className="rounded bg-amber-400/20 px-1.5 py-0.5 text-[9px] font-bold text-amber-300">
              M
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-md p-1 text-slate-300 hover:bg-white/10 hover:text-white"
          aria-label="Close calculator"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Display */}
      <div className="p-3 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 mb-1">
          <div className="inline-flex rounded-md bg-slate-100 dark:bg-slate-800 p-0.5">
            {['deg', 'rad'].map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setAngleMode(mode)}
                className={`rounded px-2 py-0.5 uppercase ${
                  angleMode === mode
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
          <span className="truncate max-w-[180px] tabular-nums">{expr || ' '}</span>
        </div>
        <div className="text-right text-2xl font-extrabold tabular-nums text-slate-900 dark:text-white truncate">
          {display}
        </div>
      </div>

      {/* Memory Row */}
      <div className="grid grid-cols-5 gap-1 p-2 pb-1">
        {[
          { label: 'MC', fn: () => setMemory(0) },
          { label: 'MR', fn: () => append(formatCalcNumber(memory)) },
          { label: 'MS', fn: () => setMemory(getCurrentVal()) },
          { label: 'M+', fn: () => setMemory((m) => m + getCurrentVal()) },
          { label: 'M−', fn: () => setMemory((m) => m - getCurrentVal()) },
        ].map((btn) => (
          <button key={btn.label} type="button" onClick={btn.fn} className={sciBtn}>
            {btn.label}
          </button>
        ))}
      </div>

      {/* Scientific Rows */}
      <div className="grid grid-cols-5 gap-1 px-2 py-1">
        {[
          { label: 'sin', fn: () => applyUnary('sin') },
          { label: 'cos', fn: () => applyUnary('cos') },
          { label: 'tan', fn: () => applyUnary('tan') },
          { label: 'ln', fn: () => applyUnary('ln') },
          { label: 'log', fn: () => applyUnary('log') },
          { label: 'sin⁻¹', fn: () => applyUnary('asin') },
          { label: 'cos⁻¹', fn: () => applyUnary('acos') },
          { label: 'tan⁻¹', fn: () => applyUnary('atan') },
          { label: 'eˣ', fn: () => applyUnary('epow') },
          { label: '10ˣ', fn: () => applyUnary('tenpow') },
          { label: 'sinh', fn: () => applyUnary('sinh') },
          { label: 'cosh', fn: () => applyUnary('cosh') },
          { label: 'tanh', fn: () => applyUnary('tanh') },
          { label: 'x²', fn: () => applyUnary('sq') },
          { label: 'x³', fn: () => applyUnary('cube') },
          { label: '√x', fn: () => applyUnary('sqrt') },
          { label: 'xʸ', fn: () => append('^') },
          { label: '1/x', fn: () => applyUnary('inv') },
          { label: 'n!', fn: () => applyUnary('fact') },
          { label: '%', fn: () => append('%') },
        ].map((btn) => (
          <button key={btn.label} type="button" onClick={btn.fn} className={sciBtn}>
            {btn.label}
          </button>
        ))}
      </div>

      {/* Numeric Keypad */}
      <div className="grid grid-cols-5 gap-1 p-2 pt-1">
        <button type="button" onClick={() => append('(')} className={sciBtn}>(</button>
        <button type="button" onClick={() => append(')')} className={sciBtn}>)</button>
        <button type="button" onClick={() => append('π')} className={sciBtn}>π</button>
        <button type="button" onClick={() => append('e')} className={sciBtn}>e</button>
        <button
          type="button"
          onClick={handleBackspace}
          className="rounded-lg bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 py-1.5 flex items-center justify-center text-rose-600 dark:text-rose-300"
          aria-label="Backspace"
        >
          <Delete className="h-3.5 w-3.5" />
        </button>

        <button type="button" onClick={() => append('7')} className={keyBtn}>7</button>
        <button type="button" onClick={() => append('8')} className={keyBtn}>8</button>
        <button type="button" onClick={() => append('9')} className={keyBtn}>9</button>
        <button type="button" onClick={() => append('/')} className={opBtn}>÷</button>
        <button
          type="button"
          onClick={handleClear}
          className="rounded-lg bg-rose-600 hover:bg-rose-700 text-white py-2 text-xs font-extrabold"
        >
          C
        </button>

        <button type="button" onClick={() => append('4')} className={keyBtn}>4</button>
        <button type="button" onClick={() => append('5')} className={keyBtn}>5</button>
        <button type="button" onClick={() => append('6')} className={keyBtn}>6</button>
        <button type="button" onClick={() => append('*')} className={opBtn}>×</button>
        <button type="button" onClick={() => applyUnary('neg')} className={sciBtn}>+/−</button>

        <button type="button" onClick={() => append('1')} className={keyBtn}>1</button>
        <button type="button" onClick={() => append('2')} className={keyBtn}>2</button>
        <button type="button" onClick={() => append('3')} className={keyBtn}>3</button>
        <button type="button" onClick={() => append('-')} className={opBtn}>−</button>
        <button
          type="button"
          onClick={handleEvaluate}
          className="row-span-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-base font-extrabold flex items-center justify-center shadow-sm"
        >
          =
        </button>

        <button type="button" onClick={() => append('0')} className={`${keyBtn} col-span-2`}>0</button>
        <button type="button" onClick={() => append('.')} className={keyBtn}>.</button>
        <button type="button" onClick={() => append('+')} className={opBtn}>+</button>
      </div>
    </div>,
    document.body
  );
}
