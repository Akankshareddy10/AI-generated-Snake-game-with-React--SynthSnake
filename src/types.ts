export interface Track {
  id: string;
  title: string;
  artist: string;
  url: string;
  coverColor: string;
}

export const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Drift',
    artist: 'AI Synthwave',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    coverColor: 'from-fuchsia-500 to-purple-600',
  },
  {
    id: '2',
    title: 'Cybernetic Pulse',
    artist: 'AI Synthwave',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    coverColor: 'from-cyan-400 to-blue-600',
  },
  {
    id: '3',
    title: 'Digital Horizon',
    artist: 'AI Synthwave',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    coverColor: 'from-green-400 to-emerald-600',
  },
];
