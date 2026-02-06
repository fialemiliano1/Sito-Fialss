import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from 'sonner';

export type ProjectStatus = 'in_attesa' | 'in_corso' | 'completato' | 'annullato';

export interface ClientProject {
  id: string;
  clientName: string;
  videoTitle: string;
  gameType: string;
  startDate: string;
  deliveryDate: string;
  status: ProjectStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface VideoTag {
  type: 'best' | 'top' | 'game' | 'custom';
  label: string;
}

export interface CarouselVideo {
  id: string;
  title: string;
  description: string;
  youtubeId: string;
  tags: VideoTag[];
  order: number;
}

export interface EditableContent {
  hero: {
    subtitle: string;
    description: string;
    stats: { label: string; value: string; suffix?: string }[];
  };
  about: {
    title: string;
    paragraphs: string[];
    quote: string;
  };
  features: { icon: string; title: string; description: string }[];
  skills: {
    title: string;
    description: string;
    additionalSkills: string[];
  };
  services: { icon: string; title: string; description: string }[];
}

interface AdminContextType {
  isAuthenticated: boolean;
  user: { name: string; email: string; picture?: string } | null;
  isAvailable: boolean;
  clientProjects: ClientProject[];
  carouselVideos: CarouselVideo[];
  savedTags: VideoTag[];
  editableContent: EditableContent;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  updateCredentials: (currentPassword: string, newEmail: string, newPassword: string) => boolean;
  setAvailability: (available: boolean) => void;
  addClientProject: (project: Omit<ClientProject, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateClientProject: (id: string, updates: Partial<ClientProject>) => void;
  deleteClientProject: (id: string) => void;
  addCarouselVideo: (video: Omit<CarouselVideo, 'id'>) => void;
  updateCarouselVideo: (id: string, updates: Partial<CarouselVideo>) => void;
  deleteCarouselVideo: (id: string) => void;
  addSavedTag: (tag: VideoTag) => void;
  deleteSavedTag: (label: string) => void;
  updateEditableContent: (updates: Partial<EditableContent>) => void;
  updateHeroStats: (stats: EditableContent['hero']['stats']) => void;
  updateFeatures: (features: EditableContent['features']) => void;
  updateAbout: (about: EditableContent['about']) => void;
}

const defaultEmail = 'admin@fials.it';
const defaultPassword = 'fials2025';

const defaultClientProjects: ClientProject[] = [];

const defaultCarouselVideos: CarouselVideo[] = [
  {
    id: '1',
    title: 'Rainbow Six Siege - Epic Montage',
    description: 'Il mio lavoro migliore - Montaggio ad alta energia con transizioni cinematografiche',
    youtubeId: 'Bu2mXEsONlk',
    tags: [
      { type: 'best', label: 'Best Work' },
      { type: 'game', label: 'Rainbow Six Siege' },
    ],
    order: 0,
  },
  {
    id: '2',
    title: 'Call of Duty - Cinematic Showcase',
    description: 'Secondo progetto migliore - Stupefacente storytelling visivo',
    youtubeId: 'mqSaro_vF9A',
    tags: [
      { type: 'top', label: 'Top Project' },
      { type: 'game', label: 'Call of Duty' },
    ],
    order: 1,
  },
  {
    id: '3',
    title: 'Lethal Company - Creative Edit',
    description: 'Tecniche di editing innovative ed effetti visivi',
    youtubeId: 'dAvPtAx-5gU',
    tags: [
      { type: 'game', label: 'Lethal Company' },
    ],
    order: 2,
  },
  {
    id: '4',
    title: 'Apex Legends - Dynamic Edit',
    description: 'Editing veloce con flusso impeccabile',
    youtubeId: 'WgAF1F4NJzg',
    tags: [
      { type: 'game', label: 'Apex Legends' },
    ],
    order: 3,
  },
  {
    id: '5',
    title: 'Valorant - Visual Experience',
    description: 'Viaggio visivo immersivo attraverso editing creativo',
    youtubeId: 'w3VRDz_LAQQ',
    tags: [
      { type: 'game', label: 'Valorant' },
    ],
    order: 4,
  },
  {
    id: '6',
    title: 'Fortnite - Portfolio Piece',
    description: 'Showcase di abilita avanzate di editing e creativita',
    youtubeId: 'dAvPtAx-5gU',
    tags: [
      { type: 'game', label: 'Fortnite' },
    ],
    order: 5,
  },
];

const defaultSavedTags: VideoTag[] = [
  { type: 'best', label: 'Best Work' },
  { type: 'top', label: 'Top Project' },
  { type: 'game', label: 'Rainbow Six Siege' },
  { type: 'game', label: 'Call of Duty' },
  { type: 'game', label: 'Lethal Company' },
  { type: 'game', label: 'Apex Legends' },
  { type: 'game', label: 'Valorant' },
  { type: 'game', label: 'Fortnite' },
  { type: 'game', label: 'CS2' },
  { type: 'game', label: 'League of Legends' },
  { type: 'custom', label: 'Video Parlato' },
  { type: 'custom', label: 'Pubblicita' },
  { type: 'custom', label: 'Motion Graphics' },
];

const defaultEditableContent: EditableContent = {
  hero: {
    subtitle: 'Video Editor & Motion Designer',
    description: 'Creo storie visive che catturano e ispirano. Specializzato in montaggi cinematografici, motion graphics e color grading che danno vita alla tua visione.',
    stats: [
      { label: 'Anni di Esperienza', value: '2', suffix: '+' },
      { label: 'Progetti Completati', value: '50', suffix: '+' },
      { label: 'Clienti Soddisfatti', value: '30', suffix: '+' },
    ],
  },
  about: {
    title: 'Conosci Emiliano Fialdini',
    paragraphs: [
      'Ciao! Sono Emiliano, conosciuto come Fials nella community di editing. Da 2-3 anni sono immerso nel mondo del video editing, trasformando footage ordinario in esperienze visive straordinarie.',
      'La mia passione sta nel creare contenuti che non solo sembrano stupefacenti ma raccontano anche una storia coinvolgente. Che si tratti di un montaggio gaming ad alta energia, un video di viaggio cinematografico o un pezzo professionale per brand, porto lo stesso livello di dedizione e creativita in ogni progetto.',
      'Credo che un grande editing sia invisibile – dovrebbe sembrare naturale e migliorare l esperienza dello spettatore senza attirare l attenzione su se stesso. Creiamo qualcosa di straordinario insieme!',
    ],
    quote: 'Ogni frame è un opportunita per raccontare una storia migliore.',
  },
  features: [
    {
      icon: 'Film',
      title: 'Montaggio Cinematografico',
      description: 'Trasformo footage grezzo in narrazioni coinvolgenti con tagli precisi e transizioni fluide.',
    },
    {
      icon: 'Sparkles',
      title: 'Motion Graphics',
      description: 'Creo stupefacenti effetti visivi e animazioni che elevano il tuo contenuto al livello successivo.',
    },
    {
      icon: 'Target',
      title: 'Color Grading',
      description: 'Correzione e grading del colore professionale per ottenere l umore e l estetica perfetti.',
    },
  ],
  skills: {
    title: 'Il mio Toolbox',
    description: 'Lavoro con software standard del settore per fornire risultati professionali che soddisfano i piu alti standard di qualita.',
    additionalSkills: [
      'Tagli & Transizioni',
      'Correzione Colore',
      'Mixing Audio',
      'Effetti Visivi',
      'Motion Tracking',
      'Keying & Compositing',
      'Animazione 3D',
      'Scripting',
      'Storytelling',
      'Ritmo & Pacing',
    ],
  },
  services: [
    {
      icon: 'Video',
      title: 'Video Editing',
      description: 'Tagli professionali, transizioni e ritmo per qualsiasi tipo di contenuto.',
    },
    {
      icon: 'Zap',
      title: 'Motion Graphics',
      description: 'Animazioni di testo dinamiche, reveal di logo ed effetti visivi.',
    },
    {
      icon: 'Palette',
      title: 'Color Grading',
      description: 'Correzione del colore cinematografica per impostare l umore perfetto.',
    },
    {
      icon: 'Wrench',
      title: 'Sound Design',
      description: 'Miglioramento audio, mixing e sincronizzazione.',
    },
  ],
};

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string; picture?: string } | null>(null);
  const [isAvailable, setIsAvailable] = useState(true);
  const [clientProjects, setClientProjects] = useState<ClientProject[]>(defaultClientProjects);
  const [carouselVideos, setCarouselVideos] = useState<CarouselVideo[]>(defaultCarouselVideos);
  const [savedTags, setSavedTags] = useState<VideoTag[]>(defaultSavedTags);
  const [editableContent, setEditableContent] = useState<EditableContent>(defaultEditableContent);
  const [credentials, setCredentials] = useState({ email: defaultEmail, password: defaultPassword });

  useEffect(() => {
    const savedAuth = localStorage.getItem('fials_admin_auth');
    const savedUser = localStorage.getItem('fials_admin_user');
    const savedAvailability = localStorage.getItem('fials_availability');
    const savedProjects = localStorage.getItem('fials_client_projects');
    const savedVideos = localStorage.getItem('fials_carousel_videos');
    const savedTagsData = localStorage.getItem('fials_saved_tags');
    const savedCreds = localStorage.getItem('fials_credentials');
    const savedContent = localStorage.getItem('fials_editable_content');
    
    if (savedAuth === 'true' && savedUser) {
      setIsAuthenticated(true);
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error('Error parsing user:', e);
      }
    }
    if (savedAvailability !== null) {
      setIsAvailable(savedAvailability === 'true');
    }
    if (savedProjects) {
      try {
        setClientProjects(JSON.parse(savedProjects));
      } catch (e) {
        console.error('Error parsing projects:', e);
      }
    }
    if (savedVideos) {
      try {
        setCarouselVideos(JSON.parse(savedVideos));
      } catch (e) {
        console.error('Error parsing videos:', e);
      }
    }
    if (savedTagsData) {
      try {
        setSavedTags(JSON.parse(savedTagsData));
      } catch (e) {
        console.error('Error parsing tags:', e);
      }
    }
    if (savedCreds) {
      try {
        setCredentials(JSON.parse(savedCreds));
      } catch (e) {
        console.error('Error parsing credentials:', e);
      }
    }
    if (savedContent) {
      try {
        setEditableContent(JSON.parse(savedContent));
      } catch (e) {
        console.error('Error parsing content:', e);
      }
    }
  }, []);

  const login = (email: string, password: string): boolean => {
    if (email === credentials.email && password === credentials.password) {
      const userData = { name: 'Admin', email: email };
      setIsAuthenticated(true);
      setUser(userData);
      localStorage.setItem('fials_admin_auth', 'true');
      localStorage.setItem('fials_admin_user', JSON.stringify(userData));
      toast.success('Accesso effettuato!');
      return true;
    }
    toast.error('Email o password errati!');
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('fials_admin_auth');
    localStorage.removeItem('fials_admin_user');
    toast.success('Logout effettuato');
  };

  const updateCredentials = (currentPassword: string, newEmail: string, newPassword: string): boolean => {
    if (currentPassword !== credentials.password) {
      toast.error('Password attuale errata!');
      return false;
    }
    const newCreds = { email: newEmail || credentials.email, password: newPassword || credentials.password };
    setCredentials(newCreds);
    localStorage.setItem('fials_credentials', JSON.stringify(newCreds));
    if (user) {
      const updatedUser = { ...user, email: newEmail || user.email };
      setUser(updatedUser);
      localStorage.setItem('fials_admin_user', JSON.stringify(updatedUser));
    }
    toast.success('Credenziali aggiornate!');
    return true;
  };

  const setAvailability = (available: boolean) => {
    setIsAvailable(available);
    localStorage.setItem('fials_availability', String(available));
  };

  const addClientProject = (project: Omit<ClientProject, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newProject: ClientProject = {
      ...project,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const updated = [...clientProjects, newProject];
    setClientProjects(updated);
    localStorage.setItem('fials_client_projects', JSON.stringify(updated));
    toast.success('Progetto cliente aggiunto!');
  };

  const updateClientProject = (id: string, updates: Partial<ClientProject>) => {
    const updated = clientProjects.map(p => 
      p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
    );
    setClientProjects(updated);
    localStorage.setItem('fials_client_projects', JSON.stringify(updated));
    toast.success('Progetto aggiornato!');
  };

  const deleteClientProject = (id: string) => {
    const updated = clientProjects.filter(p => p.id !== id);
    setClientProjects(updated);
    localStorage.setItem('fials_client_projects', JSON.stringify(updated));
    toast.success('Progetto eliminato');
  };

  const addCarouselVideo = (video: Omit<CarouselVideo, 'id'>) => {
    const newVideo: CarouselVideo = {
      ...video,
      id: Date.now().toString(),
    };
    const updated = [...carouselVideos, newVideo].sort((a, b) => a.order - b.order);
    setCarouselVideos(updated);
    localStorage.setItem('fials_carousel_videos', JSON.stringify(updated));
    toast.success('Video aggiunto al carosello!');
  };

  const updateCarouselVideo = (id: string, updates: Partial<CarouselVideo>) => {
    const updated = carouselVideos.map(v => 
      v.id === id ? { ...v, ...updates } : v
    ).sort((a, b) => a.order - b.order);
    setCarouselVideos(updated);
    localStorage.setItem('fials_carousel_videos', JSON.stringify(updated));
    toast.success('Video aggiornato!');
  };

  const deleteCarouselVideo = (id: string) => {
    const updated = carouselVideos.filter(v => v.id !== id);
    setCarouselVideos(updated);
    localStorage.setItem('fials_carousel_videos', JSON.stringify(updated));
    toast.success('Video eliminato');
  };

  const addSavedTag = (tag: VideoTag) => {
    if (!savedTags.find(t => t.label === tag.label)) {
      const updated = [...savedTags, tag];
      setSavedTags(updated);
      localStorage.setItem('fials_saved_tags', JSON.stringify(updated));
    }
  };

  const deleteSavedTag = (label: string) => {
    const updated = savedTags.filter(t => t.label !== label);
    setSavedTags(updated);
    localStorage.setItem('fials_saved_tags', JSON.stringify(updated));
  };

  const updateEditableContent = (updates: Partial<EditableContent>) => {
    const updated = { ...editableContent, ...updates };
    setEditableContent(updated);
    localStorage.setItem('fials_editable_content', JSON.stringify(updated));
    toast.success('Contenuto aggiornato!');
  };

  const updateHeroStats = (stats: EditableContent['hero']['stats']) => {
    updateEditableContent({ hero: { ...editableContent.hero, stats } });
  };

  const updateFeatures = (features: EditableContent['features']) => {
    updateEditableContent({ features });
  };

  const updateAbout = (about: EditableContent['about']) => {
    updateEditableContent({ about });
  };

  return (
    <AdminContext.Provider value={{
      isAuthenticated,
      user,
      isAvailable,
      clientProjects,
      carouselVideos,
      savedTags,
      editableContent,
      login,
      logout,
      updateCredentials,
      setAvailability,
      addClientProject,
      updateClientProject,
      deleteClientProject,
      addCarouselVideo,
      updateCarouselVideo,
      deleteCarouselVideo,
      addSavedTag,
      deleteSavedTag,
      updateEditableContent,
      updateHeroStats,
      updateFeatures,
      updateAbout,
    }}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};
