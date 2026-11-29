import React, { useState } from 'react';
import { ShieldCheck, Globe, BookOpen, Briefcase, FileText, Users, Settings, Plus, Trash2, Edit, CheckCircle2, ArrowLeft, Search, Layers, Lock } from 'lucide-react';
import { INITIAL_COUNTRIES, INITIAL_PROGRAMMES, INITIAL_PROJECTS, INITIAL_NEWS } from '../../data/mockData';
import { Country, Programme, Project, NewsArticle, AdminRole } from '../../types';

interface AdminDashboardProps {
  onExitAdmin: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onExitAdmin }) => {
  const [currentRole, setCurrentRole] = useState<AdminRole>('Super Administrator');
  const [activeTab, setActiveTab] = useState<'overview' | 'countries' | 'programmes' | 'projects' | 'news' | 'settings'>('overview');
  
  const [countries, setCountries] = useState<Country[]>(INITIAL_COUNTRIES);
  const [programmes, setProgrammes] = useState<Programme[]>(INITIAL_PROGRAMMES);
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [news, setNews] = useState<NewsArticle[]>(INITIAL_NEWS);

  const [notification, setNotification] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-['Inter']">
      
      {/* Admin Top Utility Bar */}
      <div className="bg-[#152339] text-white px-6 py-3 flex justify-between items-center shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gyned-blue flex items-center justify-center font-bold text-white shadow">
            G
          </div>
          <div>
            <span className="font-extrabold text-sm tracking-wide font-['Manrope']">GYNED GLOBAL ADMINISTRATION</span>
            <span className="text-[10px] text-blue-300 block">Centralized Management Dashboard</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 text-xs">
            <Lock className="w-3.5 h-3.5 text-growth-green" />
            <span className="font-semibold text-slate-200">Role:</span>
            <select
              value={currentRole}
              onChange={(e) => { setCurrentRole(e.target.value as AdminRole); showNotification(`Role switched to ${e.target.value}`); }}
              className="bg-slate-900 text-white font-bold outline-none rounded px-1 py-0.5 text-xs"
            >
              <option value="Super Administrator">Super Administrator</option>
              <option value="Global Administrator">Global Administrator</option>
              <option value="Country Administrator">Country Administrator</option>
              <option value="Content Editor">Content Editor</option>
            </select>
          </div>

          <button
            onClick={onExitAdmin}
            className="flex items-center gap-1.5 bg-gyned-blue hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-bold text-xs shadow transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Exit to Public Website</span>
          </button>
        </div>
      </div>

      {notification && (
        <div className="bg-growth-green text-white text-xs py-2 px-6 text-center font-bold shadow animate-fadeIn">
          {notification}
        </div>
      )}

      {/* Main Admin Layout */}
      <div className="flex flex-grow">
        
        {/* Sidebar */}
        <div className="w-64 bg-white border-r border-slate-200 p-6 flex flex-col gap-2 shrink-0">
          <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest px-3 mb-2">Management Modules</span>
          
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors ${
              activeTab === 'overview' ? 'bg-blue-50 text-gyned-blue' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Dashboard Overview</span>
          </button>

          <button
            onClick={() => setActiveTab('countries')}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors ${
              activeTab === 'countries' ? 'bg-blue-50 text-gyned-blue' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>Country Offices ({countries.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('programmes')}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors ${
              activeTab === 'programmes' ? 'bg-blue-50 text-gyned-blue' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Programmes ({programmes.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('projects')}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors ${
              activeTab === 'projects' ? 'bg-blue-50 text-gyned-blue' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>Projects ({projects.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('news')}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors ${
              activeTab === 'news' ? 'bg-blue-50 text-gyned-blue' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Newsroom ({news.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors ${
              activeTab === 'settings' ? 'bg-blue-50 text-gyned-blue' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Branding & Settings</span>
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-grow p-8 overflow-y-auto">
          
          {activeTab === 'overview' && (
            <div className="flex flex-col gap-8">
              <div>
                <h1 className="text-2xl font-extrabold text-gyned-navy font-['Manrope']">Dashboard Overview</h1>
                <p className="text-slate-500 text-sm mt-1">Welcome back. You are logged in as <span className="font-bold text-gyned-blue">{currentRole}</span>.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Country Offices</span>
                  <span className="text-3xl font-extrabold text-gyned-navy mt-2 font-['Manrope']">{countries.length}</span>
                  <span className="text-xs text-emerald-600 font-semibold mt-1">✓ Fully Operational</span>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Programmes</span>
                  <span className="text-3xl font-extrabold text-gyned-navy mt-2 font-['Manrope']">{programmes.length}</span>
                  <span className="text-xs text-gyned-blue font-semibold mt-1">✓ Published & Live</span>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Development Projects</span>
                  <span className="text-3xl font-extrabold text-gyned-navy mt-2 font-['Manrope']">{projects.length}</span>
                  <span className="text-xs text-emerald-600 font-semibold mt-1">✓ Active Implementation</span>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">News Articles</span>
                  <span className="text-3xl font-extrabold text-gyned-navy mt-2 font-['Manrope']">{news.length}</span>
                  <span className="text-xs text-gyned-blue font-semibold mt-1">✓ Published</span>
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-gyned-navy font-['Manrope'] mb-4">Recent System Audit & Activity</h3>
                <div className="flex flex-col gap-3">
                  {[
                    { action: 'Country record updated: Sierra Leone HQ', user: 'Dr. Alpha Bah (Super Admin)', time: '10 minutes ago' },
                    { action: 'New programme published: Youth Entrepreneurship', user: 'Global Admin', time: '2 hours ago' },
                    { action: 'Project status verified: Freetown Green Agribusiness', user: 'M&E Officer', time: '1 day ago' },
                    { action: 'Security rules validated for Firestore', user: 'System', time: '2 days ago' }
                  ].map((log, i) => (
                    <div key={i} className="flex justify-between items-center p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                      <div>
                        <span className="font-bold text-slate-800">{log.action}</span>
                        <span className="text-slate-500 block text-[11px]">By {log.user}</span>
                      </div>
                      <span className="text-slate-400 font-medium">{log.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'countries' && (
            <div className="flex flex-col gap-6">
              <div className="flex justify-between items-center">
                <div>
                  <h1 className="text-2xl font-extrabold text-gyned-navy font-['Manrope']">Country Management</h1>
                  <p className="text-slate-500 text-sm">Manage operational country offices and regional teams.</p>
                </div>
                <button
                  onClick={() => showNotification('New country creation modal opened')}
                  className="bg-gyned-blue hover:bg-blue-600 text-white px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 shadow"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Country Office</span>
                </button>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 text-xs font-bold border-b border-slate-200">
                      <th className="p-4">Country</th>
                      <th className="p-4">Region</th>
                      <th className="p-4">Operational Status</th>
                      <th className="p-4">Active Projects</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm divide-y divide-slate-100">
                    {countries.map(c => (
                      <tr key={c.id} className="hover:bg-slate-50">
                        <td className="p-4 font-bold text-slate-800 flex items-center gap-2.5">
                          <span className="text-xl">{c.flag}</span>
                          <span>{c.name}</span>
                        </td>
                        <td className="p-4 text-slate-600 text-xs">{c.region}</td>
                        <td className="p-4">
                          <span className="bg-emerald-100 text-emerald-800 font-bold text-[10px] px-2.5 py-1 rounded-full">
                            {c.operationalStatus}
                          </span>
                        </td>
                        <td className="p-4 font-bold text-slate-800">{c.activeProjectsCount}</td>
                        <td className="p-4 text-right">
                          <button onClick={() => showNotification(`Editing country: ${c.name}`)} className="p-2 text-slate-400 hover:text-gyned-blue">
                            <Edit className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'programmes' && (
            <div className="flex flex-col gap-6">
              <div className="flex justify-between items-center">
                <div>
                  <h1 className="text-2xl font-extrabold text-gyned-navy font-['Manrope']">Programme Management</h1>
                  <p className="text-slate-500 text-sm">Manage thematic focus areas and strategic objectives.</p>
                </div>
                <button
                  onClick={() => showNotification('New programme creation modal opened')}
                  className="bg-gyned-blue hover:bg-blue-600 text-white px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 shadow"
                >
                  <Plus className="w-4 h-4" />
                  <span>Create Programme</span>
                </button>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 text-xs font-bold border-b border-slate-200">
                      <th className="p-4">Programme Title</th>
                      <th className="p-4">Category</th>
                      <th className="p-4">SDGs</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm divide-y divide-slate-100">
                    {programmes.map(p => (
                      <tr key={p.id} className="hover:bg-slate-50">
                        <td className="p-4 font-bold text-slate-800">{p.title}</td>
                        <td className="p-4 text-xs font-medium text-gyned-blue">{p.category}</td>
                        <td className="p-4 text-xs font-bold">{p.sdgs.join(', #')}</td>
                        <td className="p-4">
                          <span className="bg-blue-100 text-gyned-blue font-bold text-[10px] px-2.5 py-1 rounded-full">
                            {p.status}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <button onClick={() => showNotification(`Editing programme: ${p.title}`)} className="p-2 text-slate-400 hover:text-gyned-blue">
                            <Edit className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="flex flex-col gap-6">
              <div className="flex justify-between items-center">
                <div>
                  <h1 className="text-2xl font-extrabold text-gyned-navy font-['Manrope']">Project Management</h1>
                  <p className="text-slate-500 text-sm">Manage active development projects and implementation status.</p>
                </div>
                <button
                  onClick={() => showNotification('New project creation modal opened')}
                  className="bg-gyned-blue hover:bg-blue-600 text-white px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 shadow"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Project</span>
                </button>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 text-xs font-bold border-b border-slate-200">
                      <th className="p-4">Reference</th>
                      <th className="p-4">Project Title</th>
                      <th className="p-4">Coverage</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm divide-y divide-slate-100">
                    {projects.map(pr => (
                      <tr key={pr.id} className="hover:bg-slate-50">
                        <td className="p-4 text-xs font-bold text-gyned-blue">{pr.reference}</td>
                        <td className="p-4 font-bold text-slate-800">{pr.title}</td>
                        <td className="p-4 text-xs text-slate-600">{pr.geographicalCoverage}</td>
                        <td className="p-4">
                          <span className="bg-emerald-100 text-emerald-800 font-bold text-[10px] px-2.5 py-1 rounded-full">
                            {pr.status}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <button onClick={() => showNotification(`Editing project: ${pr.title}`)} className="p-2 text-slate-400 hover:text-gyned-blue">
                            <Edit className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'news' && (
            <div className="flex flex-col gap-6">
              <div className="flex justify-between items-center">
                <div>
                  <h1 className="text-2xl font-extrabold text-gyned-navy font-['Manrope']">Newsroom Management</h1>
                  <p className="text-slate-500 text-sm">Publish institutional press releases and articles.</p>
                </div>
                <button
                  onClick={() => showNotification('New article creation modal opened')}
                  className="bg-gyned-blue hover:bg-blue-600 text-white px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 shadow"
                >
                  <Plus className="w-4 h-4" />
                  <span>Publish Article</span>
                </button>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 text-xs font-bold border-b border-slate-200">
                      <th className="p-4">Date</th>
                      <th className="p-4">Title</th>
                      <th className="p-4">Category</th>
                      <th className="p-4">Author</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm divide-y divide-slate-100">
                    {news.map(n => (
                      <tr key={n.id} className="hover:bg-slate-50">
                        <td className="p-4 text-xs text-slate-500">{n.publishedAt}</td>
                        <td className="p-4 font-bold text-slate-800">{n.title}</td>
                        <td className="p-4 text-xs font-medium text-gyned-blue">{n.category}</td>
                        <td className="p-4 text-xs text-slate-600">{n.author}</td>
                        <td className="p-4 text-right">
                          <button onClick={() => showNotification(`Editing article: ${n.title}`)} className="p-2 text-slate-400 hover:text-gyned-blue">
                            <Edit className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="flex flex-col gap-6">
              <div>
                <h1 className="text-2xl font-extrabold text-gyned-navy font-['Manrope']">Branding & System Settings</h1>
                <p className="text-slate-500 text-sm">Manage global brand tokens, logo assets, and Firebase project configuration.</p>
              </div>

              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-6 max-w-2xl">
                <h3 className="font-bold text-gyned-navy text-base">Official Brand Configuration</h3>
                <div className="flex flex-col gap-3">
                  <label className="text-xs font-bold text-slate-700 uppercase">Primary Brand Color</label>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#0467B0] border border-slate-300"></div>
                    <span className="font-mono font-bold text-sm text-slate-800">#0467B0 (GYNED Blue)</span>
                  </div>
                </div>

                <div className="flex flex-col gap-3 pt-4 border-t border-slate-100">
                  <label className="text-xs font-bold text-slate-700 uppercase">Firebase Cloud Storage & Firestore</label>
                  <p className="text-xs text-slate-600">Database connection is configured for GYNED Global production environment with default-deny security rules.</p>
                  <div className="bg-emerald-50 text-emerald-800 p-4 rounded-xl border border-emerald-200 text-xs font-bold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Firestore Security Rules & Indexes Active</span>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
