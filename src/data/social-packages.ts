// The three social media packages (Brandon, Dec 31 2026). Prices are NOT here on purpose: this code is public. They sit in the member hub's
// HubGifts list, row "social-packages", which only signed-in members can read. An add-on's `id` is its key in that row.
export const SOCIAL_PACKAGES = [
  { id: 'basic', name: 'Basic', pick: false, line: 'Your pages look active and professional, and you stop thinking about them.', gets: ['<strong>2 platforms</strong>', '<strong>8 posts a month</strong>, about 2 a week', 'Graphics and captions made in your brand', 'A monthly calendar you approve first', 'Profiles cleaned up in month one', 'A one-page monthly report'] },
  { id: 'standard', name: 'Standard', pick: true, line: 'Social with a plan behind it, built around your offers and seasons.', gets: ['<strong>3 platforms</strong>', '<strong>12 posts a month</strong>, about 3 a week', '<strong>2 of them short videos</strong>', 'Everything in Basic', 'A report that says what to change next', 'A 30-minute call every month'] },
  { id: 'premium', name: 'Premium', pick: false, line: 'One team runs all of it and talks to your audience every business day.', gets: ['<strong>4 platforms</strong>', '<strong>20 posts a month</strong>, about 5 a week', '<strong>6 of them short videos</strong>', '<strong>Engagement:</strong> comments and messages answered', 'Everything in Standard', 'Campaigns planned 90 days ahead', 'Leads and competitors in your report', 'A 60-minute call every month'] },
];
export const SOCIAL_ADDONS = [
  { id: 'design', name: 'Video and graphic design work' },
  { id: '3d', name: '3D work' },
  { id: 'email', name: 'Email marketing, one email a month' },
  { id: '', name: 'Paid social ads, managed' },
];
export const SOCIAL_COMPARE = [
  { label: 'Good fit when', cells: ['You want to look active without doing it yourself', 'You want social to bring in leads', 'You want one team to run all of it'] },
  { label: 'Platforms', cells: ['2', '3', '4'] },
  { label: 'Posts a month', cells: ['8', '12', '20'] },
  { label: 'Short videos, counted in the posts', cells: ['Add-on', '2', '6'] },
  { label: 'Graphics and captions', cells: ['Yes', 'Yes', 'Yes'] },
  { label: 'Fitted to each platform', cells: ['Yes', 'Yes', 'Yes'] },
  { label: 'Calendar you approve', cells: ['Monthly', 'Monthly, around offers and seasons', 'Monthly, with campaigns 90 days ahead'] },
  { label: 'Rounds of changes', cells: ['1', '2', '2'] },
  { label: 'Profile setup or refresh', cells: ['First month', 'First month', 'First month, then every quarter'] },
  { label: 'Engagement', cells: ['No', 'No', 'Every business day'] },
  { label: 'Monthly report', cells: ['One page', 'With what to change next', 'With leads and a competitor check'] },
  { label: 'Time with us', cells: ['By email', '30-minute call a month', '60-minute call a month'] },
];
