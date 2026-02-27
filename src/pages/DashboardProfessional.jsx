import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../utils/supabase';
import {
    LayoutDashboard, MessageCircle, BookOpen, User,
    Settings, Bell, Send, Plus, Edit3, Trash2,
    CheckCircle, Save, X, MapPin, Award,
    DollarSign, FileText, Users, Mail
} from 'lucide-react';
import DeleteAccountButton from '../components/DeleteAccountButton';

// ── Sección: Bandeja de Mensajes ─────────────────────────────────────────────
const MensajesSection = ({ userId }) => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [replying, setReplying] = useState(null);
    const [replyContent, setReplyContent] = useState('');
    const [sending, setSending] = useState(false);

    useEffect(() => {
        const fetch = async () => {
            try {
                const { data, error } = await supabase
                    .from('messages')
                    .select('*, users!messages_user_id_fkey(full_name, email)')
                    .eq('professional_id', userId)
                    .order('sent_at', { ascending: false });
                if (error) throw error;
                setMessages(data || []);
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        };
        fetch();
    }, [userId]);

    const handleReply = async (msg) => {
        if (!replyContent.trim()) return;
        setSending(true);
        try {
            const { error } = await supabase
                .from('messages')
                .insert([{
                    user_id: msg.user_id,
                    professional_id: userId,
                    sender_id: userId,
                    content: replyContent.trim()
                }]);
            if (error) throw error;
            setReplyContent('');
            setReplying(null);
        } catch (e) {
            console.error(e);
        } finally {
            setSending(false);
        }
    };

    if (loading) return (
        <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500"></div>
        </div>
    );

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 mb-1">Bandeja de Mensajes</h1>
                <p className="text-slate-500 text-sm">Consultas recibidas de tus pacientes.</p>
            </div>

            {messages.length === 0 ? (
                <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-16 text-center">
                    <Mail className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                    <p className="text-slate-500 font-medium">No tienes mensajes aún.</p>
                    <p className="text-slate-400 text-sm mt-1">Cuando un usuario te contacte aparecerá aquí.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {messages.map((msg) => (
                        <div key={msg.id} className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
                            <div className="flex items-start justify-between gap-4 mb-3">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-sm">
                                        {msg.users?.full_name?.charAt(0) || 'U'}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-slate-800 text-sm">{msg.users?.full_name || 'Usuario'}</p>
                                        <p className="text-xs text-slate-400">{msg.users?.email}</p>
                                    </div>
                                </div>
                                <span className="text-xs text-slate-400 shrink-0">
                                    {new Date(msg.sent_at).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })}
                                </span>
                            </div>

                            <div className="bg-slate-50 rounded-2xl p-4 mb-4">
                                <p className="text-slate-700 text-sm leading-relaxed">{msg.content}</p>
                            </div>

                            {replying === msg.id ? (
                                <div className="space-y-3">
                                    <textarea
                                        rows={3}
                                        className="w-full text-sm bg-slate-50 border border-slate-200 rounded-2xl p-4 focus:ring-2 focus:ring-blue-500/20 focus:outline-none resize-none placeholder:text-slate-400"
                                        placeholder="Escribe tu respuesta..."
                                        value={replyContent}
                                        onChange={(e) => setReplyContent(e.target.value)}
                                    />
                                    <div className="flex gap-2 justify-end">
                                        <button
                                            onClick={() => { setReplying(null); setReplyContent(''); }}
                                            className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
                                        >
                                            <X size={14} /> Cancelar
                                        </button>
                                        <button
                                            onClick={() => handleReply(msg)}
                                            disabled={sending || !replyContent.trim()}
                                            className="flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 disabled:opacity-50 rounded-xl transition-colors"
                                        >
                                            <Send size={14} /> {sending ? 'Enviando...' : 'Enviar'}
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <button
                                    onClick={() => setReplying(msg.id)}
                                    className="flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors"
                                >
                                    <Send size={14} /> Responder
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

// ── Sección: Mis Artículos ────────────────────────────────────────────────────
const BlogsSection = ({ userId }) => {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [creating, setCreating] = useState(false);
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState({ title: '', content: '', image_url: '' });
    const [saving, setSaving] = useState(false);
    const [deleting, setDeleting] = useState(null);

    const fetchBlogs = async () => {
        try {
            const { data, error } = await supabase
                .from('blogs')
                .select('*')
                .eq('author_id', userId)
                .order('published_at', { ascending: false });
            if (error) throw error;
            setBlogs(data || []);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchBlogs(); }, [userId]);

    const handleSave = async () => {
        if (!form.title.trim() || !form.content.trim()) return;
        setSaving(true);
        try {
            if (editing) {
                const { error } = await supabase
                    .from('blogs')
                    .update({ title: form.title, content: form.content, image_url: form.image_url || null })
                    .eq('id', editing);
                if (error) throw error;
            } else {
                const { error } = await supabase
                    .from('blogs')
                    .insert([{ title: form.title, content: form.content, image_url: form.image_url || null, author_id: userId }]);
                if (error) throw error;
            }
            setForm({ title: '', content: '', image_url: '' });
            setCreating(false);
            setEditing(null);
            fetchBlogs();
        } catch (e) {
            console.error(e);
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id) => {
        setDeleting(id);
        try {
            const { error } = await supabase.from('blogs').delete().eq('id', id);
            if (error) throw error;
            fetchBlogs();
        } catch (e) {
            console.error(e);
        } finally {
            setDeleting(null);
        }
    };

    const startEdit = (blog) => {
        setEditing(blog.id);
        setForm({ title: blog.title, content: blog.content, image_url: blog.image_url || '' });
        setCreating(true);
    };

    if (loading) return (
        <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500"></div>
        </div>
    );

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 mb-1">Mis Artículos</h1>
                    <p className="text-slate-500 text-sm">Publica contenido para tus pacientes.</p>
                </div>
                {!creating && (
                    <button
                        onClick={() => { setCreating(true); setEditing(null); setForm({ title: '', content: '', image_url: '' }); }}
                        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors shadow-sm shadow-blue-600/20"
                    >
                        <Plus size={16} /> Nuevo artículo
                    </button>
                )}
            </div>

            {creating && (
                <div className="bg-white rounded-3xl border border-blue-100 shadow-sm p-8 space-y-5">
                    <h2 className="text-lg font-bold text-slate-900">{editing ? 'Editar artículo' : 'Nuevo artículo'}</h2>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Título</label>
                        <input
                            type="text"
                            className="w-full text-sm bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 focus:ring-2 focus:ring-blue-500/20 focus:outline-none placeholder:text-slate-400"
                            placeholder="Título del artículo..."
                            value={form.title}
                            onChange={(e) => setForm({ ...form, title: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Contenido</label>
                        <textarea
                            rows={8}
                            className="w-full text-sm bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 focus:ring-2 focus:ring-blue-500/20 focus:outline-none resize-none placeholder:text-slate-400"
                            placeholder="Escribe el contenido aquí..."
                            value={form.content}
                            onChange={(e) => setForm({ ...form, content: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">URL de imagen <span className="text-slate-400 font-normal">(opcional)</span></label>
                        <input
                            type="text"
                            className="w-full text-sm bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 focus:ring-2 focus:ring-blue-500/20 focus:outline-none placeholder:text-slate-400"
                            placeholder="https://..."
                            value={form.image_url}
                            onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                        />
                    </div>
                    <div className="flex gap-3 justify-end pt-2">
                        <button
                            onClick={() => { setCreating(false); setEditing(null); setForm({ title: '', content: '', image_url: '' }); }}
                            className="flex items-center gap-1.5 px-5 py-2.5 text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
                        >
                            <X size={14} /> Cancelar
                        </button>
                        <button
                            onClick={handleSave}
                            disabled={saving || !form.title.trim() || !form.content.trim()}
                            className="flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 disabled:opacity-50 rounded-xl transition-colors"
                        >
                            <Save size={14} /> {saving ? 'Guardando...' : 'Publicar'}
                        </button>
                    </div>
                </div>
            )}

            {blogs.length === 0 && !creating ? (
                <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-16 text-center">
                    <FileText className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                    <p className="text-slate-500 font-medium">No has publicado artículos aún.</p>
                    <p className="text-slate-400 text-sm mt-1">Crea tu primer artículo para que tus pacientes lo vean.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {blogs.map((blog) => (
                        <div key={blog.id} className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 flex flex-col sm:flex-row sm:items-center gap-4">
                            {blog.image_url ? (
                                <img src={blog.image_url} alt={blog.title} className="w-full sm:w-24 h-24 object-cover rounded-2xl shrink-0" />
                            ) : (
                                <div className="w-24 h-24 bg-slate-50 rounded-2xl flex items-center justify-center shrink-0">
                                    <FileText className="w-8 h-8 text-slate-300" />
                                </div>
                            )}
                            <div className="flex-1 min-w-0">
                                <h3 className="font-bold text-slate-900 mb-1 truncate">{blog.title}</h3>
                                <p className="text-sm text-slate-500 line-clamp-2">{blog.content}</p>
                                <p className="text-xs text-slate-400 mt-2">
                                    {new Date(blog.published_at).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}
                                </p>
                            </div>
                            <div className="flex gap-2 shrink-0">
                                <button
                                    onClick={() => startEdit(blog)}
                                    className="w-9 h-9 flex items-center justify-center bg-slate-100 hover:bg-blue-50 text-slate-500 hover:text-blue-600 rounded-xl transition-colors"
                                >
                                    <Edit3 size={15} />
                                </button>
                                <button
                                    onClick={() => handleDelete(blog.id)}
                                    disabled={deleting === blog.id}
                                    className="w-9 h-9 flex items-center justify-center bg-slate-100 hover:bg-red-50 text-slate-500 hover:text-red-500 rounded-xl transition-colors disabled:opacity-50"
                                >
                                    <Trash2 size={15} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

// ── Sección: Mi Perfil ────────────────────────────────────────────────────────
const PerfilSection = ({ userId, userName }) => {
    const [profile, setProfile] = useState({ specialty: '', bio: '', experience_years: '', hourly_rate: '', location: '' });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        const fetch = async () => {
            try {
                const { data } = await supabase
                    .from('professionals')
                    .select('*')
                    .eq('id', userId)
                    .single();
                if (data) {
                    setProfile({
                        specialty: data.specialty || '',
                        bio: data.bio || '',
                        experience_years: data.experience_years || '',
                        hourly_rate: data.hourly_rate || '',
                        location: data.location || '',
                    });
                }
            } catch (e) {
                // sin perfil aún
            } finally {
                setLoading(false);
            }
        };
        fetch();
    }, [userId]);

    const handleSave = async () => {
        setSaving(true);
        try {
            const payload = {
                id: userId,
                specialty: profile.specialty,
                bio: profile.bio,
                experience_years: profile.experience_years ? parseInt(profile.experience_years) : null,
                hourly_rate: profile.hourly_rate ? parseFloat(profile.hourly_rate) : null,
                location: profile.location,
            };
            const { error } = await supabase.from('professionals').upsert(payload);
            if (error) throw error;
            setSaved(true);
            setTimeout(() => setSaved(false), 3000);
        } catch (e) {
            console.error(e);
        } finally {
            setSaving(false);
        }
    };

    if (loading) return (
        <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500"></div>
        </div>
    );

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 mb-1">Mi Perfil Profesional</h1>
                <p className="text-slate-500 text-sm">Esta información será visible para los usuarios que busquen profesionales.</p>
            </div>

            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 space-y-6">
                <div className="flex items-center gap-4 pb-6 border-b border-slate-100">
                    <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-2xl">
                        {userName?.charAt(0) || 'P'}
                    </div>
                    <div>
                        <p className="font-bold text-slate-900 text-lg">{userName}</p>
                        <p className="text-sm text-slate-400">Profesional de salud mental</p>
                    </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-1.5">
                            <Award size={14} className="text-slate-400" /> Especialidad
                        </label>
                        <input
                            type="text"
                            className="w-full text-sm bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 focus:ring-2 focus:ring-blue-500/20 focus:outline-none placeholder:text-slate-400"
                            placeholder="Ej: Psicología Clínica..."
                            value={profile.specialty}
                            onChange={(e) => setProfile({ ...profile, specialty: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-1.5">
                            <MapPin size={14} className="text-slate-400" /> Ubicación
                        </label>
                        <input
                            type="text"
                            className="w-full text-sm bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 focus:ring-2 focus:ring-blue-500/20 focus:outline-none placeholder:text-slate-400"
                            placeholder="Ciudad, País u Online"
                            value={profile.location}
                            onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-1.5">
                            <Users size={14} className="text-slate-400" /> Años de experiencia
                        </label>
                        <input
                            type="number"
                            min="0"
                            className="w-full text-sm bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 focus:ring-2 focus:ring-blue-500/20 focus:outline-none placeholder:text-slate-400"
                            placeholder="Ej: 5"
                            value={profile.experience_years}
                            onChange={(e) => setProfile({ ...profile, experience_years: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-1.5">
                            <DollarSign size={14} className="text-slate-400" /> Tarifa por hora (USD)
                        </label>
                        <input
                            type="number"
                            min="0"
                            className="w-full text-sm bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 focus:ring-2 focus:ring-blue-500/20 focus:outline-none placeholder:text-slate-400"
                            placeholder="Ej: 50"
                            value={profile.hourly_rate}
                            onChange={(e) => setProfile({ ...profile, hourly_rate: e.target.value })}
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-1.5">
                        <FileText size={14} className="text-slate-400" /> Biografía
                    </label>
                    <textarea
                        rows={6}
                        className="w-full text-sm bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 focus:ring-2 focus:ring-blue-500/20 focus:outline-none resize-none placeholder:text-slate-400"
                        placeholder="Cuéntale a los usuarios quién eres, tu enfoque terapéutico..."
                        value={profile.bio}
                        onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                    />
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                    {saved && (
                        <div className="flex items-center gap-1.5 text-green-600 text-sm font-medium">
                            <CheckCircle size={16} /> Perfil guardado
                        </div>
                    )}
                    <button
                        onClick={handleSave}
                        disabled={saving || !profile.specialty.trim()}
                        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-semibold px-6 py-3 rounded-xl transition-colors shadow-sm shadow-blue-600/20"
                    >
                        <Save size={16} />
                        {saving ? 'Guardando...' : 'Guardar perfil'}
                    </button>
                </div>
            </div>
        </div>
    );
};

// ── Dashboard Principal ──────────────────────────────────────────────────────
const DashboardProfessional = () => {
    const { user } = useAuth();
    const userName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Profesional';
    const firstName = userName.split(' ')[0];

    const [activeTab, setActiveTab] = useState('mensajes');
    const [msgCount, setMsgCount] = useState(0);

    useEffect(() => {
        const fetchCount = async () => {
            if (!user) return;
            const { count } = await supabase
                .from('messages')
                .select('*', { count: 'exact', head: true })
                .eq('professional_id', user.id)
                .eq('is_read', false);
            setMsgCount(count || 0);
        };
        fetchCount();
    }, [user]);

    const sidebarLinks = [
        { id: 'mensajes', label: 'Mensajes', icon: MessageCircle, badge: msgCount },
        { id: 'blogs', label: 'Mis Artículos', icon: BookOpen },
        { id: 'perfil', label: 'Mi Perfil', icon: User },
    ];

    return (
        <div className="min-h-screen bg-slate-50 flex font-sans">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-slate-100 flex flex-col hidden md:flex">
                <div className="h-20 flex items-center px-8 border-b border-transparent">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-600">
                            🌿
                        </div>
                        <span className="text-xl font-bold tracking-tight text-slate-900">BetterMind</span>
                    </div>
                </div>

                <div className="flex-1 py-6 flex flex-col gap-1 px-4">
                    {sidebarLinks.map((item) => {
                        const Icon = item.icon;
                        const isActive = activeTab === item.id;
                        return (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id)}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-sm font-medium ${isActive
                                    ? 'bg-blue-50 text-blue-700'
                                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                                    }`}
                            >
                                <Icon className={`w-5 h-5 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                                {item.label}
                                {item.badge > 0 && (
                                    <span className="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                                        {item.badge}
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </div>

                <div className="p-4 border-t border-slate-100 space-y-1">
                    <button
                        onClick={() => setActiveTab('perfil')}
                        className="flex items-center gap-3 px-4 py-3 w-full rounded-xl transition-colors text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    >
                        <Settings className="w-5 h-5 text-slate-400" />
                        Configuración
                    </button>
                    <DeleteAccountButton role="professional" />
                </div>
            </aside>

            {/* Main */}
            <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-100 px-8 flex items-center justify-between sticky top-0 z-10">
                    <div>
                        <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">Panel Profesional</p>
                        <p className="text-sm font-semibold text-slate-700">Bienvenido, {firstName}</p>
                    </div>
                    <div className="flex items-center gap-6">
                        <button className="text-slate-400 hover:text-slate-600 transition-colors relative">
                            <Bell className="w-5 h-5" />
                            {msgCount > 0 && (
                                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                            )}
                        </button>
                        <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
                            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">
                                {firstName?.charAt(0)}
                            </div>
                            <span className="text-sm font-medium text-slate-700 hidden sm:block">{firstName}</span>
                        </div>
                    </div>
                </header>

                <div className="flex-1 overflow-auto p-8">
                    <div className="max-w-5xl mx-auto">
                        {activeTab === 'mensajes' && <MensajesSection userId={user?.id} />}
                        {activeTab === 'blogs' && <BlogsSection userId={user?.id} />}
                        {activeTab === 'perfil' && <PerfilSection userId={user?.id} userName={userName} />}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default DashboardProfessional;