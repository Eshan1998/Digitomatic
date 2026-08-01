import React, { useState } from 'react';
import { Database, Copy, Check, X } from 'lucide-react';

interface SqlSchemaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onToast: (msg: string) => void;
}

const SUPABASE_SQL_SCHEMA = `-- Supabase PostgreSQL Schema for Digitomatic Video Studio

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Site-wide settings (singleton row)
create table if not exists site_settings (
  id uuid primary key default gen_random_uuid(),
  studio_name text default 'Digitomatic',
  tagline text default 'Special Video for Your Project',
  logo_url text,
  contact_email text default 'digitomatic2020@gmail.com',
  contact_phone text default '+880 1700-123456',
  address text default 'Level 5, Road 3, Block B, Niketan, Gulshan, Dhaka 1219',
  social_links jsonb default '{"instagram": "https://instagram.com", "vimeo": "https://vimeo.com", "youtube": "https://youtube.com"}'::jsonb
);

-- Hero section
create table if not exists hero_content (
  id uuid primary key default gen_random_uuid(),
  headline text default 'Special Video for Your Project',
  subtext text default 'Digitomatic is a premier video production studio crafting high-impact commercials, brand documentaries, and visual films.',
  image_url text,
  cta_label text default 'Get Started',
  cta_link text default '#contact',
  badge_text text default '★ Award-Winning Studio'
);

-- Client logos
create table if not exists client_logos (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  logo_url text not null,
  sort_order int default 1
);

-- Feature cards
create table if not exists features (
  id uuid primary key default gen_random_uuid(),
  icon text default 'Sparkles',
  accent_color text default 'orange',
  title text not null,
  description text not null,
  sort_order int default 1
);

-- Featured / "coming soon" project section
create table if not exists featured_project (
  id uuid primary key default gen_random_uuid(),
  title text default 'The Art of Motion: Behind the Lens',
  image_url text,
  video_url text,
  timeline jsonb default '[]'::jsonb,
  cta_label text default 'See Details Project',
  cta_link text default '#portfolio'
);

-- Portfolio projects
create table if not exists portfolio_projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text default 'Cinematography',
  year int default 2026,
  thumbnail_url text,
  description text,
  video_url text,
  client_name text,
  sort_order int default 1,
  featured boolean default true
);

-- Testimonials
create table if not exists testimonials (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  role_company text,
  avatar_url text,
  quote text not null,
  rating int default 5,
  project_title text
);

-- Profiles for Admin users
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  is_admin boolean default false,
  email text
);

-- Seed initial site_settings
insert into site_settings (studio_name, tagline, contact_email, address)
values (
  'Digitomatic',
  'Special Video for Your Project',
  'digitomatic2020@gmail.com',
  'Level 5, Road 3, Block B, Niketan, Gulshan, Dhaka 1219'
) on conflict do nothing;

-- Enable Row Level Security (RLS)
alter table site_settings enable row level security;
alter table hero_content enable row level security;
alter table client_logos enable row level security;
alter table features enable row level security;
alter table featured_project enable row level security;
alter table portfolio_projects enable row level security;
alter table testimonials enable row level security;

-- Public READ policies
create policy "Allow public read on site_settings" on site_settings for select using (true);
create policy "Allow public read on hero_content" on hero_content for select using (true);
create policy "Allow public read on client_logos" on client_logos for select using (true);
create policy "Allow public read on features" on features for select using (true);
create policy "Allow public read on featured_project" on featured_project for select using (true);
create policy "Allow public read on portfolio_projects" on portfolio_projects for select using (true);
create policy "Allow public read on testimonials" on testimonials for select using (true);
`;

export const SqlSchemaModal: React.FC<SqlSchemaModalProps> = ({ isOpen, onClose, onToast }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(SUPABASE_SQL_SCHEMA);
    setCopied(true);
    onToast('SQL Migration Schema copied to clipboard!');
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-3xl bg-gray-900 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-gray-800 flex flex-col max-h-[85vh]">
        <div className="flex items-center justify-between pb-4 border-b border-gray-800">
          <div className="flex items-center gap-2.5">
            <Database className="w-5 h-5 text-orange-400" />
            <h3 className="font-extrabold text-lg tracking-tight">Supabase SQL Migration Script</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-gray-400 my-4 leading-relaxed">
          Copy and paste this SQL script directly into your Supabase Dashboard SQL Editor to instantiate all database tables, columns, RLS security policies, and initial seed records.
        </p>

        <div className="flex-1 bg-black/90 p-4 rounded-2xl border border-gray-800 overflow-y-auto font-mono text-xs text-green-400 space-y-1 my-2">
          <pre className="whitespace-pre-wrap">{SUPABASE_SQL_SCHEMA}</pre>
        </div>

        <div className="pt-4 flex items-center justify-between border-t border-gray-800">
          <span className="text-xs text-gray-400">Target DB: Supabase Postgres 15+</span>
          <button
            onClick={handleCopy}
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow flex items-center gap-1.5 transition-colors"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied to Clipboard!' : 'Copy SQL Script'}
          </button>
        </div>
      </div>
    </div>
  );
};
