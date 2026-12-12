// The upcoming event. Pages read the event name, city, date range and form
// links from here. Day-level details are still written in the pages: the
// judging day and times in src/pages/judge.astro, and the "Monday reception,
// Tuesday and Wednesday building" wording in src/pages/index.astro.
export const event = {
  name: 'AI Hack for Freedom V',
  city: 'Boston, MA',
  dates: 'March 22-24, 2027',
  applyForm: {
    embedUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSfyQtc9evKxZOjee10HsFZyLPGilfeF-3E_J7kPRVo6SzaHvw/viewform?embedded=true',
    url: 'https://forms.gle/9Rk8wFcHafr18a5E8',
  },
  judgeForm: {
    embedUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSeMbxHOh66IrIBK6-Oh8gh3epiqCdNboJH8wHfrR0ILn8449Q/viewform?embedded=true',
    url: 'https://docs.google.com/forms/d/e/1FAIpQLSeMbxHOh66IrIBK6-Oh8gh3epiqCdNboJH8wHfrR0ILn8449Q/viewform',
  },
} as const;
