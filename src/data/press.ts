// Press and podcast appearances shown on /about#press. Newest first. Every entry was opened and checked
// against its source page (title, date, show) before being added; `youtube` is the video id when the
// episode is on YouTube (plays inline), otherwise `url` is the listen link.
export interface Episode {
  show: string; title: string; date: string; minutes: number; url: string;
  youtube?: string; host?: string; note?: string;
}
export const INTERVIEW = {
  outlet: 'VoyageHouston', title: 'Meet Brandon Bain of Because Marketing', date: '2017-12-13', dateLabel: 'December 13, 2017',
  url: 'https://voyagehouston.com/interview/meet-brandon-bain-marketing-west-houston/',
  quote: 'I’m a business optimization strategist masquerading as a marketing guy.',
};
export const EPISODES: Episode[] = [
  { show: 'The Pete Primeau Show', title: 'Bootstrapping Your Market! (Episode 289)', date: '2026-08-04', minutes: 64,
    youtube: 'DK_17kZUBms', url: 'https://podcasts.apple.com/us/podcast/bootstrapping-your-market-brandon-bain-episode-289/id975006328?i=1000781364209' },
  { show: 'The BedBuzz', host: 'Mattress Firm co-founder Harry Roberts', title: 'From Sales Floor to CEO: Brandon Bain (Bedhead) on Personal Brand & What’s Next', date: '2026-02-27', minutes: 45,
    url: 'https://www.buzzsprout.com/2236567/episodes/18702427-from-sales-floor-to-ceo-brandon-bain-bedhead-on-personal-brand-what-s-next' },
  { show: 'Genuine Business Stories', host: 'Lone Star Community Radio', title: 'Episode 13: Brandon Bain, Bedhead Marketing', date: '2025-11-26', minutes: 72,
    youtube: 'twgPHRou8wk', url: 'https://irlonestar.com/gbsep13/' },
  { show: 'The FAM with Mark Kinsley', title: 'The Hidden Mattress Mistake Costing Retailers Millions (And How to Fix It)', date: '2025-10-30', minutes: 59, note: 'With Stephen Ferguson',
    youtube: 'CJKZbNbBU7Y', url: 'https://www.youtube.com/watch?v=CJKZbNbBU7Y' },
  { show: 'Bedding News Now', title: 'Bedhead Marketing’s Brandon Bain on strategic marketing', date: '2024-07-08', minutes: 12,
    youtube: 'T3BAfFNCLZg', url: 'https://www.youtube.com/watch?v=T3BAfFNCLZg' },
  { show: 'Nothing Else Mattress', host: 'Kelly Charles', title: 'Brandon Bain', date: '2024-05-20', minutes: 46,
    youtube: 'GIwJ6sBqCWo', url: 'https://www.youtube.com/watch?v=GIwJ6sBqCWo' },
  { show: 'BE Growth Driven', title: 'Niche Marketing Insights From Bedhead Marketing', date: '2024-05-04', minutes: 38,
    youtube: 'jRul8kyRx4g', url: 'https://www.youtube.com/watch?v=jRul8kyRx4g' },
  { show: 'The FAM with Mark Kinsley', title: 'Inside the 2024 Vegas Market: Unveiling New Mattress Lines', date: '2024-02-06', minutes: 37,
    youtube: 'viC-hqRPtmk', url: 'https://open.spotify.com/episode/731Tg56FWPIIPF9YEhvzEq' },
  { show: 'The Pete Primeau Show', title: 'Tips From An Expert Mattress Marketer (Episode 96)', date: '2022-11-22', minutes: 60,
    youtube: 'XHEjmUCNhFI', url: 'https://www.youtube.com/watch?v=XHEjmUCNhFI' },
];
export const monthYear = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
export const thumb = (id: string, size: 'hq' | 'max' = 'hq') => `https://i.ytimg.com/vi/${id}/${size === 'max' ? 'maxresdefault' : 'hqdefault'}.jpg`;
