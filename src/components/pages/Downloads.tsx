import {
  ArrowRight,
  BookOpen,
  Check,
  Clapperboard,
  Copy,
  Flame,
  Globe,
  LifeBuoy,
  Monitor,
  Smartphone,
  Tv,
} from 'lucide-react';
import type React from 'react';
import { useState } from 'react';
import { ButtonLink } from '@/components/ui/button-link';

type PlatformCategory = 'all' | 'web' | 'mobile' | 'tv' | 'desktop';

type PlatformLink = {
  label: string;
  url: string;
};

type Platform = {
  name: string;
  description: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  category: Exclude<PlatformCategory, 'all'>;
  download: PlatformLink;
  secondary?: PlatformLink | null;
  tip?: string;
};

const SERVER_ADDRESS = 'jfapp.xyz';

const platforms: Platform[] = [
  {
    name: 'Web browser',
    description: 'Nothing to install — open the player and sign in.',
    icon: Globe,
    category: 'web',
    download: { label: 'Open web player', url: 'https://jfapp.xyz' },
    tip: 'Fastest way to start watching.',
  },
  {
    name: 'Android phone & tablet',
    description: 'Moonfin — phones and tablets on Google Play.',
    icon: Smartphone,
    category: 'mobile',
    download: {
      label: 'Get Moonfin on Google Play',
      url: 'https://play.google.com/store/apps/details?id=org.moonfin.androidtv',
    },
    secondary: {
      label: 'Direct APK download',
      url: 'https://github.com/Moonfin-Client/Moonfin-Core/releases/latest',
    },
  },
  {
    name: 'iPhone, iPad & Apple TV',
    description: 'Moonfin — AirPlay and offline downloads.',
    icon: Smartphone,
    category: 'mobile',
    download: {
      label: 'Get Moonfin on the App Store',
      url: 'https://apps.apple.com/app/moonfin/id6761283970',
    },
    tip: 'Same app works on iPhone, iPad, Mac, and Apple TV. Needs iOS / tvOS 18 or later.',
  },
  {
    name: 'Android TV',
    description: 'Moonfin — Android TV and Google TV.',
    icon: Tv,
    category: 'tv',
    download: {
      label: 'Get Moonfin on Google Play',
      url: 'https://play.google.com/store/apps/details?id=org.moonfin.androidtv',
    },
  },
  {
    name: 'Fire TV (Fire OS)',
    description: 'Moonfin — older Fire TV sticks, cubes, and Fire OS smart TVs.',
    icon: Flame,
    category: 'tv',
    download: {
      label: 'Get Moonfin on Amazon',
      url: 'https://www.amazon.com/Moonfin/dp/B0H76BG3DW',
    },
    tip: 'Check Settings → My Fire TV → About. If it says Fire OS, use this listing.',
  },
  {
    name: 'Fire TV (Vega OS)',
    description: 'Moonfin — modern Fire TV sticks (4K Select and newer).',
    icon: Flame,
    category: 'tv',
    download: {
      label: 'Get Moonfin on Amazon',
      url: 'https://www.amazon.com/Moonfin/dp/B0H76BG3DW',
    },
    secondary: {
      label: 'Vega sideload package',
      url: 'https://github.com/Moonfin-Client/Smart-TV/releases/latest',
    },
    tip: 'Newer sticks run Vega OS, not Fire OS — search Moonfin in the Appstore on the stick.',
  },
  {
    name: 'Roku',
    description: 'Moonfin channel for Roku players and Roku TVs.',
    icon: Tv,
    category: 'tv',
    download: {
      label: 'Open Channel Store',
      url: 'https://channelstore.roku.com/details/92a83c9f4112b76a7bcee3dc076254ca:3251a91bf7af7339652d5409ccfdcb39/moonfin',
    },
  },
  {
    name: 'Xbox',
    description: 'Moonfin for Xbox One and Xbox Series consoles.',
    icon: Tv,
    category: 'tv',
    download: {
      label: 'Get Moonfin on Microsoft Store',
      url: 'https://apps.microsoft.com/detail/9plb327dd51d',
    },
  },
  {
    name: 'Samsung Tizen',
    description: 'Moonfin for Samsung smart TVs (2017+). Sideload install.',
    icon: Tv,
    category: 'tv',
    download: {
      label: 'Download for Samsung TVs',
      url: 'https://github.com/Moonfin-Client/Smart-TV/releases/latest',
    },
    tip: 'Not in the Samsung app store — install from the release page.',
  },
  {
    name: 'LG webOS',
    description: 'Moonfin for LG smart TVs (webOS 3.0+).',
    icon: Tv,
    category: 'tv',
    download: {
      label: 'Open Homebrew Channel listing',
      url: 'https://repo.webosbrew.org/apps/org.moonfin.webos/',
    },
    secondary: {
      label: 'Sideload package (releases)',
      url: 'https://github.com/Moonfin-Client/Smart-TV/releases/latest',
    },
  },
  {
    name: 'Windows, Mac & Linux',
    description: 'Moonfin desktop app with HDR and 4K support.',
    icon: Monitor,
    category: 'desktop',
    download: { label: 'All desktop downloads', url: 'https://moonfin.io/' },
    secondary: {
      label: 'Windows / Xbox (Microsoft Store)',
      url: 'https://apps.microsoft.com/detail/9plb327dd51d',
    },
  },
];

const categories = [
  { id: 'all' as const, name: 'All', icon: Clapperboard },
  { id: 'web' as const, name: 'Browser', icon: Globe },
  { id: 'mobile' as const, name: 'Phone', icon: Smartphone },
  { id: 'tv' as const, name: 'TV', icon: Tv },
  { id: 'desktop' as const, name: 'Computer', icon: Monitor },
];

const setupSteps = [
  {
    title: 'Get the app',
    description: 'Pick your device below, or just use the browser.',
  },
  {
    title: 'Add the server',
    description: `Enter ${SERVER_ADDRESS} when the app asks for a server.`,
  },
  {
    title: 'Sign in & watch',
    description: 'Use the username and password you were given.',
  },
];

function ServerAddress() {
  const [copied, setCopied] = useState(false);

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(SERVER_ADDRESS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className='flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 rounded-2xl border border-base-content/10 bg-base-200 px-4 py-4 sm:px-5'>
      <div className='min-w-0 flex-1'>
        <p className='text-[11px] font-bold uppercase tracking-[0.14em] text-base-muted mb-1'>Server address</p>
        <p className='font-mono-label text-lg sm:text-xl font-semibold text-base-content tracking-tight'>
          {SERVER_ADDRESS}
        </p>
        <p className='text-[13px] text-base-muted mt-1 leading-snug'>
          Type this exactly — no https:// and no trailing slash.
        </p>
      </div>
      <button
        type='button'
        onClick={copyAddress}
        className='inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-primary/35 bg-primary/14 px-4 py-2.5 text-sm font-bold text-primary transition-colors hover:bg-primary/20 active:scale-[0.98]'
      >
        {copied ? <Check className='size-4' /> : <Copy className='size-4' />}
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  );
}

function PlatformCard({ platform }: { platform: Platform }) {
  return (
    <article className='flex flex-col rounded-2xl border border-base-content/8 bg-base-200 p-5 transition-colors hover:border-base-content/16'>
      <div className='flex gap-3.5 items-start mb-4'>
        <span className='flex size-11 shrink-0 items-center justify-center rounded-xl bg-base-content/5 text-base-muted'>
          <platform.icon className='size-5' strokeWidth={1.5} />
        </span>
        <div className='min-w-0'>
          <h3 className='font-heading font-bold text-[15.5px] text-base-content leading-snug'>{platform.name}</h3>
          <p className='text-[13px] text-base-muted leading-snug mt-0.5'>{platform.description}</p>
          {platform.tip ? (
            <p className='text-[12px] text-base-muted font-medium leading-snug mt-1.5'>{platform.tip}</p>
          ) : null}
        </div>
      </div>

      <div className='mt-auto flex flex-col gap-2'>
        <a
          href={platform.download.url}
          target='_blank'
          rel='noopener noreferrer'
          className='inline-flex items-center justify-center gap-2 rounded-xl border border-base-content/12 bg-base-content/6 px-3.5 py-2.5 text-sm font-bold text-base-content transition-colors hover:border-base-content/20 hover:bg-base-content/10'
        >
          {platform.download.label}
          <ArrowRight className='size-3.5 shrink-0' />
        </a>
        {platform.secondary ? (
          <a
            href={platform.secondary.url}
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex items-center justify-center gap-1.5 min-h-11 px-2 text-[13px] font-semibold text-base-muted transition-colors hover:text-base-content'
          >
            {platform.secondary.label}
            <ArrowRight className='size-3 shrink-0' />
          </a>
        ) : null}
      </div>
    </article>
  );
}

export default function DownloadPage(): React.JSX.Element {
  const [activeCategory, setActiveCategory] = useState<PlatformCategory>('all');

  const visiblePlatforms =
    activeCategory === 'all' ? platforms : platforms.filter((platform) => platform.category === activeCategory);

  return (
    <>
      <section className='relative overflow-hidden pt-28 pb-10 px-6 text-center'>
        <div className='relative max-w-[760px] mx-auto flex flex-col items-center'>
          <h1 className='font-heading font-extrabold text-[clamp(2.375rem,6vw,4.25rem)] leading-[1.04] tracking-tight text-base-content mb-5'>
            Watch on
            <br />
            your device
          </h1>
          <p className='text-base md:text-lg text-base-muted max-w-[540px] leading-relaxed mb-8'>
            Install a player, connect to <span className='font-semibold text-base-content'>{SERVER_ADDRESS}</span>, and
            stream everything you&apos;ve requested — phone, TV, or laptop.
          </p>
          <div className='flex flex-wrap justify-center gap-3'>
            <ButtonLink href='https://jfapp.xyz' target='_blank' rel='noopener noreferrer' variant='gradient' size='lg'>
              <Globe className='size-4' />
              Watch in browser
            </ButtonLink>
            <ButtonLink href='#devices' variant='ghost-glass' size='lg'>
              Choose your device
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className='px-6 pb-8'>
        <div className='max-w-[920px] mx-auto'>
          <div className='grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5'>
            {setupSteps.map((step, index) => (
              <div
                key={step.title}
                className='flex sm:flex-col gap-3 sm:gap-0 items-start rounded-2xl border border-base-content/8 bg-base-200 px-4 py-4 sm:p-5'
              >
                <span className='flex size-8 shrink-0 items-center justify-center rounded-full border border-base-content/12 bg-base-content/5 font-heading font-bold text-sm text-base-muted sm:mb-3'>
                  {index + 1}
                </span>
                <div>
                  <h2 className='font-heading font-bold text-[15px] text-base-content mb-0.5'>{step.title}</h2>
                  <p className='text-[13px] text-base-muted leading-snug'>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
          <ServerAddress />
        </div>
      </section>

      <section id='devices' className='py-6 px-6 pb-12 scroll-mt-24'>
        <div className='max-w-[1080px] mx-auto'>
          <div className='text-center mb-7'>
            <h2 className='font-heading font-extrabold text-[clamp(1.625rem,3.6vw,2.5rem)] leading-tight tracking-tight text-base-content mb-2'>
              Choose your device
            </h2>
            <p className='text-[15px] text-base-muted max-w-[480px] mx-auto'>
              Tap a category, download the app, then add the server address above.
            </p>
          </div>

          <div className='sticky top-[calc(var(--jfapp-nav-height)+0.5rem)] z-20 -mx-1 mb-6 px-1 py-1'>
            <div
              role='group'
              aria-label='Device category'
              className='flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
            >
              {categories.map((category) => {
                const selected = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type='button'
                    aria-pressed={selected}
                    onClick={() => setActiveCategory(category.id)}
                    className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2.5 text-[13.5px] font-semibold transition-colors ${
                      selected
                        ? 'border-base-content/20 bg-base-content/10 text-base-content'
                        : 'border-base-content/10 bg-base-100/90 text-base-muted hover:border-base-content/16 hover:text-base-content backdrop-blur-md'
                    }`}
                  >
                    <category.icon className={`size-4 ${selected ? 'text-base-muted' : 'text-base-muted'}`} />
                    {category.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5'>
            {visiblePlatforms.map((platform) => (
              <PlatformCard key={platform.name} platform={platform} />
            ))}
          </div>

          <p className='mt-6 text-center text-sm text-base-muted'>
            After install, open the app → Add server → enter{' '}
            <span className='font-mono-label text-base-muted'>{SERVER_ADDRESS}</span>
          </p>
        </div>
      </section>

      <section className='py-8 px-6 pb-24'>
        <div className='cta-card relative max-w-[1000px] mx-auto px-6 sm:px-8 py-12 sm:py-14 text-center overflow-hidden'>
          <h2 className='font-heading font-extrabold text-[clamp(1.625rem,4vw,2.5rem)] leading-tight tracking-tight text-base-content mb-3.5'>
            Stuck on setup?
          </h2>
          <p className='text-base md:text-lg text-base-muted max-w-[480px] mx-auto mb-7'>
            Step-by-step guides cover install, first sign-in, and common playback fixes for every platform.
          </p>
          <div className='flex flex-wrap justify-center gap-3.5'>
            <ButtonLink href='/docs/jellyfin/' variant='outline' size='lg'>
              <BookOpen className='size-4' />
              Jellyfin guides
            </ButtonLink>
            <ButtonLink href='/docs/jellyfin/watch-anywhere/' variant='ghost-glass' size='lg'>
              <LifeBuoy className='size-4' />
              Device help
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
