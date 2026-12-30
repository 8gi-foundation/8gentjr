import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy',
  description: '8gent Jr keeps everything on your device. No account, no sign-in, no tracking.',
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
        Everything stays on your device
      </h1>
      <p className="text-sm text-[var(--brand-text-muted)] mb-8">Last changed: 30 December 2026</p>

      <div className="space-y-8 text-base leading-relaxed text-[var(--brand-text-soft)]">
        <Part title="What we get from you: nothing">
          <p>
            There is no account and no sign-in. We do not ask for a name or an email address. What your
            child taps, types, draws, says or plays is not sent to us or to anybody else.
          </p>
        </Part>

        <Part title="What the app keeps on your device">
          <p>
            Your settings, the birth year you enter, your own cards, photos and phrases, the companion&apos;s name
            and a history of tapped words. They lie in this browser on this device. We cannot see them and we have no
            copy. If you change to another device, they do not come with you.
          </p>
        </Part>

        <Part title="Delete it yourself">
          <p>
            Open{' '}
            <Link href="/settings/privacy" className="text-[var(--brand-accent)] underline">
              Privacy in My Stuff
            </Link>{' '}
            and press &ldquo;Delete everything&rdquo;. It is gone at once.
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
            Like every website, the computer that sends you our pages sees your internet address for a moment and
            keeps a short technical log. We run no analytics, no advertising and no tracking. The pictures on the
            word cards come from ARASAAC, a free picture library in Spain, so its server sees your internet address
            and which pictures are loaded.
          </p>
        </Part>

        <Part title="If you gave us something earlier">
          <p>
            Until 30 December 2026 a parent could enter an email address, create an account or send feedback. Write
            to{' '}
            <a href={`mailto:${MAIL}`} className="text-[var(--brand-accent)] underline">
              {MAIL}
            </a>{' '}
            and we tell you what we still hold and delete it.
          </p>
        </Part>

        <Part title="Who we are">
          <p>
            8gent Jr is made by 8GI in Dublin, Ireland. Questions:{' '}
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
