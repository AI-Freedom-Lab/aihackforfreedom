export interface Sponsor {
  name: string;
  url: string;
  logo: string;
  /** The logo file is dark-on-light; CSS inverts it for dark backgrounds. */
  inverted?: boolean;
  /** Height relative to the other logos (default 1), for logos with extra whitespace. */
  scale?: number;
}

export const presenter = {
  aiFreedomLab: { name: 'AI Freedom Lab', url: 'https://aifreedomlab.org', logo: '/ai-freedom-lab-2.png' },
  bitcoinPark: { name: 'Bitcoin Park', url: 'https://bitcoinpark.com/', logo: '/bitcoin-park-wordmark-white.svg' },
} as const;

export const supporters: readonly Sponsor[] = [
  { name: 'Human Rights Foundation', url: 'https://hrf.org', logo: '/HRF-BW-LOGO.png', inverted: true },
  {
    name: 'MIT Digital Currency Initiative',
    url: 'https://dci.mit.edu/',
    logo: '/mit-dci-logo-white.png',
    scale: 1.3,
  },
];
