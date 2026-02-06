import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LogOut, Plus, Trash2, Save, X, User, Briefcase, 
  CheckCircle, Clock, AlertCircle, XCircle, Edit2, 
  ChevronDown, ChevronUp, Play, Calendar, Gamepad2,
  Film, Megaphone, Mic, Palette, Lock, Mail, Settings,
  Youtube, Tag, Layout, Type, BarChart3
} from 'lucide-react';
import { useAdmin, type ProjectStatus, type VideoTag } from '../contexts/AdminContext';
import { toast } from 'sonner';

const statusConfig: Record<ProjectStatus, { label: string; icon: typeof CheckCircle; color: string; bg: string }> = {
  in_attesa: { label: 'In attesa', icon: Clock, color: 'text-blue-400', bg: 'bg-blue-500/20' },
  in_corso: { label: 'In corso', icon: AlertCircle, color: 'text-amber-400', bg: 'bg-amber-500/20' },
  completato: { label: 'Completato', icon: CheckCircle, color: 'text-green-400', bg: 'bg-green-500/20' },
  annullato: { label: 'Annullato', icon: XCircle, color: 'text-red-400', bg: 'bg-red-500/20' },
};

const gameTypes = [
  { value: 'Rainbow Six Siege', icon: Gamepad2 },
  { value: 'Call of Duty', icon: Gamepad2 },
  { value: 'Lethal Company', icon: Gamepad2 },
  { value: 'Apex Legends', icon: Gamepad2 },
  { value: 'Valorant', icon: Gamepad2 },
  { value: 'Fortnite', icon: Gamepad2 },
  { value: 'League of Legends', icon: Gamepad2 },
  { value: 'CS2', icon: Gamepad2 },
  { value: 'Video Parlato', icon: Mic },
  { value: 'Pubblicita', icon: Megaphone },
  { value: 'Montaggio Generico', icon: Film },
  { value: 'Motion Graphics', icon: Palette },
];

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { 
    user, 
    isAuthenticated, 
    isAvailable, 
    clientProjects, 
    carouselVideos,
    savedTags,
    editableContent,
    logout, 
    setAvailability,
    updateCredentials,
    addClientProject,
    updateClientProject,
    deleteClientProject,
    addCarouselVideo,
    updateCarouselVideo,
    deleteCarouselVideo,
    addSavedTag,
    deleteSavedTag,
    updateHeroStats,
    updateAbout,
    updateFeatures,
  } = useAdmin();

  const [activeTab, setActiveTab] = useState<'projects' | 'videos' | 'content' | 'settings'>('projects');
  const [showAddProject, setShowAddProject] = useState(false);
  const [showAddVideo, setShowAddVideo] = useState(false);
  const [editingVideo, setEditingVideo] = useState<typeof carouselVideos[0] | null>(null);
  const [expandedProject, setExpandedProject] = useState<string | null>(null);
  const [showTagManager, setShowTagManager] = useState(false);
  const [editingStats, setEditingStats] = useState(false);
  const [editingAbout, setEditingAbout] = useState(false);
  const [editingFeatures, setEditingFeatures] = useState(false);

  // Credentials form
  const [credForm, setCredForm] = useState({
    currentPassword: '',
    newEmail: '',
    newPassword: '',
    confirmPassword: '',
  });

  // Stats form
  const [statsForm, setStatsForm] = useState(editableContent.hero.stats);

  // About form
  const [aboutForm, setAboutForm] = useState(editableContent.about);

  // Features form
  const [featuresForm, setFeaturesForm] = useState(editableContent.features);

  const [newProject, setNewProject] = useState({
    clientName: '',
    videoTitle: '',
    gameType: 'Montaggio Generico',
    startDate: '',
    deliveryDate: '',
    status: 'in_attesa' as ProjectStatus,
    notes: '',
  });

  const [newVideo, setNewVideo] = useState({
    title: '',
    description: '',
    youtubeId: '',
    tags: [] as VideoTag[],
    order: carouselVideos.length,
  });

  const [newTag, setNewTag] = useState({ type: 'game' as VideoTag['type'], label: '' });
  const [selectedTag, setSelectedTag] = useState('');

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleUpdateCredentials = (e: React.FormEvent) => {
    e.preventDefault();
    if (credForm.newPassword && credForm.newPassword !== credForm.confirmPassword) {
      toast.error('Le password non coincidono!');
      return;
    }
    if (updateCredentials(credForm.currentPassword, credForm.newEmail, credForm.newPassword)) {
      setCredForm({ currentPassword: '', newEmail: '', newPassword: '', confirmPassword: '' });
    }
  };

  const handleSaveStats = () => {
    updateHeroStats(statsForm);
    setEditingStats(false);
  };

  const handleSaveAbout = () => {
    updateAbout(aboutForm);
    setEditingAbout(false);
  };

  const handleSaveFeatures = () => {
    updateFeatures(featuresForm);
    setEditingFeatures(false);
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    addClientProject(newProject);
    setNewProject({
      clientName: '',
      videoTitle: '',
      gameType: 'Montaggio Generico',
      startDate: '',
      deliveryDate: '',
      status: 'in_attesa',
      notes: '',
    });
    setShowAddProject(false);
  };

  const handleAddVideo = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingVideo) {
      updateCarouselVideo(editingVideo.id, { ...newVideo });
      setEditingVideo(null);
    } else {
      addCarouselVideo(newVideo);
    }
    setNewVideo({
      title: '',
      description: '',
      youtubeId: '',
      tags: [],
      order: carouselVideos.length,
    });
    setShowAddVideo(false);
  };

  const startEditVideo = (video: typeof carouselVideos[0]) => {
    setEditingVideo(video);
    setNewVideo({
      title: video.title,
      description: video.description,
      youtubeId: video.youtubeId,
      tags: [...video.tags],
      order: video.order,
    });
    setShowAddVideo(true);
  };

  const addTagToVideo = () => {
    if (selectedTag) {
      const tag = savedTags.find(t => t.label === selectedTag);
      if (tag && !newVideo.tags.find(t => t.label === tag.label)) {
        setNewVideo({ ...newVideo, tags: [...newVideo.tags, tag] });
      }
      setSelectedTag('');
    }
  };

  const addCustomTag = () => {
    if (newTag.label.trim()) {
      const tag: VideoTag = { ...newTag };
      if (!newVideo.tags.find(t => t.label === tag.label)) {
        setNewVideo({ ...newVideo, tags: [...newVideo.tags, tag] });
      }
      addSavedTag(tag);
      setNewTag({ type: 'game', label: '' });
    }
  };

  const removeTagFromVideo = (index: number) => {
    setNewVideo({ ...newVideo, tags: newVideo.tags.filter((_, i) => i !== index) });
  };

  const getDaysUntilDelivery = (deliveryDate: string) => {
    if (!deliveryDate) return null;
    const days = Math.ceil((new Date(deliveryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    return days;
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Header */}
      <header className="nav-blur sticky top-0 z-50 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/')}
                className="text-xl font-bold animated-fials"
              >
                FIALS
              </button>
              <span className="text-slate-500">/</span>
              <span className="text-slate-300">Admin</span>
            </div>
            <div className="flex items-center gap-4">
              {user?.picture && (
                <img src={user.picture} alt="Profile" className="w-8 h-8 rounded-full" />
              )}
              <span className="text-slate-300 hidden sm:inline">{user?.name}</span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-all"
              >
                <LogOut size={18} />
                <span className="hidden sm:inline">Esci</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-6 overflow-x-auto">
            {[
              { id: 'projects', label: 'Progetti', icon: Briefcase },
              { id: 'videos', label: 'Video', icon: Play },
              { id: 'content', label: 'Contenuti', icon: Layout },
              { id: 'settings', label: 'Impostazioni', icon: Settings },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 py-4 border-b-2 transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-purple-500 text-white'
                    : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                <tab.icon size={18} />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Projects Tab */}
        {activeTab === 'projects' && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-white">Progetti Clienti</h2>
              <button
                onClick={() => setShowAddProject(!showAddProject)}
                className="flex items-center gap-2 px-4 py-2 bg-purple-500/20 text-purple-400 rounded-lg hover:bg-purple-500/30 transition-all"
              >
                {showAddProject ? <X size={18} /> : <Plus size={18} />}
                {showAddProject ? 'Annulla' : 'Nuovo Progetto'}
              </button>
            </div>

            {/* Add Project Form */}
            {showAddProject && (
              <form onSubmit={handleAddProject} className="glass rounded-xl p-6 space-y-4 animate-scale-in">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    value={newProject.clientName}
                    onChange={(e) => setNewProject({ ...newProject, clientName: e.target.value })}
                    placeholder="Nome Cliente *"
                    className="px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/50"
                    required
                  />
                  <input
                    type="text"
                    value={newProject.videoTitle}
                    onChange={(e) => setNewProject({ ...newProject, videoTitle: e.target.value })}
                    placeholder="Titolo Video *"
                    className="px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/50"
                    required
                  />
                </div>

                <select
                  value={newProject.gameType}
                  onChange={(e) => setNewProject({ ...newProject, gameType: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-purple-500/50"
                >
                  {gameTypes.map((type) => (
                    <option key={type.value} value={type.value} className="bg-[#1e1e2e]">
                      {type.value}
                    </option>
                  ))}
                </select>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-slate-400 mb-2">Data Inizio (opzionale)</label>
                    <input
                      type="date"
                      value={newProject.startDate}
                      onChange={(e) => setNewProject({ ...newProject, startDate: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-purple-500/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-400 mb-2">Data Consegna (opzionale)</label>
                    <input
                      type="date"
                      value={newProject.deliveryDate}
                      onChange={(e) => setNewProject({ ...newProject, deliveryDate: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-purple-500/50"
                    />
                  </div>
                </div>

                <select
                  value={newProject.status}
                  onChange={(e) => setNewProject({ ...newProject, status: e.target.value as ProjectStatus })}
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-purple-500/50"
                >
                  <option value="in_attesa" className="bg-[#1e1e2e]">In attesa</option>
                  <option value="in_corso" className="bg-[#1e1e2e]">In corso</option>
                  <option value="completato" className="bg-[#1e1e2e]">Completato</option>
                  <option value="annullato" className="bg-[#1e1e2e]">Annullato</option>
                </select>

                <textarea
                  value={newProject.notes}
                  onChange={(e) => setNewProject({ ...newProject, notes: e.target.value })}
                  placeholder="Note (opzionale)"
                  rows={3}
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/50 resize-none"
                />

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-lg font-semibold text-white"
                >
                  <Save size={18} />
                  Salva Progetto
                </button>
              </form>
            )}

            {/* Projects List */}
            <div className="space-y-4">
              {clientProjects.length === 0 ? (
                <div className="glass rounded-xl p-8 text-center animate-fade-in">
                  <Briefcase className="mx-auto text-slate-500 mb-4" size={48} />
                  <p className="text-slate-400">Nessun progetto registrato</p>
                  <p className="text-slate-500 text-sm mt-2">Clicca "Nuovo Progetto" per aggiungerne uno</p>
                </div>
              ) : (
                clientProjects.map((project, index) => {
                  const status = statusConfig[project.status];
                  const StatusIcon = status.icon;
                  const daysLeft = getDaysUntilDelivery(project.deliveryDate);
                  const isExpanded = expandedProject === project.id;

                  return (
                    <div 
                      key={project.id} 
                      className="glass rounded-xl overflow-hidden animate-slide-up"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <div 
                        className="p-4 flex items-center justify-between cursor-pointer hover:bg-white/5 transition-all"
                        onClick={() => setExpandedProject(isExpanded ? null : project.id)}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 rounded-lg ${status.bg} flex items-center justify-center`}>
                            <StatusIcon className={status.color} size={20} />
                          </div>
                          <div>
                            <p className="text-white font-medium">{project.videoTitle}</p>
                            <p className="text-sm text-slate-400">{project.clientName}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          {daysLeft !== null && project.status !== 'completato' && project.status !== 'annullato' && (
                            <span className={`text-sm ${daysLeft < 0 ? 'text-red-400' : daysLeft <= 3 ? 'text-amber-400' : 'text-green-400'}`}>
                              {daysLeft < 0 ? `${Math.abs(daysLeft)}g ritardo` : `${daysLeft}g rimasti`}
                            </span>
                          )}
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${status.bg} ${status.color}`}>
                            {status.label}
                          </span>
                          {isExpanded ? <ChevronUp size={20} className="text-slate-400" /> : <ChevronDown size={20} className="text-slate-400" />}
                        </div>
                      </div>

                      {isExpanded && (
                        <div className="px-4 pb-4 border-t border-white/5 pt-4 animate-fade-in">
                          <div className="grid sm:grid-cols-2 gap-4 mb-4">
                            <div className="flex items-center gap-2 text-slate-300">
                              <Gamepad2 size={16} className="text-purple-400" />
                              {project.gameType}
                            </div>
                            {project.startDate && (
                              <div className="flex items-center gap-2 text-slate-300">
                                <Calendar size={16} className="text-cyan-400" />
                                Inizio: {new Date(project.startDate).toLocaleDateString('it-IT')}
                              </div>
                            )}
                            {project.deliveryDate && (
                              <div className="flex items-center gap-2 text-slate-300">
                                <Calendar size={16} className="text-cyan-400" />
                                Consegna: {new Date(project.deliveryDate).toLocaleDateString('it-IT')}
                              </div>
                            )}
                          </div>
                          
                          {project.notes && (
                            <p className="text-slate-400 text-sm mb-4">{project.notes}</p>
                          )}

                          <div className="flex gap-2">
                            <select
                              value={project.status}
                              onChange={(e) => updateClientProject(project.id, { status: e.target.value as ProjectStatus })}
                              className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-white"
                            >
                              <option value="in_attesa" className="bg-[#1e1e2e]">In attesa</option>
                              <option value="in_corso" className="bg-[#1e1e2e]">In corso</option>
                              <option value="completato" className="bg-[#1e1e2e]">Completato</option>
                              <option value="annullato" className="bg-[#1e1e2e]">Annullato</option>
                            </select>
                            <button
                              onClick={() => deleteClientProject(project.id)}
                              className="px-3 py-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-all"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* Videos Tab */}
        {activeTab === 'videos' && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <h2 className="text-2xl font-bold text-white">Video Carosello</h2>
                <button
                  onClick={() => setShowTagManager(!showTagManager)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 transition-all text-sm"
                >
                  <Tag size={16} />
                  Gestisci Tag
                </button>
              </div>
              <button
                onClick={() => {
                  setEditingVideo(null);
                  setNewVideo({
                    title: '',
                    description: '',
                    youtubeId: '',
                    tags: [],
                    order: carouselVideos.length,
                  });
                  setShowAddVideo(!showAddVideo);
                }}
                className="flex items-center gap-2 px-4 py-2 bg-purple-500/20 text-purple-400 rounded-lg hover:bg-purple-500/30 transition-all"
              >
                {showAddVideo ? <X size={18} /> : <Plus size={18} />}
                {showAddVideo ? 'Annulla' : editingVideo ? 'Modifica Video' : 'Aggiungi Video'}
              </button>
            </div>

            {/* Tag Manager */}
            {showTagManager && (
              <div className="glass rounded-xl p-6 space-y-4 animate-scale-in">
                <h3 className="text-lg font-semibold text-white">Gestione Tag</h3>
                <div className="flex gap-2">
                  <select
                    value={newTag.type}
                    onChange={(e) => setNewTag({ ...newTag, type: e.target.value as VideoTag['type'] })}
                    className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm"
                  >
                    <option value="best" className="bg-[#1e1e2e]">Best Work</option>
                    <option value="top" className="bg-[#1e1e2e]">Top Project</option>
                    <option value="game" className="bg-[#1e1e2e]">Gioco</option>
                    <option value="custom" className="bg-[#1e1e2e]">Personalizzato</option>
                  </select>
                  <input
                    type="text"
                    value={newTag.label}
                    onChange={(e) => setNewTag({ ...newTag, label: e.target.value })}
                    placeholder="Nome tag"
                    className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (newTag.label.trim()) {
                        addSavedTag(newTag);
                        setNewTag({ type: 'game', label: '' });
                        toast.success('Tag creato!');
                      }
                    }}
                    className="px-4 py-2 bg-cyan-500/20 text-cyan-400 rounded-lg hover:bg-cyan-500/30 transition-all"
                  >
                    <Plus size={18} />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {savedTags.map((tag, idx) => (
                    <span
                      key={tag.label}
                      className={`video-tag animate-fade-in ${
                        tag.type === 'best'
                          ? 'tag-best'
                          : tag.type === 'top'
                          ? 'tag-top'
                          : 'tag-game'
                      }`}
                      style={{ animationDelay: `${idx * 0.03}s` }}
                    >
                      {tag.label}
                      <button
                        onClick={() => deleteSavedTag(tag.label)}
                        className="ml-2 hover:text-white transition-colors"
                      >
                        <X size={12} />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Add/Edit Video Form */}
            {showAddVideo && (
              <form onSubmit={handleAddVideo} className="glass rounded-xl p-6 space-y-4 animate-scale-in">
                <h3 className="text-lg font-semibold text-white">
                  {editingVideo ? 'Modifica Video' : 'Aggiungi Nuovo Video'}
                </h3>
                <input
                  type="text"
                  value={newVideo.title}
                  onChange={(e) => setNewVideo({ ...newVideo, title: e.target.value })}
                  placeholder="Titolo Video *"
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/50"
                  required
                />
                <textarea
                  value={newVideo.description}
                  onChange={(e) => setNewVideo({ ...newVideo, description: e.target.value })}
                  placeholder="Descrizione *"
                  rows={2}
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/50 resize-none"
                  required
                />
                <div className="flex gap-2">
                  <Youtube className="text-red-500 mt-3" size={24} />
                  <input
                    type="text"
                    value={newVideo.youtubeId}
                    onChange={(e) => setNewVideo({ ...newVideo, youtubeId: e.target.value })}
                    placeholder="ID YouTube (es: Bu2mXEsONlk) *"
                    className="flex-1 px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/50"
                    required
                  />
                </div>

                {/* Tags */}
                <div className="space-y-2">
                  <label className="text-sm text-slate-400">Tag</label>
                  <div className="flex gap-2">
                    <select
                      value={selectedTag}
                      onChange={(e) => setSelectedTag(e.target.value)}
                      className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm"
                    >
                      <option value="" className="bg-[#1e1e2e]">Seleziona un tag...</option>
                      {savedTags.map((tag) => (
                        <option key={tag.label} value={tag.label} className="bg-[#1e1e2e]">
                          {tag.label}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={addTagToVideo}
                      className="px-4 py-2 bg-cyan-500/20 text-cyan-400 rounded-lg hover:bg-cyan-500/30 transition-all"
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                  
                  {/* Custom Tag */}
                  <div className="flex gap-2">
                    <select
                      value={newTag.type}
                      onChange={(e) => setNewTag({ ...newTag, type: e.target.value as VideoTag['type'] })}
                      className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm"
                    >
                      <option value="best" className="bg-[#1e1e2e]">Best Work</option>
                      <option value="top" className="bg-[#1e1e2e]">Top Project</option>
                      <option value="game" className="bg-[#1e1e2e]">Gioco</option>
                      <option value="custom" className="bg-[#1e1e2e]">Personalizzato</option>
                    </select>
                    <input
                      type="text"
                      value={newTag.label}
                      onChange={(e) => setNewTag({ ...newTag, label: e.target.value })}
                      placeholder="Oppure crea nuovo tag"
                      className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm"
                    />
                    <button
                      type="button"
                      onClick={addCustomTag}
                      className="px-4 py-2 bg-purple-500/20 text-purple-400 rounded-lg hover:bg-purple-500/30 transition-all"
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                  
                  {/* Tag List */}
                  {newVideo.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {newVideo.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className={`video-tag animate-fade-in ${
                            tag.type === 'best'
                              ? 'tag-best'
                              : tag.type === 'top'
                              ? 'tag-top'
                              : 'tag-game'
                          }`}
                          style={{ animationDelay: `${idx * 0.05}s` }}
                        >
                          {tag.label}
                          <button
                            type="button"
                            onClick={() => removeTagFromVideo(idx)}
                            className="ml-2 hover:text-white transition-colors"
                          >
                            <X size={12} />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-lg font-semibold text-white"
                >
                  <Save size={18} />
                  {editingVideo ? 'Salva Modifiche' : 'Aggiungi al Carosello'}
                </button>
              </form>
            )}

            {/* Videos List */}
            <div className="grid gap-4">
              {carouselVideos.sort((a, b) => a.order - b.order).map((video, index) => (
                <div 
                  key={video.id} 
                  className="glass rounded-xl p-4 animate-slide-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="relative w-32 aspect-video rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={`https://img.youtube.com/vi/${video.youtubeId}/mqdefault.jpg`}
                        alt={video.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <Play size={20} className="text-white" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-white font-medium">{video.title}</p>
                          <p className="text-sm text-slate-400 truncate">{video.description}</p>
                          <div className="flex flex-wrap gap-2 mt-2">
                            {video.tags?.map((tag, idx) => (
                              <span
                                key={idx}
                                className={`video-tag ${
                                  tag.type === 'best'
                                    ? 'tag-best'
                                    : tag.type === 'top'
                                    ? 'tag-top'
                                    : 'tag-game'
                                }`}
                              >
                                {tag.label}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => startEditVideo(video)}
                            className="p-2 rounded-lg bg-purple-500/20 text-purple-400 hover:bg-purple-500/30 transition-all"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button
                            onClick={() => {
                              const newOrder = index > 0 ? carouselVideos[index - 1].order - 1 : video.order;
                              updateCarouselVideo(video.id, { order: newOrder });
                            }}
                            className="p-2 rounded-lg bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                            disabled={index === 0}
                          >
                            <ChevronUp size={16} />
                          </button>
                          <button
                            onClick={() => {
                              const newOrder = index < carouselVideos.length - 1 ? carouselVideos[index + 1].order + 1 : video.order;
                              updateCarouselVideo(video.id, { order: newOrder });
                            }}
                            className="p-2 rounded-lg bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                            disabled={index === carouselVideos.length - 1}
                          >
                            <ChevronDown size={16} />
                          </button>
                          <button
                            onClick={() => deleteCarouselVideo(video.id)}
                            className="p-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-all"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Content Tab */}
        {activeTab === 'content' && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-white">Gestione Contenuti</h2>
            
            {/* Stats Section */}
            <div className="glass rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                  <BarChart3 size={20} className="text-purple-400" />
                  Statistiche Hero
                </h3>
                <button
                  onClick={() => setEditingStats(!editingStats)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-purple-500/20 text-purple-400 hover:bg-purple-500/30 transition-all text-sm"
                >
                  {editingStats ? <X size={16} /> : <Edit2 size={16} />}
                  {editingStats ? 'Annulla' : 'Modifica'}
                </button>
              </div>
              
              {editingStats ? (
                <div className="space-y-4 animate-scale-in">
                  {statsForm.map((stat, idx) => (
                    <div key={idx} className="grid grid-cols-3 gap-2">
                      <input
                        type="text"
                        value={stat.value}
                        onChange={(e) => {
                          const newStats = [...statsForm];
                          newStats[idx].value = e.target.value;
                          setStatsForm(newStats);
                        }}
                        placeholder="Valore"
                        className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm"
                      />
                      <input
                        type="text"
                        value={stat.suffix || ''}
                        onChange={(e) => {
                          const newStats = [...statsForm];
                          newStats[idx].suffix = e.target.value;
                          setStatsForm(newStats);
                        }}
                        placeholder="Suffisso (es: +)"
                        className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm"
                      />
                      <input
                        type="text"
                        value={stat.label}
                        onChange={(e) => {
                          const newStats = [...statsForm];
                          newStats[idx].label = e.target.value;
                          setStatsForm(newStats);
                        }}
                        placeholder="Etichetta"
                        className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm"
                      />
                    </div>
                  ))}
                  <button
                    onClick={handleSaveStats}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-lg font-semibold text-white"
                  >
                    <Save size={16} />
                    Salva Statistiche
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-4">
                  {editableContent.hero.stats.map((stat, idx) => (
                    <div key={idx} className="text-center p-4 rounded-xl bg-white/5 animate-fade-in" style={{ animationDelay: `${idx * 0.1}s` }}>
                      <div className="text-2xl font-bold gradient-text">{stat.value}{stat.suffix}</div>
                      <div className="text-sm text-slate-400">{stat.label}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* About Section */}
            <div className="glass rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                  <Type size={20} className="text-cyan-400" />
                  Testo Chi Sono
                </h3>
                <button
                  onClick={() => setEditingAbout(!editingAbout)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 transition-all text-sm"
                >
                  {editingAbout ? <X size={16} /> : <Edit2 size={16} />}
                  {editingAbout ? 'Annulla' : 'Modifica'}
                </button>
              </div>
              
              {editingAbout ? (
                <div className="space-y-4 animate-scale-in">
                  <input
                    type="text"
                    value={aboutForm.title}
                    onChange={(e) => setAboutForm({ ...aboutForm, title: e.target.value })}
                    placeholder="Titolo sezione"
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white"
                  />
                  {aboutForm.paragraphs.map((para, idx) => (
                    <textarea
                      key={idx}
                      value={para}
                      onChange={(e) => {
                        const newParas = [...aboutForm.paragraphs];
                        newParas[idx] = e.target.value;
                        setAboutForm({ ...aboutForm, paragraphs: newParas });
                      }}
                      placeholder={`Paragrafo ${idx + 1}`}
                      rows={3}
                      className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white resize-none"
                    />
                  ))}
                  <input
                    type="text"
                    value={aboutForm.quote}
                    onChange={(e) => setAboutForm({ ...aboutForm, quote: e.target.value })}
                    placeholder="Citazione"
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white italic"
                  />
                  <button
                    onClick={handleSaveAbout}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-lg font-semibold text-white"
                  >
                    <Save size={16} />
                    Salva Testo
                  </button>
                </div>
              ) : (
                <div className="space-y-4 animate-fade-in">
                  <h4 className="text-white font-medium">{aboutForm.title}</h4>
                  {aboutForm.paragraphs.map((para, idx) => (
                    <p key={idx} className="text-slate-400 text-sm">{para}</p>
                  ))}
                  <p className="text-slate-500 text-sm italic border-l-2 border-purple-500 pl-4">{aboutForm.quote}</p>
                </div>
              )}
            </div>

            {/* Features Section */}
            <div className="glass rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                  <Layout size={20} className="text-amber-400" />
                  Features (Montaggio, Motion Graphics, Color Grading)
                </h3>
                <button
                  onClick={() => setEditingFeatures(!editingFeatures)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-500/20 text-amber-400 hover:bg-amber-500/30 transition-all text-sm"
                >
                  {editingFeatures ? <X size={16} /> : <Edit2 size={16} />}
                  {editingFeatures ? 'Annulla' : 'Modifica'}
                </button>
              </div>
              
              {editingFeatures ? (
                <div className="space-y-4 animate-scale-in">
                  {featuresForm.map((feature, idx) => (
                    <div key={idx} className="space-y-2 p-4 rounded-xl bg-white/5">
                      <input
                        type="text"
                        value={feature.title}
                        onChange={(e) => {
                          const newFeatures = [...featuresForm];
                          newFeatures[idx].title = e.target.value;
                          setFeaturesForm(newFeatures);
                        }}
                        placeholder="Titolo feature"
                        className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm"
                      />
                      <textarea
                        value={feature.description}
                        onChange={(e) => {
                          const newFeatures = [...featuresForm];
                          newFeatures[idx].description = e.target.value;
                          setFeaturesForm(newFeatures);
                        }}
                        placeholder="Descrizione"
                        rows={2}
                        className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm resize-none"
                      />
                    </div>
                  ))}
                  <button
                    onClick={handleSaveFeatures}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-lg font-semibold text-white"
                  >
                    <Save size={16} />
                    Salva Features
                  </button>
                </div>
              ) : (
                <div className="grid gap-4">
                  {editableContent.features.map((feature, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-white/5 animate-fade-in" style={{ animationDelay: `${idx * 0.1}s` }}>
                      <h4 className="text-white font-medium">{feature.title}</h4>
                      <p className="text-slate-400 text-sm">{feature.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-white">Impostazioni</h2>
            
            {/* Availability */}
            <div className="glass rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Disponibilità</h3>
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${isAvailable ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`} />
                  <span className="text-white">
                    Stato: {isAvailable ? 'Disponibile per progetti' : 'Non disponibile'}
                  </span>
                </div>
                <button
                  onClick={() => {
                    setAvailability(!isAvailable);
                    toast.success(isAvailable ? 'Ora sei non disponibile' : 'Ora sei disponibile per progetti!');
                  }}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    isAvailable
                      ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
                      : 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                  }`}
                >
                  {isAvailable ? 'Imposta non disponibile' : 'Imposta disponibile'}
                </button>
              </div>
            </div>

            {/* Account */}
            <div className="glass rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Account</h3>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 mb-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center">
                  <User className="text-white" size={24} />
                </div>
                <div>
                  <p className="text-white font-medium">{user?.name}</p>
                  <p className="text-slate-400 text-sm">{user?.email}</p>
                </div>
              </div>
            </div>

            {/* Change Credentials */}
            <div className="glass rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Lock size={20} className="text-purple-400" />
                Modifica Credenziali
              </h3>
              <form onSubmit={handleUpdateCredentials} className="space-y-4">
                <div>
                  <label className="block text-sm text-slate-400 mb-2">Password Attuale *</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                    <input
                      type="password"
                      value={credForm.currentPassword}
                      onChange={(e) => setCredForm({ ...credForm, currentPassword: e.target.value })}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/50"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-slate-400 mb-2">Nuova Email (lascia vuoto per non cambiare)</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                    <input
                      type="email"
                      value={credForm.newEmail}
                      onChange={(e) => setCredForm({ ...credForm, newEmail: e.target.value })}
                      placeholder={user?.email}
                      className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-slate-400 mb-2">Nuova Password (lascia vuoto per non cambiare)</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                    <input
                      type="password"
                      value={credForm.newPassword}
                      onChange={(e) => setCredForm({ ...credForm, newPassword: e.target.value })}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/50"
                    />
                  </div>
                </div>

                {credForm.newPassword && (
                  <div>
                    <label className="block text-sm text-slate-400 mb-2">Conferma Nuova Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                      <input
                        type="password"
                        value={credForm.confirmPassword}
                        onChange={(e) => setCredForm({ ...credForm, confirmPassword: e.target.value })}
                        placeholder="••••••••"
                        className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/50"
                      />
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-lg font-semibold text-white"
                >
                  <Save size={18} />
                  Aggiorna Credenziali
                </button>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
