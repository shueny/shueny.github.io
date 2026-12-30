import React from 'react';
import { LEGAL_OPERATOR as O, type LegalLang } from './legal-info';

export const H1: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h1 className="text-3xl md:text-4xl font-bold text-stone-900 font-serif">{children}</h1>
);

export const H2: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="text-xl md:text-2xl font-bold text-stone-900 mb-3">{children}</h2>
);

export const H3: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h3 className="text-lg font-semibold text-stone-900 mt-5 mb-2">{children}</h3>
);

export const P: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <p className={`mt-2 ${className}`}>{children}</p>
);

export const UL: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ul className="mt-2 list-disc pl-6 space-y-1">{children}</ul>
);

export const Mail: React.FC = () => (
  <a href={`mailto:${O.email}`} className="text-orange-700 underline underline-offset-4 hover:text-orange-800">
    {O.email}
  </a>
);

export const Ext: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-orange-700 underline underline-offset-4 hover:text-orange-800 break-words">
    {children}
  </a>
);

export const Address: React.FC<{ lang: LegalLang }> = ({ lang }) => (
  <address className="not-italic mt-2">
    {O.name}
    <br />
    {O.street}
    <br />
    {O.postalCode} {O.city}
    <br />
    {lang === 'de' ? O.countryDe : O.countryEn}
  </address>
);
