'use client';

import { useState } from 'react';
import { deleteEverythingOnThisDevice } from '@/lib/device-data';

/** One action for a parent: clear everything the app keeps on this device. */
export function PrivacyActions() {
  const [step, setStep] = useState<'idle' | 'sure' | 'busy' | 'done' | 'failed'>('idle');

  async function run() {
    setStep('busy');
    try {
      await deleteEverythingOnThisDevice();
      setStep('done');
    } catch {
      setStep('failed');
    }
  }

  if (step === 'done') {
    return (
      <section className="rounded-2xl p-4 bg-white border-2 border-[#86EFAC]" role="status">
        <h2 className="font-bold text-base mb-2 text-[var(--brand-text,#1A1614)]">Everything is deleted</h2>
        <p className="text-sm mb-3">This device keeps nothing of yours in 8gent Jr any more.</p>
        <button
          onClick={() => window.location.assign('/')}
          className="min-h-[48px] rounded-xl px-5 bg-[#1A1614] text-white font-semibold"
        >
          Start again
        </button>
      </section>
    );
  }

  return (
    <section className="rounded-2xl p-4 bg-white border-2 border-[#FCA5A5]">
      <h2 className="font-bold text-base mb-2 text-[var(--brand-text,#1A1614)]">Delete everything on this device</h2>
      <p className="text-sm mb-3">
        Cards, phrases, settings and history are deleted. There is no copy anywhere, so this cannot be undone.
      </p>
      {step === 'idle' ? (
        <button
          onClick={() => setStep('sure')}
          className="min-h-[48px] rounded-xl px-5 font-semibold text-white bg-[#DC2626]"
        >
          Delete everything
        </button>
      ) : (
        <div className="flex flex-wrap gap-3">
          <button
            onClick={run}
            disabled={step === 'busy'}
            className="min-h-[48px] rounded-xl px-5 font-semibold text-white bg-[#DC2626] disabled:opacity-50"
          >
            {step === 'busy' ? 'Deleting...' : 'Yes, delete it all'}
          </button>
          <button
            onClick={() => setStep('idle')}
            disabled={step === 'busy'}
            className="min-h-[48px] rounded-xl px-5 font-semibold border-2 border-[#D4C9BC]"
          >
            Keep it
          </button>
        </div>
      )}
      {step === 'failed' && (
        <p className="text-sm font-medium mt-3 text-[#DC2626]" role="alert">
          That did not work. You can also clear the data of 8gentjr.com in your browser&apos;s settings.
        </p>
      )}
    </section>
  );
}
