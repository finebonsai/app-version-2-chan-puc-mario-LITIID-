import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../utils/supabase';
import { Link } from 'react-router-dom';
import {
    LayoutDashboard, TrendingUp, Smile, Activity, BookOpen,
    User, Settings, Bell, Lightbulb, Wind, Edit3, PlayCircle,
    BarChart2, MessageCircle, Calendar, Award, Target, CheckCircle,
    Send, Mail, Trash2
} from 'lucide-react';
import DeleteAccountButton from '../components/DeleteAccountButton';

// ── Sección: Estadísticas ────────────────────────────────────────────────────
const StatsSection = ({ userName }) => {
    const stats = [
        { label: 'Días activo', value: '14', sub: 'Este mes', icon: Calendar, color: 'blue' },
        { label: 'Sesiones completadas', value: '6', sub: 'Con profesionales', icon: CheckCircle, color: 'green' },
        { label: 'Mensajes enviados', value: '23', sub: 'A profesionales', icon: MessageCircle, color: 'purple' },
        { label: 'Racha actual', value: '5 días', sub: 'Registro de ánimo', icon: Award, color: 'yellow' },
    ];

    const colorMap = {
        blue: { bg: 'bg-blue-50', text: 'text-blue-600', ring: 'ring-blue-100' },
        green: { bg: 'bg-green-50', text: 'text-green-600', ring: 'ring-green-100' },
        purple: { bg: 'bg-purple-50', text: 'text-purple-600', ring: 'ring-purple-100' },
        yellow: { bg: 'bg-yellow-50', text: 'text-yellow-600', ring: 'ring-yellow-100' },
    };

    const moodHistory = [
        { day: 'Lun', score: 3, label: '😐' },
        { day: 'Mar', score: 4, label: '🙂' },
        { day: 'Mié', score: 2, label: '🙁' },
        { day: 'Jue', score: 5, label: '😄' },
        { day: 'Vie', score: 4, label: '🙂' },
        { day: 'Sáb', score: 3, label: '😐' },
        { day: 'Dom', score: 4, label: '🙂' },
    ];

    const goals = [
        { label: 'Meditar 10 min diarios', progress: 70 },
        { label: 'Registrar ánimo cada día', progress: 85 },
        { label: 'Leer 2 artículos por semana', progress: 50 },
        { label: 'Contactar al profesional', progress: 100 },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 mb-1">Mis Estadísticas</h1>
                <p className="text-slate-500 text-sm">Tu progreso y actividad en BetterMind.</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {stats.map((stat, i) => {
                    const Icon = stat.icon;
                    const c = colorMap[stat.color];
                    return (
                        <div key={i} className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 flex flex-col gap-4">
                            <div className={`w-11 h-11 rounded-2xl ${c.bg} ${c.text} flex items-center justify-center ring-4 ${c.ring}`}>
                                <Icon className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
                                <p className="text-sm font-semibold text-slate-700 mt-0.5">{stat.label}</p>
                                <p className="text-xs text-slate-400 mt-0.5">{stat.sub}</p>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
                    <h2 className="text-lg font-semibold text-slate-900 mb-6">Historial de Ánimo — Esta semana</h2>
                    <div className="flex items-end justify-between gap-2 h-36">
                        {moodHistory.map((m, i) => {
                            const heightPct = (m.score / 5) * 100;
                            const isToday = i === 4;
                            return (
                                <div key={i} className="flex flex-col items-center gap-2 flex-1">
                                    <span className="text-lg">{m.label}</span>
                                    <div className="w-full bg-slate-100 rounded-full overflow-hidden" style={{ height: '80px' }}>
                                        <div
                                            className={`w-full rounded-full transition-all duration-500 ${isToday ? 'bg-blue-600' : 'bg-blue-200'}`}
                                            style={{ height: `${heightPct}%`, marginTop: `${100 - heightPct}%` }}
                                        ></div>
                                    </div>
                                    <span className={`text-xs font-medium ${isToday ? 'text-blue-600' : 'text-slate-400'}`}>{m.day}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-semibold text-slate-900">Objetivos del Mes</h2>
                        <Target className="w-5 h-5 text-slate-300" />
                    </div>
                    <div className="space-y-5">
                        {goals.map((goal, i) => (
                            <div key={i}>
                                <div className="flex items-center justify-between mb-1.5">
                                    <span className="text-sm font-medium text-slate-700">{goal.label}</span>
                                    <span className={`text-xs font-semibold ${goal.progress === 100 ? 'text-green-600' : 'text-slate-400'}`}>
                                        {goal.progress}%
                                    </span>
                                </div>
                                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full rounded-full transition-all duration-700 ${goal.progress === 100 ? 'bg-green-500' : 'bg-blue-500'}`}
                                        style={{ width: `${goal.progress}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="bg-gradient-to-r from-blue-600 to-blue-500 rounded-3xl p-8 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-lg shadow-blue-600/20">
                <div>
                    <p className="text-blue-100 text-sm font-medium mb-1">Resumen General</p>
                    <p className="text-2xl font-bold">¡Vas muy bien, {userName}!</p>
                    <p className="text-blue-200 text-sm mt-1">Has completado el 72% de tus objetivos este mes.</p>
                </div>
                <div className="flex items-center justify-center w-24 h-24 rounded-full bg-white/10 backdrop-blur-md shrink-0">
                    <div className="text-center">
                        <p className="text-3xl font-bold">72%</p>
                        <p className="text-blue-200 text-xs">Meta</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

// ── Sección: Mensajes ────────────────────────────────────────────────────────
const MensajesSection = ({ userId }) => {
    const [conversations, setConversations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selected, setSelected] = useState(null);
    const [thread, setThread] = useState([]);
    const [loadingThread, setLoadingThread] = useState(false);
    const [reply, setReply] = useState('');
    const [sending, setSending] = useState(false);

    const fetchConversations = async () => {
        try {
            const { data, error } = await supabase
                .from('messages')
                .select('*, professionals(id, specialty, users(full_name))')
                .eq('user_id', userId)
                .order('sent_at', { ascending: false });
            if (error) throw error;
            const map = {};
            (data || []).forEach(msg => {
                const pid = msg.professional_id;
                if (!map[pid]) map[pid] = { ...msg };
            });
            setConversations(Object.values(map));
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const fetchThread = async (professionalId) => {
        setLoadingThread(true);
        try {
            const { data, error } = await supabase
                .from('messages')
                .select('*, users!messages_sender_id_fkey(full_name)')
                .eq('user_id', userId)
                .eq('professional_id', professionalId)
                .order('sent_at', { ascending: true });
            if (error) throw error;
            setThread(data || []);
        } catch (e) {
            console.error(e);
        } finally {
            setLoadingThread(false);
        }
    };

    useEffect(() => { fetchConversations(); }, [userId]);

    const handleSelect = (conv) => {
        setSelected(conv);
        fetchThread(conv.professional_id);
    };

    const handleReply = async () => {
        if (!reply.trim() || !selected) return;
        setSending(true);
        try {
            const { error } = await supabase
                .from('messages')
                .insert([{
                    user_id: userId,
                    professional_id: selected.professional_id,
                    sender_id: userId,
                    content: reply.trim()
                }]);
            if (error) throw error;
            setReply('');
            fetchThread(selected.professional_id);
            fetchConversations();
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
                <h1 className="text-3xl font-bold text-slate-900 mb-1">Mis Mensajes</h1>
                <p className="text-slate-500 text-sm">Conversaciones con tus profesionales.</p>
            </div>

            {conversations.length === 0 ? (
                <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-16 text-center">
                    <Mail className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                    <p className="text-slate-500 font-medium">No tienes mensajes aún.</p>
                    <p className="text-slate-400 text-sm mt-2">Visita el perfil de un profesional para contactarlo.</p>
                    <Link
                        to="/professionals"
                        className="inline-flex items-center justify-center mt-5 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-2.5 rounded-xl text-sm transition-colors"
                    >
                        Ver Profesionales
                    </Link>
                </div>
            ) : (
                <div className="grid md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                        {conversations.map((conv) => {
                            const profName = conv.professionals?.users?.full_name || 'Profesional';
                            const isSelected = selected?.professional_id === conv.professional_id;
                            return (
                                <button
                                    key={conv.professional_id}
                                    onClick={() => handleSelect(conv)}
                                    className={`w-full text-left p-4 rounded-2xl border transition-all ${isSelected
                                        ? 'bg-blue-50 border-blue-200'
                                        : 'bg-white border-slate-100 hover:border-slate-200 hover:shadow-sm'
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm shrink-0">
                                            {profName.charAt(0)}
                                        </div>
                                        <div className="min-w-0">
                                            <p className={`font-semibold text-sm truncate ${isSelected ? 'text-blue-700' : 'text-slate-800'}`}>
                                                {profName}
                                            </p>
                                            <p className="text-xs text-slate-400 truncate">{conv.professionals?.specialty}</p>
                                            <p className="text-xs text-slate-400 truncate mt-0.5">{conv.content}</p>
                                        </div>
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    <div className="md:col-span-2 bg-white rounded-3xl border border-slate-100 shadow-sm flex flex-col" style={{ minHeight: '480px' }}>
                        {!selected ? (
                            <div className="flex-1 flex items-center justify-center text-center p-8">
                                <div>
                                    <MessageCircle className="w-10 h-10 text-slate-200 mx-auto mb-3" />
                                    <p className="text-slate-400 text-sm">Selecciona una conversación para verla.</p>
                                </div>
                            </div>
                        ) : (
                            <>
                                <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-3">
                                    <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">
                                        {selected.professionals?.users?.full_name?.charAt(0) || 'P'}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-slate-800 text-sm">
                                            {selected.professionals?.users?.full_name || 'Profesional'}
                                        </p>
                                        <p className="text-xs text-slate-400">{selected.professionals?.specialty}</p>
                                    </div>
                                </div>

                                <div className="flex-1 overflow-auto p-6 space-y-4">
                                    {loadingThread ? (
                                        <div className="flex justify-center py-8">
                                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                                        </div>
                                    ) : (
                                        thread.map((msg) => {
                                            const isMe = msg.sender_id === userId;
                                            return (
                                                <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                                                    <div className={`max-w-xs lg:max-w-sm px-4 py-3 rounded-2xl text-sm leading-relaxed ${isMe
                                                        ? 'bg-blue-600 text-white rounded-br-sm'
                                                        : 'bg-slate-100 text-slate-800 rounded-bl-sm'
                                                        }`}>
                                                        <p>{msg.content}</p>
                                                        <p className={`text-xs mt-1 ${isMe ? 'text-blue-200' : 'text-slate-400'}`}>
                                                            {new Date(msg.sent_at).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
                                                        </p>
                                                    </div>
                                                </div>
                                            );
                                        })
                                    )}
                                </div>

                                <div className="px-6 py-4 border-t border-slate-100 flex gap-3 items-end">
                                    <textarea
                                        rows={2}
                                        className="flex-1 text-sm bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 focus:ring-2 focus:ring-blue-500/20 focus:outline-none resize-none placeholder:text-slate-400"
                                        placeholder="Escribe un mensaje..."
                                        value={reply}
                                        onChange={(e) => setReply(e.target.value)}
                                        onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleReply(); } }}
                                    />
                                    <button
                                        onClick={handleReply}
                                        disabled={sending || !reply.trim()}
                                        className="w-11 h-11 flex items-center justify-center bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-2xl transition-colors shrink-0"
                                    >
                                        <Send size={16} />
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

// ── Dashboard Principal ──────────────────────────────────────────────────────
const DashboardUser = () => {
    const { user } = useAuth();
    const userName = user?.user_metadata?.full_name?.split(' ')[0] || user?.email?.split('@')[0] || 'Usuario';

    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const today = new Date().toLocaleDateString('es-ES', options);

    const [activeTab, setActiveTab] = useState('dashboard');
    const [unreadCount, setUnreadCount] = useState(0);

    useEffect(() => {
        const fetchUnread = async () => {
            if (!user) return;
            const { count } = await supabase
                .from('messages')
                .select('*', { count: 'exact', head: true })
                .eq('user_id', user.id)
                .neq('sender_id', user.id);
            setUnreadCount(count || 0);
        };
        fetchUnread();
    }, [user]);

    const sidebarLinks = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'mensajes', label: 'Mensajes', icon: MessageCircle, badge: unreadCount },
        { id: 'progress', label: 'Mi Progreso', icon: TrendingUp },
        { id: 'stats', label: 'Estadísticas', icon: BarChart2 },
        { id: 'mood', label: 'Estado de Ánimo', icon: Smile },
        { id: 'exercises', label: 'Ejercicios', icon: Activity },
        { id: 'resources', label: 'Recursos', icon: BookOpen },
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
                    <button className="flex items-center gap-3 px-4 py-3 w-full rounded-xl transition-colors text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900">
                        <User className="w-5 h-5 text-slate-400" />
                        Perfil
                    </button>
                    <button className="flex items-center gap-3 px-4 py-3 w-full rounded-xl transition-colors text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900">
                        <Settings className="w-5 h-5 text-slate-400" />
                        Configuración
                    </button>
                    <DeleteAccountButton role="user" />
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Header */}
                <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-100 px-8 flex items-center justify-between sticky top-0 z-10">
                    <div className="max-w-md w-full relative hidden sm:block">
                        <svg className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <input
                            type="text"
                            placeholder="Buscar recursos, ejercicios..."
                            className="w-full pl-10 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm focus:ring-2 focus:ring-blue-500/20 focus:outline-none placeholder:text-slate-500"
                        />
                    </div>

                    <div className="flex items-center gap-6 ml-auto">
                        <button
                            onClick={() => setActiveTab('mensajes')}
                            className="text-slate-400 hover:text-slate-600 transition-colors relative"
                        >
                            <Bell className="w-5 h-5" />
                            {unreadCount > 0 && (
                                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                            )}
                        </button>
                        <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
                            <img src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="Profile" className="w-8 h-8 rounded-full border border-slate-200" />
                            <span className="text-sm font-medium text-slate-700 hidden sm:block">{userName}</span>
                            <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>
                </header>

                {/* Content */}
                <div className="flex-1 overflow-auto p-8">
                    <div className="max-w-5xl mx-auto space-y-8">

                        {activeTab === 'stats' && <StatsSection userName={userName} />}
                        {activeTab === 'mensajes' && <MensajesSection userId={user?.id} />}

                        {activeTab === 'dashboard' && (
                            <>
                                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                                    <div>
                                        <h1 className="text-3xl font-bold text-slate-900 mb-1">¡Bienvenido de nuevo, {userName}!</h1>
                                        <p className="text-slate-500 text-sm">¿Listo para enfocarte en ti mismo hoy?</p>
                                    </div>
                                    <div className="text-slate-500 text-sm font-medium">{today}</div>
                                </div>

                                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                                    <h2 className="text-lg font-semibold text-slate-900 mb-6">¿Cómo te sientes hoy?</h2>
                                    <div className="flex justify-between md:justify-center md:gap-12 items-center">
                                        {[
                                            { icon: '😵', label: 'Mal' },
                                            { icon: '🙁', label: 'No muy bien' },
                                            { icon: '😐', label: 'Bien' },
                                            { icon: '🙂', label: 'Muy bien' },
                                            { icon: '😄', label: 'Excelente' },
                                        ].map((mood, i) => (
                                            <button key={i} className="flex flex-col items-center gap-3 p-2 group transition-transform hover:-translate-y-1">
                                                <div className={`w-14 h-14 rounded-full flex items-center justify-center text-3xl bg-slate-50 border-2 border-transparent group-hover:border-blue-100 group-hover:bg-blue-50 transition-all filter grayscale opacity-60 hover:grayscale-0 hover:opacity-100 ${i === 3 ? 'grayscale-0 opacity-100 border-blue-100 bg-blue-50 ring-2 ring-blue-500' : ''}`}>
                                                    {mood.icon}
                                                </div>
                                                <span className={`text-xs font-medium ${i === 3 ? 'text-blue-700' : 'text-slate-500 group-hover:text-slate-700'}`}>{mood.label}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="grid lg:grid-cols-3 gap-6">
                                    <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                                        <div className="flex justify-between items-center mb-6">
                                            <h2 className="text-lg font-semibold text-slate-900">Tendencias Emocionales</h2>
                                            <select className="text-sm bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-slate-600 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20">
                                                <option>Últimos 7 días</option>
                                                <option>Este mes</option>
                                            </select>
                                        </div>
                                        <div className="h-48 relative flex items-end justify-between px-2">
                                            <div className="absolute inset-0 flex flex-col justify-between text-xs text-slate-300 pb-6">
                                                <div className="border-b border-slate-100 border-dashed w-full h-0"></div>
                                                <div className="border-b border-slate-100 border-dashed w-full h-0"></div>
                                                <div className="border-b border-slate-100 border-dashed w-full h-0"></div>
                                            </div>
                                            <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-[10px] text-slate-400 pb-6 -ml-2">
                                                <span>Excelente</span>
                                                <span>Muy bien</span>
                                                <span>Bien</span>
                                                <span>Mal</span>
                                            </div>
                                            {[
                                                { day: 'Lun', height: '40%' },
                                                { day: 'Mar', height: '60%' },
                                                { day: 'Mié', height: '30%' },
                                                { day: 'Jue', height: '80%' },
                                                { day: 'Vie', height: '70%', active: true },
                                                { day: 'Sáb', height: '50%' },
                                                { day: 'Dom', height: '45%' }
                                            ].map((bar, i) => (
                                                <div key={i} className="flex flex-col items-center gap-3 z-10 w-8">
                                                    <div className="w-full bg-slate-100 rounded-t-sm h-full flex items-end relative overflow-hidden group cursor-pointer h-40">
                                                        <div
                                                            className={`w-full rounded-full transition-all duration-500 ${bar.active ? 'bg-blue-600' : 'bg-blue-200 group-hover:bg-blue-300'}`}
                                                            style={{ height: bar.height }}
                                                        ></div>
                                                    </div>
                                                    <span className={`text-xs font-medium ${bar.active ? 'text-blue-600' : 'text-slate-400'}`}>{bar.day}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="bg-blue-600 p-8 rounded-3xl text-white flex flex-col shadow-lg shadow-blue-600/20 relative overflow-hidden">
                                        <div className="absolute top-0 right-0 p-6 opacity-10">
                                            <Lightbulb className="w-32 h-32" />
                                        </div>
                                        <div className="flex items-center gap-2 mb-6 opacity-80 text-sm font-medium">
                                            <Lightbulb className="w-4 h-4" />
                                            Inspiración Diaria
                                        </div>
                                        <div className="flex-1 flex flex-col justify-center mb-8 relative z-10">
                                            <p className="text-2xl font-bold leading-tight mb-4">
                                                "El único viaje es el que se hace al interior."
                                            </p>
                                            <p className="text-blue-200 text-sm font-medium">– Rainer Maria Rilke</p>
                                        </div>
                                        <button
                                            onClick={() => setActiveTab('stats')}
                                            className="w-full bg-blue-500 hover:bg-blue-400 text-white font-semibold py-3 rounded-xl transition-colors relative z-10"
                                        >
                                            Ver mis Estadísticas
                                        </button>
                                    </div>
                                </div>

                                <div>
                                    <h2 className="text-xl font-bold text-slate-900 mb-6">Acceso Rápido</h2>
                                    <div className="grid md:grid-cols-3 gap-6">
                                        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
                                            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 mb-4 group-hover:scale-110 transition-transform">
                                                <Wind className="w-5 h-5" />
                                            </div>
                                            <h3 className="text-lg font-bold text-slate-900 mb-2">Ejercicios de Respiración</h3>
                                            <p className="text-slate-500 text-sm mb-6 line-clamp-2">Toma un momento para centrarte con una sesión guiada de 3 minutos.</p>
                                            <div className="flex items-center justify-between mt-auto">
                                                <span className="text-xs font-medium text-slate-400">3 mins</span>
                                                <button className="px-5 py-2 bg-blue-50 text-blue-600 font-semibold text-sm rounded-full hover:bg-blue-100 transition-colors">Empezar</button>
                                            </div>
                                        </div>
                                        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
                                            <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600 mb-4 group-hover:scale-110 transition-transform">
                                                <Edit3 className="w-5 h-5" />
                                            </div>
                                            <h3 className="text-lg font-bold text-slate-900 mb-2">Diario Personal</h3>
                                            <p className="text-slate-500 text-sm mb-6 line-clamp-2">Escribe tus pensamientos y reflexiona sobre tus experiencias diarias.</p>
                                            <div className="flex items-center justify-between mt-auto">
                                                <span className="text-xs font-medium text-slate-400">Sin límite</span>
                                                <button className="px-5 py-2 bg-blue-50 text-blue-600 font-semibold text-sm rounded-full hover:bg-blue-100 transition-colors">Abrir</button>
                                            </div>
                                        </div>
                                        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
                                            <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center text-green-600 mb-4 group-hover:scale-110 transition-transform">
                                                <PlayCircle className="w-5 h-5" />
                                            </div>
                                            <h3 className="text-lg font-bold text-slate-900 mb-2">Meditación Guiada</h3>
                                            <p className="text-slate-500 text-sm mb-6 line-clamp-2">Relaja tu mente y cuerpo con sonidos y guía calmantes.</p>
                                            <div className="flex items-center justify-between mt-auto">
                                                <span className="text-xs font-medium text-slate-400">10 mins</span>
                                                <button className="px-5 py-2 bg-blue-50 text-blue-600 font-semibold text-sm rounded-full hover:bg-blue-100 transition-colors">Reproducir</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}

                        {!['dashboard', 'stats', 'mensajes'].includes(activeTab) && (
                            <div className="flex flex-col items-center justify-center py-24 text-center">
                                <span className="text-6xl mb-4 opacity-30">🚧</span>
                                <h2 className="text-xl font-bold text-slate-700">Próximamente</h2>
                                <p className="text-slate-400 text-sm mt-2">Esta sección está en desarrollo.</p>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default DashboardUser;