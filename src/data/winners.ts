export type Place = 'first' | 'second' | 'third';

export interface Winner {
  place: Place;
  project: string;
  /** Shown as a tag when the project has since been renamed. */
  renamed?: string;
  captainLabel: 'Team Captain' | 'Team Captains';
  captain: string;
  captainRole: string;
  description: string;
  link?: { href: string; label: string };
}

export interface PastEvent {
  id: string;
  edition: string;
  city: string;
  month: string;
  teams: number;
  announcementUrl: string;
  winners: readonly Winner[];
}

export const placeLabel: Record<Place, string> = { first: '1st Place', second: '2nd Place', third: '3rd Place' };

// Newest first.
export const pastEvents: readonly PastEvent[] = [
  {
    id: 'h4f4',
    edition: 'IV',
    city: 'San Francisco, CA',
    month: 'December 2026',
    teams: 8,
    announcementUrl: 'https://hrf.org/latest/announcing-the-winners-of-ai-hack-for-freedom-iv/',
    winners: [
      {
        place: 'first',
        project: 'AI Freedom Benchmark',
        captainLabel: 'Team Captain',
        captain: 'Fengsuo Zhou',
        captainRole: 'Executive Director, Human Rights in China',
        description:
          'A public benchmark that tests how AI models answer questions on topics like Tiananmen Square, Tibet, and the persecution of Uyghurs. The team tested 11 models and published the results on an interactive site, and built a browser extension and chat app that flag censored answers and CCP-aligned sources.',
        link: { href: 'https://aifreedombench.atlbitlab.com/en/', label: 'Explore AI Freedom Benchmark' },
      },
      {
        place: 'second',
        project: 'SuperNina',
        captainLabel: 'Team Captains',
        captain: 'Chemi Lhamo & Nina Jimeno',
        captainRole: 'Spokesperson and Communications Director, World Liberty Congress',
        description:
          'An AI communications platform for the World Liberty Congress. It draws on a constantly updated “AI brain” of world news, WLC updates, and firsthand accounts of repression from 500+ members to draft on-message social posts, and lets the team organize and collaborate on content.',
      },
      {
        place: 'third',
        project: 'LegalPuente',
        captainLabel: 'Team Captain',
        captain: 'Berta Valle',
        captainRole: 'Nicaraguan journalist and pro-democracy activist',
        description:
          'An AI platform that helps Nicaraguan human rights defenders bring abuses before international bodies. Built on years of reports, articles, and testimonies, it generates reports, legal briefs, and evidence summaries, cutting the time and cost of pursuing international justice.',
      },
    ],
  },
  {
    id: 'h4f3',
    edition: 'III',
    city: 'Washington, DC',
    month: 'September 2026',
    teams: 10,
    announcementUrl: 'https://hrf.org/latest/announcing-the-winners-of-ai-hack-for-freedom-iii/',
    winners: [
      {
        place: 'first',
        project: 'Behind the Jersey',
        captainLabel: 'Team Captain',
        captain: 'Carine Kanimba',
        captainRole: 'Secretary General, World Liberty Congress',
        description:
          'A platform that exposes "sportswashing." Fans can look up their favorite teams, see whether sponsors are tied to repressive regimes, and get the information they need to contact clubs and organize campaigns. AI gathers the data, and every entry is fact-checked by a person before publishing.',
        link: { href: 'https://behind-the-jersey.org/', label: 'Explore Behind the Jersey' },
      },
      {
        place: 'second',
        project: 'Ustad',
        captainLabel: 'Team Captain',
        captain: 'Kadir Yağız Çetin',
        captainRole: 'Founder and CEO, CDR',
        description:
          "An offline learning platform for Afghan girls barred from school. It holds Afghanistan's grade 1–12 curriculum in Dari, English, and Pashto, with an AI teacher that explains lessons by text or voice. Local AI models mean no internet is needed, data stays private, and lessons can be shared by memory card.",
        link: { href: 'https://ustadschool.com/', label: 'Explore Ustad' },
      },
      {
        place: 'third',
        project: 'Nima',
        captainLabel: 'Team Captain',
        captain: 'Chemi Lhamo',
        captainRole: 'Tibetan-Canadian Activist; Spokesperson, World Liberty Congress',
        description:
          "A streaming app that preserves evidence of attacks on protesters and activists. Footage is sent to a remote server as it's recorded, or to nearby friends' devices when there's no internet, so it survives even if the phone is confiscated. A dashboard helps surface recurring faces to identify potential threats.",
      },
    ],
  },
  {
    id: 'h4f2',
    edition: 'II',
    city: 'Nashville, TN',
    month: 'May 2026',
    teams: 8,
    announcementUrl: 'https://hrf.org/latest/announcing-the-winners-of-ai-hack-for-freedom-ii/',
    winners: [
      {
        place: 'first',
        project: 'Tarkus',
        captainLabel: 'Team Captain',
        captain: 'Jhanisse Vaca-Daza',
        captainRole: 'Bolivian pro-democracy activist; Co-founder, Ríos de Pie',
        description:
          'An open-source, self-hostable AI platform for trainers running strategic nonviolence workshops. It generates culturally relevant lessons and case studies, gives students a live interface for questions, and analyzes engagement to give trainers real-time feedback.',
        link: { href: 'https://tarkus-phi.vercel.app/', label: 'Explore Tarkus' },
      },
      {
        place: 'second',
        project: 'Zuka',
        captainLabel: 'Team Captain',
        captain: 'Anaïse Kanimba',
        captainRole: 'Rwandan human rights activist; Director, Africa Bitcoin Institute',
        description:
          "An open-source app that lets dissidents and journalists publish without revealing their identities, using an AI-generated avatar with its own face, voice, and biography. Built on Nostr so content can't be taken down, with a Bitcoin wallet attached to each avatar for uncensorable donations.",
        link: { href: 'https://zuka.live/', label: 'Explore Zuka' },
      },
      {
        place: 'third',
        project: 'Roshan',
        captainLabel: 'Team Captain',
        captain: 'Roya Mahboob',
        captainRole: 'Afghan tech entrepreneur; President and Co-Founder, Digital Citizen Fund',
        description:
          "A personalized AI learning companion for girls denied schooling by authoritarian regimes, covering English exam prep, job skills, and STEM. Lessons adapt to each student's pace and are preloaded so the app works offline in low-connectivity areas.",
      },
    ],
  },
  {
    id: 'h4f1',
    edition: 'I',
    city: 'Austin, TX',
    month: 'January 2026',
    teams: 8,
    announcementUrl: 'https://hrf.org/latest/announcing-the-ai-hack-for-freedom-hackathon-winners/',
    winners: [
      {
        place: 'first',
        project: 'Stringer Safety',
        captainLabel: 'Team Captain',
        captain: 'Anjan Sundaram',
        captainRole: 'Journalist',
        description:
          'An app that helps protect journalists in high-risk environments. Users securely share their location and status updates with a trusted network, and a one-click SOS alert shares safety context and triggers response recommendations from the encrypted AI tool Maple.',
        link: { href: 'https://stringersafety.com', label: 'Explore Stringer Safety' },
      },
      {
        place: 'second',
        project: 'Pathos',
        renamed: 'Now Agora',
        captainLabel: 'Team Captain',
        captain: 'Leopoldo López',
        captainRole: 'Venezuelan democratic opposition leader',
        description:
          "A Nostr app that governments can't shut down, where activists join country-specific communities to report events on the ground, share them globally, and earn bitcoin for their contributions. It includes a self-custodial wallet, Bitchat for offline messaging, and a private AI assistant.",
        link: { href: 'https://agora.spot/', label: 'Explore Agora' },
      },
      {
        place: 'third',
        project: 'Corruption Disrespector',
        captainLabel: 'Team Captain',
        captain: 'Anna Chekhovich',
        captainRole: 'Financial Director, Anti-Corruption Foundation',
        description:
          'An AI investigation tool that extracts people, companies, addresses, and accounts from corporate registries, financial records, and court filings in multiple languages, then surfaces hidden connections between them as clear network maps.',
        link: { href: 'https://www.corruptiondisrespector.com', label: 'Explore Corruption Disrespector' },
      },
    ],
  },
];
