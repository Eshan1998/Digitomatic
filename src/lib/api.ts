import { DBStore, SiteSettings, HeroContent, ClientLogo, Feature, FeaturedProject, PortfolioProject, Testimonial, Profile } from '../types';
import { supabase, isSupabaseConfigured } from './supabaseClient';

const API_BASE = '/api';

export const api = {
  // Fetch complete database state
  async getContent(): Promise<DBStore> {
    try {
      if (isSupabaseConfigured() && supabase) {
        // Attempt to fetch from Supabase tables
        const [
          { data: settings },
          { data: hero },
          { data: logos },
          { data: feats },
          { data: proj },
          { data: port },
          { data: tests },
        ] = await Promise.all([
          supabase.from('site_settings').select('*').single(),
          supabase.from('hero_content').select('*').single(),
          supabase.from('client_logos').select('*').order('sort_order', { ascending: true }),
          supabase.from('features').select('*').order('sort_order', { ascending: true }),
          supabase.from('featured_project').select('*').single(),
          supabase.from('portfolio_projects').select('*').order('sort_order', { ascending: true }),
          supabase.from('testimonials').select('*'),
        ]);

        if (settings || hero || logos) {
          return {
            site_settings: settings || (await this.fetchServerApi('/content')).site_settings,
            hero_content: hero || (await this.fetchServerApi('/content')).hero_content,
            client_logos: logos || [],
            features: feats || [],
            featured_project: proj || (await this.fetchServerApi('/content')).featured_project,
            portfolio_projects: port || [],
            testimonials: tests || [],
            media_assets: [],
          };
        }
      }
    } catch (e) {
      console.warn('Supabase fetch failed, falling back to server API:', e);
    }

    return this.fetchServerApi('/content');
  },

  async fetchServerApi(endpoint: string, options?: RequestInit) {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
      },
      ...options,
    });
    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`API Error [${res.status}]: ${errorText}`);
    }
    return res.json();
  },

  // Auth
  async login(email: string, password: string): Promise<{ success: boolean; user?: Profile; token?: string; message?: string }> {
    if (isSupabaseConfigured() && supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (!error && data.user) {
        return {
          success: true,
          user: {
            id: data.user.id,
            email: data.user.email || email,
            is_admin: true,
            name: 'Digitomatic Admin',
          },
          token: data.session?.access_token,
        };
      }
    }

    return this.fetchServerApi('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  // Update Settings
  async updateSettings(settings: Partial<SiteSettings>): Promise<SiteSettings> {
    if (isSupabaseConfigured() && supabase) {
      const { data, error } = await supabase.from('site_settings').upsert(settings).select().single();
      if (!error && data) return data;
    }
    const res = await this.fetchServerApi('/site-settings', {
      method: 'PUT',
      body: JSON.stringify(settings),
    });
    return res.data;
  },

  // Update Hero
  async updateHero(hero: Partial<HeroContent>): Promise<HeroContent> {
    if (isSupabaseConfigured() && supabase) {
      const { data, error } = await supabase.from('hero_content').upsert(hero).select().single();
      if (!error && data) return data;
    }
    const res = await this.fetchServerApi('/hero', {
      method: 'PUT',
      body: JSON.stringify(hero),
    });
    return res.data;
  },

  // Client Logos
  async addClientLogo(logo: Partial<ClientLogo>): Promise<ClientLogo> {
    if (isSupabaseConfigured() && supabase) {
      const { data, error } = await supabase.from('client_logos').insert(logo).select().single();
      if (!error && data) return data;
    }
    const res = await this.fetchServerApi('/client-logos', {
      method: 'POST',
      body: JSON.stringify(logo),
    });
    return res.data;
  },

  async updateClientLogo(id: string, logo: Partial<ClientLogo>): Promise<ClientLogo> {
    if (isSupabaseConfigured() && supabase) {
      const { data, error } = await supabase.from('client_logos').update(logo).eq('id', id).select().single();
      if (!error && data) return data;
    }
    const res = await this.fetchServerApi(`/client-logos/${id}`, {
      method: 'PUT',
      body: JSON.stringify(logo),
    });
    return res.data;
  },

  async deleteClientLogo(id: string): Promise<void> {
    if (isSupabaseConfigured() && supabase) {
      await supabase.from('client_logos').delete().eq('id', id);
    }
    await this.fetchServerApi(`/client-logos/${id}`, { method: 'DELETE' });
  },

  async reorderClientLogos(orderedIds: string[]): Promise<void> {
    await this.fetchServerApi('/client-logos/reorder', {
      method: 'PUT',
      body: JSON.stringify({ orderedIds }),
    });
  },

  // Features
  async addFeature(feature: Partial<Feature>): Promise<Feature> {
    if (isSupabaseConfigured() && supabase) {
      const { data, error } = await supabase.from('features').insert(feature).select().single();
      if (!error && data) return data;
    }
    const res = await this.fetchServerApi('/features', {
      method: 'POST',
      body: JSON.stringify(feature),
    });
    return res.data;
  },

  async updateFeature(id: string, feature: Partial<Feature>): Promise<Feature> {
    if (isSupabaseConfigured() && supabase) {
      const { data, error } = await supabase.from('features').update(feature).eq('id', id).select().single();
      if (!error && data) return data;
    }
    const res = await this.fetchServerApi(`/features/${id}`, {
      method: 'PUT',
      body: JSON.stringify(feature),
    });
    return res.data;
  },

  async deleteFeature(id: string): Promise<void> {
    if (isSupabaseConfigured() && supabase) {
      await supabase.from('features').delete().eq('id', id);
    }
    await this.fetchServerApi(`/features/${id}`, { method: 'DELETE' });
  },

  async reorderFeatures(orderedIds: string[]): Promise<void> {
    await this.fetchServerApi('/features/reorder', {
      method: 'PUT',
      body: JSON.stringify({ orderedIds }),
    });
  },

  // Featured Project
  async updateFeaturedProject(project: Partial<FeaturedProject>): Promise<FeaturedProject> {
    if (isSupabaseConfigured() && supabase) {
      const { data, error } = await supabase.from('featured_project').upsert(project).select().single();
      if (!error && data) return data;
    }
    const res = await this.fetchServerApi('/featured-project', {
      method: 'PUT',
      body: JSON.stringify(project),
    });
    return res.data;
  },

  // Portfolio
  async addPortfolioProject(project: Partial<PortfolioProject>): Promise<PortfolioProject> {
    if (isSupabaseConfigured() && supabase) {
      const { data, error } = await supabase.from('portfolio_projects').insert(project).select().single();
      if (!error && data) return data;
    }
    const res = await this.fetchServerApi('/portfolio-projects', {
      method: 'POST',
      body: JSON.stringify(project),
    });
    return res.data;
  },

  async updatePortfolioProject(id: string, project: Partial<PortfolioProject>): Promise<PortfolioProject> {
    if (isSupabaseConfigured() && supabase) {
      const { data, error } = await supabase.from('portfolio_projects').update(project).eq('id', id).select().single();
      if (!error && data) return data;
    }
    const res = await this.fetchServerApi(`/portfolio-projects/${id}`, {
      method: 'PUT',
      body: JSON.stringify(project),
    });
    return res.data;
  },

  async deletePortfolioProject(id: string): Promise<void> {
    if (isSupabaseConfigured() && supabase) {
      await supabase.from('portfolio_projects').delete().eq('id', id);
    }
    await this.fetchServerApi(`/portfolio-projects/${id}`, { method: 'DELETE' });
  },

  async reorderPortfolioProjects(orderedIds: string[]): Promise<void> {
    await this.fetchServerApi('/portfolio-projects/reorder', {
      method: 'PUT',
      body: JSON.stringify({ orderedIds }),
    });
  },

  // Testimonials
  async addTestimonial(testimonial: Partial<Testimonial>): Promise<Testimonial> {
    if (isSupabaseConfigured() && supabase) {
      const { data, error } = await supabase.from('testimonials').insert(testimonial).select().single();
      if (!error && data) return data;
    }
    const res = await this.fetchServerApi('/testimonials', {
      method: 'POST',
      body: JSON.stringify(testimonial),
    });
    return res.data;
  },

  async updateTestimonial(id: string, testimonial: Partial<Testimonial>): Promise<Testimonial> {
    if (isSupabaseConfigured() && supabase) {
      const { data, error } = await supabase.from('testimonials').update(testimonial).eq('id', id).select().single();
      if (!error && data) return data;
    }
    const res = await this.fetchServerApi(`/testimonials/${id}`, {
      method: 'PUT',
      body: JSON.stringify(testimonial),
    });
    return res.data;
  },

  async deleteTestimonial(id: string): Promise<void> {
    if (isSupabaseConfigured() && supabase) {
      await supabase.from('testimonials').delete().eq('id', id);
    }
    await this.fetchServerApi(`/testimonials/${id}`, { method: 'DELETE' });
  },

  // Image Media Upload
  async uploadImage(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const base64Data = reader.result as string;
          const res = await fetch(`${API_BASE}/upload`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              fileName: file.name,
              base64Data,
            }),
          });
          const json = await res.json();
          if (json.success && json.url) {
            resolve(json.url);
          } else {
            reject(new Error(json.error || 'Upload failed'));
          }
        } catch (err) {
          reject(err);
        }
      };
      reader.onerror = (err) => reject(err);
      reader.readAsDataURL(file);
    });
  },

  // Reset database to seed
  async resetToSeed(): Promise<void> {
    await this.fetchServerApi('/reset', { method: 'POST' });
  },
};
