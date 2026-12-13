import type { Metadata } from "next";
import StoreBadges from "@/hyodo/components/StoreBadges";
import { DESCRIPTION, SITE_NAME, TAGLINE } from "@/hyodo/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${SITE_NAME} – ${TAGLINE}` },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
};

const BENEFITS = [
  {
    emoji: "🌤️",
    title: "Her day, at a glance",
    body: "See whether she's up, active, quiet, out or asleep, and when her phone was last used. It comes from phone use, steps, charging and her hellos. Never her location, and never what she did.",
  },
  {
    emoji: "🔔",
    title: "We ask her first",
    body: "A normal day stays quiet. If her phone is quiet longer than the limit you choose, it asks her “Are you OK?” first. You're alerted only if she doesn't answer. Going out? She taps “I'm going out”, and nobody is alerted while she's away. Hyodo also learns her usual sleeping hours, and you can adjust them.",
  },
  {
    emoji: "💜",
    title: "Knock knock",
    body: "One tap says “thinking of you.” You'll see when they've seen it, and they can knock back.",
  },
  {
    emoji: "👨‍👩‍👧",
    title: "The family room",
    body: "Everyone in the family shares one room for knocks, short typed messages and voice notes. Messages are kept for 7 days. Add a photo, if you like, so they can see who it's from.",
  },
];

const SCREENSHOTS = [
  {
    file: "01-day-at-a-glance",
    alt: "Mom's day as a sun: she's active and used her phone 12 minutes ago",
  },
  {
    file: "02-asks-first",
    alt: "Quiet for a while: her phone is asking “Are you OK?” before anyone is alerted",
  },
  {
    file: "03-one-tap",
    alt: "Her full-screen “Are you OK?” with one big “I'm OK” button",
  },
  {
    file: "04-going-out",
    alt: "She tapped “I'm going out”, so nobody is alerted until she's back",
  },
  {
    file: "05-family-room",
    alt: "The family room with a voice note and a “Did you eat?” question",
  },
  {
    file: "06-moms-day",
    alt: "Settings for Mom's day: learned sleeping hours and the quiet limit",
  },
];

export default function HyodoHomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 90% 60% at 50% -10%, #E4DCFA 0%, rgba(246,243,253,0) 70%)",
          }}
        />
        <div className="hw-container relative grid items-center gap-10 pt-10 pb-12 sm:pt-16 md:grid-cols-[1.1fr_0.9fr] md:gap-12 md:pb-20">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/hyodo/AppIcon.svg"
              alt={`${SITE_NAME} app icon`}
              width={88}
              height={88}
              className="h-[72px] w-[72px] rounded-[20px] shadow-[0_10px_30px_rgba(78,59,160,0.25)] sm:h-[88px] sm:w-[88px] sm:rounded-[22px]"
            />
            <h1 className="mt-6 text-[2.25rem] leading-[1.1] font-semibold sm:text-5xl">
              A quiet check-in
              <br />
              <span className="text-[var(--hw-brand)]">
                for the people you love.
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--hw-ink-soft)]">
              {SITE_NAME} is a gentle check-in for someone who lives alone, like
              a parent, grandparent or friend. No cameras in their home, no
              location, no wearables, nothing they have to remember. Their phone
              already knows when it&rsquo;s being used. {SITE_NAME} simply
              notices, and asks them first before it ever worries you.
            </p>
            <StoreBadges className="mt-7" />
          </div>

          <div className="mx-auto w-full max-w-[280px] sm:max-w-[300px]">
            <div className="rounded-[2.75rem] bg-[var(--hw-ink)] p-2.5 shadow-[0_24px_60px_rgba(35,21,69,0.28)]">
              <video
                className="block aspect-[886/1920] w-full rounded-[2.25rem] bg-[var(--hw-lilac)] object-cover"
                src="/hyodo/Hyodo-preview-6.9.mp4"
                poster="/hyodo/screenshots/web/01-day-at-a-glance.jpg"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={`${SITE_NAME} app preview`}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section
        className="hw-container py-6 sm:py-10"
        aria-labelledby="benefits"
      >
        <h2 id="benefits" className="sr-only">
          What {SITE_NAME} does
        </h2>
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((b) => (
            <li key={b.title} className="hw-card p-6">
              <div
                aria-hidden="true"
                className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--hw-lilac)] text-2xl"
              >
                {b.emoji}
              </div>
              <h3 className="mt-4 text-xl font-semibold">{b.title}</h3>
              <p className="mt-2 leading-relaxed text-[var(--hw-ink-soft)]">
                {b.body}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Screenshots */}
      <section className="py-10 sm:py-14" aria-labelledby="screens">
        <div className="hw-container">
          <h2 id="screens" className="text-2xl font-semibold sm:text-3xl">
            A normal day stays quiet
          </h2>
          <p className="mt-2 max-w-xl text-[var(--hw-ink-soft)]">
            Nothing to remember. Using their phone is enough.
          </p>
        </div>
        <div className="mx-auto mt-6 max-w-[64rem]">
          <ul className="hw-shots">
            {SCREENSHOTS.map((s) => (
              <li key={s.file}>
                <a href={`/hyodo/screenshots/${s.file}.png`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/hyodo/screenshots/web/${s.file}.jpg`}
                    alt={s.alt}
                    width={660}
                    height={1434}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-[200px] rounded-[1.5rem] border border-[var(--hw-border)] shadow-[0_8px_24px_rgba(78,59,160,0.12)] sm:w-[230px]"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Privacy promise */}
      <section className="hw-container pb-4">
        <div className="rounded-[1.75rem] bg-[var(--hw-brand)] px-6 py-10 text-center text-white sm:px-10 sm:py-14">
          <p className="hw-display text-2xl leading-snug font-semibold text-white sm:text-3xl">
            No cameras. No location.
            <br className="sm:hidden" /> Just a quiet check-in.
          </p>
          <p className="mx-auto mt-3 max-w-lg text-white/85">
            Hyodo doesn&rsquo;t use location. It only counts phone use, steps
            and charging, plus hellos in the family room, and your family sees
            how her day is going and when the phone was last used. The camera is
            used only for your optional profile photo. No ads, and we never sell
            your data.
          </p>
          <div className="mt-7 flex justify-center">
            <StoreBadges className="justify-center" />
          </div>
        </div>
        <p className="mx-auto mt-6 max-w-xl text-center text-sm text-[var(--hw-muted)]">
          {SITE_NAME} is not a medical device or an emergency service. It
          can&rsquo;t call for help. If you think someone is in danger, call
          your local emergency number.
        </p>
      </section>
    </>
  );
}
