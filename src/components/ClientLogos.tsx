import React from 'react';
import { ClientLogo } from '../types';

interface ClientLogosProps {
  logos: ClientLogo[];
}

export const ClientLogos: React.FC<ClientLogosProps> = ({ logos }) => {
  const sortedLogos = [...logos].sort((a, b) => a.sort_order - b.sort_order);

  return (
    <section className="py-12 bg-white border-y border-gray-200/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-black uppercase tracking-widest text-[#F4622C] mb-8 font-syne">
          ★ Trusted By Industry Leaders & Global Brands ★
        </p>

        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-80 hover:opacity-100 transition-all duration-300">
          {sortedLogos.map((client) => (
            <div
              key={client.id}
              className="flex items-center justify-center h-12 px-4 py-2 hover:scale-105 transition-transform"
            >
              {client.logo_url && (client.logo_url.startsWith('http') || client.logo_url.startsWith('/')) ? (
                <img
                  src={client.logo_url}
                  alt={client.name}
                  className="h-8 md:h-10 w-auto object-contain max-w-[140px] grayscale hover:grayscale-0 transition-all"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const target = e.currentTarget as HTMLElement;
                    target.style.display = 'none';
                    if (target.nextElementSibling) {
                      (target.nextElementSibling as HTMLElement).style.display = 'block';
                    }
                  }}
                />
              ) : null}
              <span
                style={{
                  display: client.logo_url && (client.logo_url.startsWith('http') || client.logo_url.startsWith('/')) ? 'none' : 'block',
                }}
                className="text-xl md:text-2xl font-black text-[#111111] tracking-tighter uppercase font-syne"
              >
                {client.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
