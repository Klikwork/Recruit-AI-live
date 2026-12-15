import React from 'react';
import { Container } from './ui';
import { HACKATHON_CHECKOUT } from '../data/events';

const Navbar: React.FC = () => (
  <header className="sticky top-0 z-50 bg-ink/85 backdrop-blur-md border-b border-white/10">
    <Container className="flex items-center justify-between h-16">
      <a href="/" className="font-display text-lg font-extrabold text-white tracking-tight">
        Recruit AI <span className="text-sky-400">Live</span>
      </a>
      <div className="flex items-center gap-5 text-sm">
        <span className="hidden md:inline text-slate-400">HR Hackathon, di 2 feb 2027, Utrecht</span>
        <a
          href={HACKATHON_CHECKOUT}
          className="btn-shine hidden sm:inline-flex px-4 py-1.5 rounded-full font-bold text-slate-950 bg-sky-400 hover:bg-sky-300 whitespace-nowrap"
        >
          Reserveer je plek
        </a>
      </div>
    </Container>
  </header>
);

export default Navbar;
