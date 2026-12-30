import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy',
  description: '8gent Jr keeps what you enter on your device. No account, no sign-in, no tracking.',
};

const MAIL = 'privacy@8gi.org';

function Part({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-xl font-bold text-[var(--brand-text)] mb-2">{title}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-12 text-[var(--brand-text)]">
      <Link href="/" className="text-sm text-[var(--brand-accent)] hover:underline mb-8 inline-block">
        Back to 8gent Jr
      </Link>
      <h1 className="text-3xl font-bold mb-2" style={{ fontFamily: 'var(--font-display)' }}>
        What you enter stays on your device
      </h1>
      <p className="text-sm text-[var(--brand-text-muted)] mb-8">Last changed: 30 December 2026</p>

      <div className="space-y-8 text-base leading-relaxed text-[var(--brand-text-soft)]">
        <Part title="What you enter is not sent to us">
          <p>
            There is no account and no sign-in. What your child taps, types, draws, says or plays is not sent to us.
            One thing does go out: the pictures on the word cards are loaded from ARASAAC, a picture library in Spain.
            Its server can tell which picture is loaded, and so which word it stands for, and it sees your internet
            address.
          </p>
        </Part>

        <Part title="What the app keeps on your device">
          <p>
            Your settings, the name you may enter, who uses the app and the birth year. Your own cards, photos and
            phrases, and the companion&apos;s name. The sentence being built, recent picture searches, a history of
            tapped words, and the gardens and lesson steps you saved.
          </p>
          <p>
            All of it lies in this browser on this device. We cannot see it and we have no copy. If you change to
            another device, it does not come with you.
          </p>
        </Part>

        <Part title="Delete it yourself">
          <p>
            Open{' '}
            <Link href="/settings/privacy" className="text-[var(--brand-accent)] underline">
              Privacy in My Stuff
            </Link>{' '}
            and press &ldquo;Delete everything&rdquo;. All of it is deleted and the app opens again as on the first day.
          </p>
        </Part>

        <Part title="Voice and microphone">
          <p>
            Words are spoken by the voices already on your device. Some sound games listen through the microphone if
            you allow it. The sound is worked out on the device and is not recorded.
          </p>
        </Part>

        <Part title="What happens when a page loads">
          <p>
            Our pages are sent to you by Vercel, a hosting company. Like every website, it keeps a log with your internet
            address, the time and the page that was opened, for up to 30 days. We run no analytics, no advertising and
            no tracking.
          </p>
        </Part>

        <Part title="If you gave us something earlier">
          <p>
            Until 30 December 2026 a parent could enter an email address, create an account or send feedback. Words
            entered for songs, for the parent chat and for spoken voices could be sent to services we used for that. When
            you spoke a phrase instead of typing it, your browser may have sent the sound to its maker&apos;s speech
            service. Words typed into the symbol search were sent to ARASAAC. Write to{' '}
            <a href={`mailto:${MAIL}`} className="text-[var(--brand-accent)] underline">
              {MAIL}
            </a>{' '}
            and we tell you what we still hold and delete it.
          </p>
        </Part>

        <Part title="Who we are">
          <p>
            8gent Jr is made by Infinite General Intelligence Limited (8GI), Venture Hub, 136 Capel Street, Dublin,
            D01 T2C9, Ireland, company number 830324. Questions:{' '}
            <a href={`mailto:${MAIL}`} className="text-[var(--brand-accent)] underline">
              {MAIL}
            </a>
            . You can also complain to the Data Protection Commission in Ireland.
          </p>
        </Part>
      </div>
    </div>
  );
}
