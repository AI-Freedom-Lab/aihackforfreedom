// The upcoming event. Pages read the event name, city, date range and form
// links from here. Day-level details are still written in the pages: the
// judging day and times in src/pages/judge.astro, and the "Monday reception,
// Tuesday and Wednesday building" wording in src/pages/index.astro.
//
// Form heights are the embedded iframe's height in px, wide and below 768px:
// Google Forms cannot size their own iframe, so re-measure after editing a form.
export const event = {
  name: 'AI Hack for Freedom V',
  city: 'Boston, MA',
  dates: 'March 22-24, 2027',
  /** false greys out the APPLY buttons that lead to /apply and closes the home call to action. */
  applicationsOpen: true,
  applyForm: {
    embedUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSfyQtc9evKxZOjee10HsFZyLPGilfeF-3E_J7kPRVo6SzaHvw/viewform?embedded=true',
    url: 'https://forms.gle/9Rk8wFcHafr18a5E8',
    height: 1461,
    narrowHeight: 1400,
  },
  judgeForm: {
    embedUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSeMbxHOh66IrIBK6-Oh8gh3epiqCdNboJH8wHfrR0ILn8449Q/viewform?embedded=true',
    url: 'https://docs.google.com/forms/d/e/1FAIpQLSeMbxHOh66IrIBK6-Oh8gh3epiqCdNboJH8wHfrR0ILn8449Q/viewform',
    height: 1580,
    narrowHeight: 1700,
  },
} as const;
