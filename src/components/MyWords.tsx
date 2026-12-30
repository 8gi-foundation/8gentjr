"use client";

/** The family's own cards, first under Talk > Browse. Not there while there are none. */
import { useEffect, useState } from "react";
import { useApp } from "@/context/AppContext";
import { useSentence } from "@/hooks/useSentence";
import { loadMyWords, type MyWord } from "@/lib/my-words";
import { logWord } from "@/lib/session-logger";
import { speak } from "@/lib/tts";

const COLOR = "#E8610A";

/** `fresh` changes when a card was added while this is open. */
export function MyWords({ fresh }: { fresh: number }) {
  const { settings } = useApp();
  const { addWord } = useSentence();
  const [words, setWords] = useState<MyWord[]>([]);
  useEffect(() => setWords(loadMyWords(window.localStorage)), [fresh]);
  if (words.length === 0) return null;

  const tap = (w: MyWord) => {
    void speak({ text: w.label, voiceId: settings.selectedVoiceId ?? undefined, rate: settings.ttsRate });
    addWord({ label: w.label, imageUrl: w.imageUrl, isGestalt: w.isGestalt, style: { backgroundColor: `${COLOR}33`, borderColor: COLOR, color: COLOR } });
    logWord(w.label);
  };

  return (
    <section aria-label="My Words">
      <h2 className="text-sm font-bold text-gray-700 mb-3 px-1">My Words</h2>
      <div className="grid grid-cols-3 gap-2.5 md:grid-cols-4">
        {words.map((w) => (
          <button
            key={w.id}
            type="button"
            onClick={() => tap(w)}
            className="flex flex-col items-center justify-center gap-1.5 p-3 bg-white rounded-xl border-2 min-h-[100px] active:scale-95 transition-transform"
            style={{ borderColor: `${COLOR}80` }}
          >
            {w.imageUrl ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img src={w.imageUrl} alt="" className="w-14 h-14 object-contain" />
            ) : (
              <span className="w-14 h-14 rounded-lg flex items-center justify-center text-2xl font-bold" style={{ backgroundColor: `${COLOR}20`, color: COLOR }} aria-hidden="true">
                {[...w.label][0].toUpperCase()}
              </span>
            )}
            <span className="text-sm font-semibold text-gray-700 text-center leading-tight line-clamp-2">{w.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
