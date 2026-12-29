export type TerminalTone = 'base' | 'muted' | 'brand' | 'accent' | 'success' | 'warning';

export interface TerminalSegment {
  text: string;
  tone?: TerminalTone;
  bold?: boolean;
}

export interface TerminalLine {
  segments: TerminalSegment[];
  tone?: TerminalTone;
}

export interface TerminalTranscript {
  id: string;
  label: string;
  title: string;
  command: string;
  prompt?: string;
  lineDelay?: number;
  completionDelay?: number;
  lines: TerminalLine[];
}

export const terminalTranscripts: TerminalTranscript[] = [
  {
    id: 'login',
    label: 'login',
    title: 'Sign in',
    command: 'unne login app.example.com',
    lineDelay: 180,
    completionDelay: 1200,
    lines: [
      { segments: [{ text: 'Your code:  ', tone: 'base' }, { text: 'K7QM-4XWP', tone: 'brand' }] },
      { segments: [{ text: ' ', tone: 'base' }] },
      { segments: [{ text: 'Type it in at  ', tone: 'base' }, { text: 'https://app.example.com/activate', tone: 'brand' }] },
      { segments: [{ text: ' ', tone: 'base' }] },
      { segments: [{ text: 'Signed in to app.example.com:8443 as anna.', tone: 'success' }] },
    ],
  },
  {
    id: 'http',
    label: 'http',
    title: 'HTTP tunnel',
    command: 'unne http 3000 --subdomain shop',
    lineDelay: 180,
    completionDelay: 1200,
    lines: [
      { segments: [{ text: ' ', tone: 'base' }] },
      { segments: [{ text: '  https://shop.example.com', tone: 'brand' }, { text: '  ->  ', tone: 'muted' }, { text: 'localhost:3000', tone: 'base' }] },
      { segments: [{ text: ' ', tone: 'base' }] },
      { segments: [{ text: '  Ctrl+C to stop', tone: 'muted' }] },
      { segments: [{ text: ' ', tone: 'base' }] },
      { segments: [{ text: '20:41:24  ', tone: 'muted' }, { text: 'GET     ', tone: 'accent' }, { text: '/                       ', tone: 'base' }, { text: '200', tone: 'success' }, { text: '    12 ms  1.4 kB', tone: 'muted' }] },
      { segments: [{ text: '20:41:24  ', tone: 'muted' }, { text: 'GET     ', tone: 'accent' }, { text: '/favicon.ico            ', tone: 'base' }, { text: '200', tone: 'success' }, { text: '     4 ms  318 B', tone: 'muted' }] },
      { segments: [{ text: '20:41:25  ', tone: 'muted' }, { text: 'POST    ', tone: 'accent' }, { text: '/api/orders             ', tone: 'base' }, { text: '201', tone: 'success' }, { text: '    38 ms  212 B', tone: 'muted' }] },
      { segments: [{ text: '20:41:27  ', tone: 'muted' }, { text: 'GET     ', tone: 'accent' }, { text: '/api/orders             ', tone: 'base' }, { text: '200', tone: 'success' }, { text: '     8 ms  6.1 kB', tone: 'muted' }] },
    ],
  },
  {
    id: 'postgres',
    label: 'postgres',
    title: 'PostgreSQL tunnel',
    command: 'unne postgres --background --name main-db',
    lineDelay: 180,
    completionDelay: 1200,
    lines: [
      { segments: [{ text: 'Saved as main-db. It stays open in the background and comes back after a reboot.', tone: 'base' }] },
      { segments: [{ text: '  main-db              ', tone: 'base' }, { text: 'tcp://app.example.com:20017', tone: 'brand' }, { text: ' -> ', tone: 'muted' }, { text: 'localhost:5432', tone: 'base' }] },
    ],
  },
];
