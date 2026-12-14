// Schedule for AI Hack for Freedom IV (San Francisco, December 2026), shown at /schedule.
// `html` is trusted, hand-written markup (only <strong> is used).
// components/ScheduleList.astro renders the rows here and on /judge.

export interface ScheduleItem {
  time: string;
  html: string;
}

export interface ScheduleDay {
  weekday: string;
  month: string;
  day: number;
  location: string;
  items: readonly ScheduleItem[];
}

export const scheduleIntro = 'Three days of building, learning, and innovation in San Francisco';

export const schedule: readonly ScheduleDay[] = [
  {
    weekday: 'Wednesday',
    month: 'December',
    day: 2,
    location: 'San Francisco, CA',
    items: [
      {
        time: '2:30 PM',
        html: '<strong>Activist captain orientation</strong> at Presidio Bitcoin. Captains are onboarded to their Finite agents.',
      },
      {
        time: '4:00 PM onward',
        html: '<strong>Happy hour rendezvous</strong> at <strong>Final Final</strong>. Developers, hackers, and activists meet up as they arrive in SF.',
      },
    ],
  },
  {
    weekday: 'Thursday',
    month: 'December',
    day: 3,
    location: 'Presidio Bitcoin, San Francisco',
    items: [
      { time: '9:00 AM', html: 'Doors open. Coffee, bagels, snacks, fruit.' },
      { time: '10:00 - 10:15 AM', html: '<strong>Kickoff</strong>: welcome, rules, and judging criteria walkthrough.' },
      { time: '10:15 - 11:05 AM', html: '<strong>Activist / developer speed dating</strong>: 8 rotations, 5 minutes each.' },
      { time: '11:05 - 11:15 AM', html: 'Team formation.' },
      { time: '11:15 AM', html: 'Building begins.' },
      { time: '1:00 PM', html: 'Grab-and-go catered lunch.' },
      { time: '5:00 - 7:00 PM', html: 'Dinner (pizza).' },
      { time: '10:00 PM', html: 'Late night for teams still building.' },
    ],
  },
  {
    weekday: 'Friday',
    month: 'December',
    day: 4,
    location: 'Presidio Bitcoin, San Francisco',
    items: [
      { time: '9:00 AM', html: 'Doors open. Coffee, breakfast, snacks, fruit.' },
      { time: '9:30 AM', html: '<strong>Day 2 kickoff</strong>: announcements and pitch order.' },
      { time: '9:30 AM - 12:00 PM', html: 'Final build sprint.' },
      { time: '11:30 AM', html: 'Catered lunch.' },
      {
        time: '12:00 PM',
        html: '<strong>Submissions due</strong> via Google Form (GitHub URL + a working version judges can try).',
      },
      { time: '12:00 - 1:00 PM', html: 'Final pitch prep for teams. Judges arrive; judging orientation 12:30 - 1:00 PM.' },
      { time: '1:00 - 2:30 PM', html: '<strong>Team pitches</strong> (~7 minutes per team).' },
      { time: '2:30 PM', html: 'Judges convene.' },
      { time: '3:00 PM', html: '<strong>Winners announced</strong> + closing.' },
      { time: '3:35 PM', html: 'Departures + optional group closing rendezvous.' },
    ],
  },
];
