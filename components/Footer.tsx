import React from 'react';
import { Container } from './ui';
import { TERMS_URL } from '../data/events';

const Footer: React.FC<{ initiative?: string }> = ({ initiative = 'Klikwork en Digitaal-Werven' }) => (
  <footer className="border-t border-white/10 py-12 pb-28 lg:pb-12 text-sm text-slate-400">
    <Container className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
      <div className="max-w-md">
        <p className="font-display font-extrabold text-white mb-2">Recruit AI Live</p>
        <p>Praktische AI-events voor HR en recruitment, zonder sponsors. Een initiatief van {initiative}.</p>
      </div>
      <div className="flex flex-col gap-2 md:items-end">
        <a href="mailto:hello@klikwork.com" className="hover:text-white">hello@klikwork.com</a>
        <a href={TERMS_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white">Algemene voorwaarden</a>
        <span className="text-slate-400">© {new Date().getFullYear()} Klikwork BV</span>
      </div>
    </Container>
  </footer>
);

export default Footer;
