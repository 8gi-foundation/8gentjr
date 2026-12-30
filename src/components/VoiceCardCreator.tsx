'use client';

/**
 * VoiceCardCreator - a parent types a word, the card appears.
 *
 * Browser speech recognition is not used: it works on somebody else's server.
 * Sequence: idle → preview → saved. Nothing leaves the device.
 *
 * Soft, careful, magical - deterministic output, animated reveal.
 */

import { useState, useCallback, useEffect } from 'react';
import { FITZGERALD_COLORS, type WordCategory } from '@/lib/fitzgerald-key';
import { findSymbols, getImageUrl } from '@/lib/arasaac';
import { cardFromText } from '@/lib/card-from-text';
import { speak } from '@/lib/tts';
import { useApp } from '@/context/AppContext';

const VALID_CATEGORIES: WordCategory[] = [
  'pronoun', 'verb', 'noun', 'adjective', 'preposition', 'social', 'question', 'determiner', 'adverb',
];

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type Phase = 'idle' | 'preview' | 'saved';

interface GeneratedCard {
  label: string;
  category: WordCategory;
  arasaacId: number | null;
  imageUrl: string | null;
  transcript: string;
  /**
   * GLP T2.6 - parent-captured cards are gestalts by definition (Marge Blanc NLA).
   * Always `true` for VoiceCardCreator output. Downstream surfaces that render
   * this card into the sentence bar must propagate this flag onto the chip so
   * the speak button cascades to mirror mode and skips analytic sentence cleanup.
   */
  isGestalt: true;
}

interface VoiceCardCreatorProps {
  /** Called after the card is saved to localStorage */
  onSaved?: (card: GeneratedCard) => void;
  /** Render the floating trigger button inline (default true) */
  showTrigger?: boolean;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function saveToLocalStorage(card: GeneratedCard) {
  try {
    const stored = JSON.parse(localStorage.getItem('8gentjr_custom_cards') || '[]');
    stored.unshift({ ...card, id: `custom-${Date.now()}`, createdAt: Date.now() });
    localStorage.setItem('8gentjr_custom_cards', JSON.stringify(stored.slice(0, 100)));
  } catch { /* noop - localStorage not available */ }
}

// ---------------------------------------------------------------------------
// Card Preview - the magical reveal
// ---------------------------------------------------------------------------

function CardPreview({
  card,
  onSave,
  onRetry,
}: {
  card: GeneratedCard;
  onSave: () => void;
  onRetry: () => void;
}) {
  const [imgVisible, setImgVisible] = useState(false);
  const [labelVisible, setLabelVisible] = useState(false);
  const [buttonsVisible, setButtonsVisible] = useState(false);
  const colors = FITZGERALD_COLORS[card.category] ?? FITZGERALD_COLORS.noun;

  useEffect(() => {
    // Staggered reveal - image first, then label, then buttons
    const t1 = setTimeout(() => setImgVisible(true), 80);
    const t2 = setTimeout(() => setLabelVisible(true), 280);
    const t3 = setTimeout(() => setButtonsVisible(true), 480);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  return (
    <div className="flex flex-col items-center gap-6">
      {/* The card */}
      <div
        className="w-44 h-52 rounded-3xl shadow-2xl flex flex-col items-center justify-between py-5 px-3 border-4 relative overflow-hidden animate-card-appear"
        style={{ backgroundColor: colors.bg, borderColor: colors.border }}
      >
        {/* Category label - top-right chip */}
        <div
          className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide opacity-70"
          style={{ backgroundColor: colors.border, color: colors.bg === '#FFEB3B' ? '#000' : '#fff' }}
        >
          {colors.label}
        </div>

        {/* Pictogram */}
        <div
          className="flex-1 flex items-center justify-center transition-all duration-400 ease-out"
          style={{
            opacity: imgVisible ? 1 : 0,
            transform: imgVisible ? 'scale(1)' : 'scale(0.82)',
          }}
        >
          {card.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={card.imageUrl}
              alt={card.label}
              className="w-28 h-28 object-contain drop-shadow-sm"
            />
          ) : (
            <div className="w-24 h-24 rounded-2xl flex items-center justify-center text-5xl opacity-60">
              📋
            </div>
          )}
        </div>

        {/* Label */}
        <p
          className="font-extrabold text-base text-center leading-tight transition-all duration-300 ease-out px-1"
          style={{
            color: colors.text,
            opacity: labelVisible ? 1 : 0,
            transform: labelVisible ? 'translateY(0)' : 'translateY(8px)',
          }}
        >
          {card.label}
        </p>
      </div>

      {/* Transcript echo */}
      {card.transcript && (
        <p
          className="text-white/40 text-xs text-center italic transition-opacity duration-500"
          style={{ opacity: labelVisible ? 1 : 0 }}
        >
          &ldquo;{card.transcript}&rdquo;
        </p>
      )}

      {/* Actions */}
      <div
        className="flex gap-3 transition-all duration-300 ease-out"
        style={{ opacity: buttonsVisible ? 1 : 0, transform: buttonsVisible ? 'translateY(0)' : 'translateY(6px)' }}
      >
        <button
          onClick={onRetry}
          className="px-5 py-3 rounded-2xl bg-white/10 text-white font-semibold text-sm hover:bg-white/20 active:scale-95 transition-all border border-white/20"
        >
          Try again
        </button>
        <button
          onClick={onSave}
          className="px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-sm shadow-lg shadow-emerald-500/30 active:scale-95 transition-all"
        >
          Add to My Words
        </button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Saved confirmation
// ---------------------------------------------------------------------------

function SavedConfirmation({ card }: { card: GeneratedCard }) {
  const colors = FITZGERALD_COLORS[card.category] ?? FITZGERALD_COLORS.noun;
  return (
    <div className="flex flex-col items-center gap-4 animate-fade-in">
      <div
        className="w-20 h-20 rounded-2xl flex items-center justify-center border-4 shadow-xl"
        style={{ backgroundColor: colors.bg, borderColor: colors.border }}
      >
        {card.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={card.imageUrl} alt={card.label} className="w-14 h-14 object-contain" />
        ) : (
          <span className="text-3xl">📋</span>
        )}
      </div>
      <div className="text-center">
        <p className="text-emerald-400 font-bold text-lg">Added!</p>
        <p className="text-white/60 text-sm">{card.label} is now in My Words</p>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

export function VoiceCardCreator({ onSaved, showTrigger = true }: VoiceCardCreatorProps) {
  const { settings } = useApp();
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState<Phase>('idle');
  const [transcript, setTranscript] = useState('');
  const [card, setCard] = useState<GeneratedCard | null>(null);

  const closeOverlay = useCallback(() => {
    setOpen(false);
    // Reset phase after fade-out
    setTimeout(() => {
      setPhase('idle');
      setTranscript('');
      setCard(null);
    }, 400);
  }, []);

  const makeCard = useCallback(() => {
    const found = cardFromText(transcript);
    if (!found) return;
    const category = VALID_CATEGORIES.includes(found.category as WordCategory)
      ? (found.category as WordCategory)
      : 'noun';
    const symbol = findSymbols(found.label)[0] ?? findSymbols(found.label.split(' ')[0])[0];
    setCard({
      label: found.label,
      category,
      arasaacId: symbol?._id ?? null,
      imageUrl: symbol ? getImageUrl(symbol._id) : null,
      transcript,
      // T2.6 - a parent's own words are a gestalt, always.
      isGestalt: true,
    });
    setPhase('preview');
    speak({ text: found.label, voiceId: settings.selectedVoiceId ?? undefined, rate: settings.ttsRate }).catch(() => { /* playback is best-effort */ });
  }, [transcript, settings.selectedVoiceId, settings.ttsRate]);

  const handleSave = useCallback(() => {
    if (!card) return;
    saveToLocalStorage(card);
    onSaved?.(card);
    setPhase('saved');
    setTimeout(() => closeOverlay(), 1800);
  }, [card, onSaved, closeOverlay]);

  const handleOpen = useCallback(() => {
    setOpen(true);
    setPhase('idle');
  }, []);

  return (
    <>
      {/* Floating trigger */}
      {showTrigger && (
        <button
          onClick={handleOpen}
          className="fixed bottom-28 left-4 z-30 w-12 h-12 rounded-full bg-gray-800/80 backdrop-blur-md border border-white/10 text-white/60 hover:text-white hover:bg-gray-700/90 hover:border-white/20 active:scale-90 transition-all shadow-lg flex items-center justify-center"
          aria-label="Create a new word card"
          title="Create a card"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19"/>
            <line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
        </button>
      )}

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{
            background: 'rgba(10, 10, 20, 0.82)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            animation: 'overlayIn 0.35s ease-out',
          }}
        >
          {/* Close button */}
          <button
            onClick={closeOverlay}
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 text-white/60 hover:text-white hover:bg-white/20 flex items-center justify-center transition-all active:scale-90"
            aria-label="Close"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>

          {/* Header */}
          <div className="absolute top-6 left-0 right-0 flex justify-center">
            <div className="text-center">
              <p className="text-white/40 text-xs font-semibold uppercase tracking-widest">
                {phase === 'preview' ? 'Here\'s your card' :
                 phase === 'saved' ? 'Word added' :
                 'Create a word card'}
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-col items-center px-8 w-full max-w-sm">
            {phase === 'idle' && (
              <form
                className="flex flex-col items-center gap-5 w-full"
                onSubmit={(e) => { e.preventDefault(); makeCard(); }}
              >
                <label htmlFor="new-card-word" className="text-white text-lg font-semibold">
                  What should the card say?
                </label>
                <input
                  id="new-card-word"
                  autoFocus
                  autoComplete="off"
                  value={transcript}
                  onChange={(e) => setTranscript(e.target.value)}
                  placeholder="Swimming"
                  className="w-full px-4 py-4 rounded-2xl bg-white text-[#1a1a2e] text-lg font-semibold outline-none focus:ring-4 focus:ring-[#E8610A]"
                />
                <button
                  type="submit"
                  disabled={!transcript.trim()}
                  className="w-full min-h-[52px] rounded-2xl bg-[#E8610A] text-white font-bold text-lg active:scale-95 transition-all disabled:opacity-40"
                >
                  Make the card
                </button>
              </form>
            )}
            {phase === 'preview' && card && (
              <CardPreview
                card={card}
                onSave={handleSave}
                onRetry={() => { setCard(null); setPhase('idle'); }}
              />
            )}
            {phase === 'saved' && card && <SavedConfirmation card={card} />}
          </div>
        </div>
      )}

      <style>{`
        @keyframes overlayIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes cardAppear {
          0%  { opacity: 0; transform: scale(0.88) translateY(12px); }
          60% { transform: scale(1.03) translateY(-2px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes shimmer {
          0%   { transform: translateX(-200%); }
          100% { transform: translateX(200%); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .animate-card-appear {
          animation: cardAppear 0.55s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        .animate-shimmer {
          animation: shimmer 1.6s ease-in-out infinite;
        }
        .animate-fade-in {
          animation: fadeIn 0.4s ease-out forwards;
        }
      `}</style>
    </>
  );
}
