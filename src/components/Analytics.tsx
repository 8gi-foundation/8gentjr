"use client";

/**
 * The words used most, for the adult beside the child.
 * No counts, no streak, no trend: we never measure the person.
 */

import React, { useEffect, useState } from "react";
import { getTopWords, clearOldLogs } from "@/lib/session-logger";

export default function Analytics() {
  const [words, setWords] = useState<string[] | null>(null);

  useEffect(() => {
    clearOldLogs(30);
    setWords(getTopWords(5));
  }, []);

  if (!words) return null;

  return (
    <div className="max-w-[720px] mx-auto p-8 font-sans">
      <h1 className="text-[28px] font-extrabold text-[#1a1a2e] mb-6">
        Top 5 Words
      </h1>
      <div className="bg-[#FFF1E6] rounded-2xl shadow-[0_2px_12px_rgba(232,97,10,0.08)] p-6">
        {words.length === 0 ? (
          <p className="text-gray-500 text-base">No words yet.</p>
        ) : (
          <ul className="m-0 p-0 list-none flex flex-wrap gap-3">
            {words.map((word) => (
              <li
                key={word}
                className="px-5 py-3 rounded-xl bg-white text-lg font-semibold text-[#1a1a2e]"
              >
                {word}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
