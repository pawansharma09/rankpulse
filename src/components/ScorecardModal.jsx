import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Download, Copy, Share2, RectangleHorizontal, RectangleVertical } from 'lucide-react';
import { downloadCanvasPng, renderScorecardCanvas } from '../lib/scorecardCanvas';
import { useApp } from '../context/AppContext';

export default function ScorecardModal({ open, attempt, onClose }) {
  const { profileName, setProfileName, showToast } = useApp();
  const [layout, setLayout] = useState('portrait');
  const [previewUrl, setPreviewUrl] = useState('');
  const [nameInput, setNameInput] = useState(profileName);
  const canvasRef = useRef(null);

  useEffect(() => {
    setNameInput(profileName);
  }, [profileName, open]);

  useEffect(() => {
    if (!open || !attempt) return;
    const canvas = renderScorecardCanvas(attempt, {
      candidateName: nameInput.trim() || 'Aspirant',
      layout,
    });
    canvasRef.current = canvas;
    setPreviewUrl(canvas.toDataURL('image/png'));
  }, [open, attempt, layout, nameInput]);

  if (!open || !attempt) return null;

  function handleDownload() {
    if (!canvasRef.current) return;
    const cleanName = (attempt.mockTitle || 'rankpulse-mock')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    setProfileName(nameInput);
    downloadCanvasPng(canvasRef.current, `rankpulse-${cleanName}-${layout}.png`);
    showToast('Scorecard PNG downloaded!', 'success');
  }

  async function handleCopyImage() {
    if (!canvasRef.current) return;
    try {
      const blob = await new Promise((resolve) => canvasRef.current.toBlob(resolve, 'image/png'));
      if (!blob || !window.ClipboardItem) {
        throw new Error('Unsupported');
      }
      await navigator.clipboard.write([new window.ClipboardItem({ 'image/png': blob })]);
      showToast('Scorecard image copied to clipboard!', 'success');
    } catch {
      showToast('Direct copy is unavailable on this browser — please use Download PNG.', 'info');
    }
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/65 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Shareable Scorecard Generator"
    >
      <div className="animate-rp-scale w-full max-w-2xl max-h-[92vh] flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Share2 className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            <div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                Shareable Scorecard
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Download a crisp image for WhatsApp, Telegram, or study groups
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <label className="text-xs font-bold text-slate-500 dark:text-slate-400">
                Your Name:
              </label>
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                maxLength={32}
                placeholder="Aspirant"
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 text-sm font-semibold text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div className="inline-flex rounded-xl border border-slate-200 dark:border-slate-700 p-1 bg-slate-50 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setLayout('portrait')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                  layout === 'portrait'
                    ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-300 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <RectangleVertical className="h-3.5 w-3.5" />
                Story / Status
              </button>
              <button
                type="button"
                onClick={() => setLayout('landscape')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                  layout === 'landscape'
                    ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-300 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <RectangleHorizontal className="h-3.5 w-3.5" />
                Wide Banner
              </button>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-100 dark:bg-slate-950 p-4 flex items-center justify-center border border-slate-200 dark:border-slate-800">
            {previewUrl && (
              <img
                src={previewUrl}
                alt="RankPulse scorecard preview"
                className={`rounded-xl shadow-xl object-contain ${
                  layout === 'portrait' ? 'max-h-[52vh]' : 'w-full max-h-[44vh]'
                }`}
              />
            )}
          </div>
        </div>

        <div className="border-t border-slate-200 dark:border-slate-800 px-6 py-4 flex flex-wrap items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={handleCopyImage}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 transition-colors"
          >
            <Copy className="h-4 w-4" />
            Copy Image
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-5 py-2.5 text-sm font-bold text-white transition-colors"
          >
            <Download className="h-4 w-4" />
            Download PNG
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
