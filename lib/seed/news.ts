export interface NewsItem {
  id: string;
  category: 'Spotlight' | 'News';
  title: string;
  date: string;
  source: string;
  imageUrl: string;
}

export const NEWS_SEED_DATA: NewsItem[] = [
  {
    id: 'news-1',
    category: 'Spotlight',
    title: 'Spider-Man: No Way Home Releases New Trailer.',
    date: '08 Nov 2021',
    source: 'TIX ID',
    imageUrl: '/images/signin/bg_signin.png',
  },
  {
    id: 'news-2',
    category: 'Spotlight',
    title: 'Facts About Yowis Ben Finale You Need to Know Before Watching.',
    date: '09 Nov 2021',
    source: 'TIX ID',
    imageUrl: '/images/signup/bg_signup.png',
  },
  {
    id: 'news-3',
    category: 'News',
    title: 'Ghostbusters: Afterlife Introduces New Ghost Variations.',
    date: '15 Nov 2021',
    source: 'TIX ID',
    imageUrl: '/images/signin/bg_signin.png',
  },
];
