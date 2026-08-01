import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { initialDBStore } from './src/data/initialData.js';
import { DBStore } from './src/types/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, 'data');
const STORE_PATH = path.join(DATA_DIR, 'store.json');
const UPLOADS_DIR = path.join(__dirname, 'public', 'uploads');

// Ensure directories exist
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// Load or initialize persistent JSON store
function loadStore(): DBStore {
  try {
    if (fs.existsSync(STORE_PATH)) {
      const data = fs.readFileSync(STORE_PATH, 'utf-8');
      const parsed = JSON.parse(data);
      // Merge with initial data structure if any keys missing
      return {
        ...initialDBStore,
        ...parsed,
        site_settings: { ...initialDBStore.site_settings, ...(parsed.site_settings || {}) },
        hero_content: { ...initialDBStore.hero_content, ...(parsed.hero_content || {}) },
        featured_project: { ...initialDBStore.featured_project, ...(parsed.featured_project || {}) },
      };
    }
  } catch (err) {
    console.error('Error loading store.json, reinitializing from seed:', err);
  }
  // Save seed if no file exists
  saveStore(initialDBStore);
  return initialDBStore;
}

function saveStore(data: DBStore) {
  try {
    fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving store.json:', err);
  }
}

let store = loadStore();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // JSON Body Parser with enlarged limit for image uploads
  app.use(express.json({ limit: '20mb' }));
  app.use(express.urlencoded({ extended: true, limit: '20mb' }));

  // Serve static files from public/uploads
  app.use('/uploads', express.static(UPLOADS_DIR));

  // --- API ROUTES ---

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // Get full DB store
  app.get('/api/content', (req, res) => {
    res.json(store);
  });

  // Auth endpoint for Admin login
  app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;
    // Admin credential verification
    if (
      (email === 'digitomatic2020@gmail.com' || email === 'admin@digitomatic.com' || email === 'admin') &&
      (password === 'digitomatic2020' || password === 'admin123' || password === 'admin')
    ) {
      return res.json({
        success: true,
        user: {
          id: 'admin-user-1',
          email: 'digitomatic2020@gmail.com',
          name: 'Digitomatic Admin',
          is_admin: true,
        },
        token: 'fake-admin-jwt-token-digitomatic-2026',
      });
    }
    return res.status(401).json({ success: false, message: 'Invalid admin credentials' });
  });

  // Update Site Settings
  app.put('/api/site-settings', (req, res) => {
    store.site_settings = { ...store.site_settings, ...req.body };
    saveStore(store);
    res.json({ success: true, data: store.site_settings });
  });

  // Update Hero Content
  app.put('/api/hero', (req, res) => {
    store.hero_content = { ...store.hero_content, ...req.body };
    saveStore(store);
    res.json({ success: true, data: store.hero_content });
  });

  // Client Logos CRUD
  app.get('/api/client-logos', (req, res) => {
    res.json(store.client_logos);
  });

  app.post('/api/client-logos', (req, res) => {
    const newLogo = {
      id: `logo-${Date.now()}`,
      name: req.body.name || 'New Client',
      logo_url: req.body.logo_url || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200',
      sort_order: store.client_logos.length + 1,
    };
    store.client_logos.push(newLogo);
    saveStore(store);
    res.json({ success: true, data: newLogo });
  });

  app.put('/api/client-logos/reorder', (req, res) => {
    if (Array.isArray(req.body.orderedIds)) {
      const idMap = new Map<string, number>(req.body.orderedIds.map((id: string, idx: number) => [id, idx + 1]));
      store.client_logos.forEach((item) => {
        const ord = idMap.get(item.id);
        if (ord !== undefined) {
          item.sort_order = ord;
        }
      });
      store.client_logos.sort((a, b) => a.sort_order - b.sort_order);
      saveStore(store);
    }
    res.json({ success: true, data: store.client_logos });
  });

  app.put('/api/client-logos/:id', (req, res) => {
    const idx = store.client_logos.findIndex((l) => l.id === req.params.id);
    if (idx !== -1) {
      store.client_logos[idx] = { ...store.client_logos[idx], ...req.body };
      saveStore(store);
      return res.json({ success: true, data: store.client_logos[idx] });
    }
    res.status(404).json({ error: 'Logo not found' });
  });

  app.delete('/api/client-logos/:id', (req, res) => {
    store.client_logos = store.client_logos.filter((l) => l.id !== req.params.id);
    saveStore(store);
    res.json({ success: true });
  });

  // Features CRUD
  app.get('/api/features', (req, res) => {
    res.json(store.features);
  });

  app.post('/api/features', (req, res) => {
    const newFeature = {
      id: `feat-${Date.now()}`,
      icon: req.body.icon || 'Sparkles',
      accent_color: req.body.accent_color || 'orange',
      title: req.body.title || 'New Advantage',
      description: req.body.description || 'Feature description details here.',
      sort_order: store.features.length + 1,
    };
    store.features.push(newFeature);
    saveStore(store);
    res.json({ success: true, data: newFeature });
  });

  app.put('/api/features/reorder', (req, res) => {
    if (Array.isArray(req.body.orderedIds)) {
      const idMap = new Map<string, number>(req.body.orderedIds.map((id: string, idx: number) => [id, idx + 1]));
      store.features.forEach((item) => {
        const ord = idMap.get(item.id);
        if (ord !== undefined) {
          item.sort_order = ord;
        }
      });
      store.features.sort((a, b) => a.sort_order - b.sort_order);
      saveStore(store);
    }
    res.json({ success: true, data: store.features });
  });

  app.put('/api/features/:id', (req, res) => {
    const idx = store.features.findIndex((f) => f.id === req.params.id);
    if (idx !== -1) {
      store.features[idx] = { ...store.features[idx], ...req.body };
      saveStore(store);
      return res.json({ success: true, data: store.features[idx] });
    }
    res.status(404).json({ error: 'Feature not found' });
  });

  app.delete('/api/features/:id', (req, res) => {
    store.features = store.features.filter((f) => f.id !== req.params.id);
    saveStore(store);
    res.json({ success: true });
  });

  // Featured Project Update
  app.put('/api/featured-project', (req, res) => {
    store.featured_project = { ...store.featured_project, ...req.body };
    saveStore(store);
    res.json({ success: true, data: store.featured_project });
  });

  // Portfolio Projects CRUD
  app.get('/api/portfolio-projects', (req, res) => {
    res.json(store.portfolio_projects);
  });

  app.post('/api/portfolio-projects', (req, res) => {
    const newProject = {
      id: `port-${Date.now()}`,
      title: req.body.title || 'Untitled Film',
      category: req.body.category || 'Cinematography',
      year: Number(req.body.year) || new Date().getFullYear(),
      thumbnail_url: req.body.thumbnail_url || 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=800',
      description: req.body.description || 'Project description',
      video_url: req.body.video_url || 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      client_name: req.body.client_name || 'Client Name',
      sort_order: store.portfolio_projects.length + 1,
      featured: req.body.featured ?? true,
    };
    store.portfolio_projects.push(newProject);
    saveStore(store);
    res.json({ success: true, data: newProject });
  });

  app.put('/api/portfolio-projects/reorder', (req, res) => {
    if (Array.isArray(req.body.orderedIds)) {
      const idMap = new Map<string, number>(req.body.orderedIds.map((id: string, idx: number) => [id, idx + 1]));
      store.portfolio_projects.forEach((item) => {
        const ord = idMap.get(item.id);
        if (ord !== undefined) {
          item.sort_order = ord;
        }
      });
      store.portfolio_projects.sort((a, b) => a.sort_order - b.sort_order);
      saveStore(store);
    }
    res.json({ success: true, data: store.portfolio_projects });
  });

  app.put('/api/portfolio-projects/:id', (req, res) => {
    const idx = store.portfolio_projects.findIndex((p) => p.id === req.params.id);
    if (idx !== -1) {
      store.portfolio_projects[idx] = { ...store.portfolio_projects[idx], ...req.body };
      saveStore(store);
      return res.json({ success: true, data: store.portfolio_projects[idx] });
    }
    res.status(404).json({ error: 'Project not found' });
  });

  app.delete('/api/portfolio-projects/:id', (req, res) => {
    store.portfolio_projects = store.portfolio_projects.filter((p) => p.id !== req.params.id);
    saveStore(store);
    res.json({ success: true });
  });

  // Testimonials CRUD
  app.get('/api/testimonials', (req, res) => {
    res.json(store.testimonials);
  });

  app.post('/api/testimonials', (req, res) => {
    const newTestimonial = {
      id: `test-${Date.now()}`,
      client_name: req.body.client_name || 'Anonymous Client',
      role_company: req.body.role_company || 'Executive',
      avatar_url: req.body.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200',
      quote: req.body.quote || 'Great work by Digitomatic!',
      rating: Number(req.body.rating) || 5,
      project_title: req.body.project_title || 'Video Campaign',
    };
    store.testimonials.push(newTestimonial);
    saveStore(store);
    res.json({ success: true, data: newTestimonial });
  });

  app.put('/api/testimonials/:id', (req, res) => {
    const idx = store.testimonials.findIndex((t) => t.id === req.params.id);
    if (idx !== -1) {
      store.testimonials[idx] = { ...store.testimonials[idx], ...req.body };
      saveStore(store);
      return res.json({ success: true, data: store.testimonials[idx] });
    }
    res.status(404).json({ error: 'Testimonial not found' });
  });

  app.delete('/api/testimonials/:id', (req, res) => {
    store.testimonials = store.testimonials.filter((t) => t.id !== req.params.id);
    saveStore(store);
    res.json({ success: true });
  });

  // Image upload handler (base64 image data)
  app.post('/api/upload', (req, res) => {
    try {
      const { fileName, base64Data } = req.body;
      if (!base64Data) {
        return res.status(400).json({ error: 'No image data provided' });
      }

      // Extract base64 format
      const matches = base64Data.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
      let buffer: Buffer;
      let ext = 'jpg';

      if (matches && matches.length === 3) {
        const mime = matches[1];
        if (mime.includes('png')) ext = 'png';
        if (mime.includes('webp')) ext = 'webp';
        if (mime.includes('svg')) ext = 'svg';
        buffer = Buffer.from(matches[2], 'base64');
      } else {
        buffer = Buffer.from(base64Data, 'base64');
      }

      const safeName = `img_${Date.now()}_${Math.random().toString(36).substring(2, 7)}.${ext}`;
      const filePath = path.join(UPLOADS_DIR, safeName);

      fs.writeFileSync(filePath, buffer);
      const publicUrl = `/uploads/${safeName}`;

      if (!store.media_assets.includes(publicUrl)) {
        store.media_assets.unshift(publicUrl);
        saveStore(store);
      }

      res.json({ success: true, url: publicUrl });
    } catch (err: any) {
      console.error('Upload error:', err);
      res.status(500).json({ error: 'Failed to upload image', details: err.message });
    }
  });

  // Reset DB to initial seed
  app.post('/api/reset', (req, res) => {
    store = JSON.parse(JSON.stringify(initialDBStore));
    saveStore(store);
    res.json({ success: true, message: 'Database reset to default seed values' });
  });

  // --- VITE MIDDLEWARE ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🎬 Digitomatic Studio Server running on http://localhost:${PORT}`);
  });
}

startServer();
