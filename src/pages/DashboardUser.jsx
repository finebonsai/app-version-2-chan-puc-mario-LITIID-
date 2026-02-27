import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../utils/supabase';
import { Link } from 'react-router-dom';
import {
    LayoutDashboard, TrendingUp, Smile, Activity, BookOpen,
    User, Settings, Bell, Lightbulb, Wind, Edit3, PlayCircle,
    BarChart2, MessageCircle, Calendar, Award, Target, CheckCircle,
    Send, Mail, Plus, X, Flame, Heart, ChevronRight, Star,
    PauseCircle, RotateCcw, BookMarked, Moon, Zap, Search,
    Clock, Bookmark
} from 'lucide-react';
import DeleteAccountButton from '../components/DeleteAccountButton';

// ─────────────────────────────────────────────────────────────────────────────
// CONSTANTES
// ─────────────────────────────────────────────────────────────────────────────
const MOODS = [
    { value: 1, icon: '😵', label: 'Mal',        color: 'bg-red-100 border-red-300',       text: 'text-red-500' },
    { value: 2, icon: '🙁', label: 'No muy bien', color: 'bg-orange-100 border-orange-300', text: 'text-orange-500' },
    { value: 3, icon: '😐', label: 'Bien',        color: 'bg-yellow-100 border-yellow-300', text: 'text-yellow-600' },
    { value: 4, icon: '🙂', label: 'Muy bien',    color: 'bg-blue-100 border-blue-300',     text: 'text-blue-500' },
    { value: 5, icon: '😄', label: 'Excelente',   color: 'bg-green-100 border-green-300',   text: 'text-green-500' },
];
const MOOD_BAR = ['', 'bg-red-400', 'bg-orange-400', 'bg-yellow-400', 'bg-blue-500', 'bg-green-500'];

const QUOTES = [
    { text: "El único viaje es el que se hace al interior.", author: "Rainer Maria Rilke" },
    { text: "Cuídate a ti mismo primero. No puedes dar lo que no tienes.", author: "Desconocido" },
    { text: "La salud mental es tan importante como la salud física.", author: "OMS" },
    { text: "Cada día es una nueva oportunidad para crecer.", author: "Desconocido" },
    { text: "La paz comienza con una sonrisa.", author: "Madre Teresa" },
    { text: "No tienes que controlar tus pensamientos; solo no dejar que ellos te controlen.", author: "Dan Millman" },
    { text: "Eres más valiente de lo que crees, más fuerte de lo que pareces.", author: "A.A. Milne" },
];

const Spinner = () => (
    <div className="flex justify-center py-20">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500" />
    </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// DASHBOARD HOME
// ─────────────────────────────────────────────────────────────────────────────
const DashboardHome = ({ userName, userId, setActiveTab }) => {
    const [selectedMood, setSelectedMood] = useState(null);
    const [moodNote, setMoodNote]         = useState('');
    const [savingMood, setSavingMood]     = useState(false);
    const [moodSaved, setMoodSaved]       = useState(false);
    const [moodHistory, setMoodHistory]   = useState([]);
    const [streak, setStreak]             = useState(0);
    const [todayMood, setTodayMood]       = useState(null);
    const [tip, setTip]                   = useState(null);
    const quote = QUOTES[new Date().getDay() % QUOTES.length];
    const today = new Date().toLocaleDateString('es-ES', { year:'numeric', month:'long', day:'numeric' });

    const TIPS = [
        { icon: '💧', text: 'Toma un vaso de agua ahora mismo.', color: 'bg-blue-100 text-blue-700' },
        { icon: '🌬️', text: 'Respira profundo 3 veces. Suelta la tensión.', color: 'bg-indigo-100 text-indigo-700' },
        { icon: '🚶', text: 'Un paseo de 10 min mejora tu estado de ánimo.', color: 'bg-teal-100 text-teal-700' },
        { icon: '📵', text: 'Descansa de las redes sociales por 30 min.', color: 'bg-purple-100 text-purple-700' },
        { icon: '✍️', text: 'Escribe 3 cosas por las que eres agradecido.', color: 'bg-yellow-100 text-yellow-700' },
        { icon: '🎵', text: 'Pon tu canción favorita y relájate.', color: 'bg-pink-100 text-pink-700' },
    ];

    useEffect(() => {
        fetchMoodData();
        setTip(TIPS[Math.floor(Math.random() * TIPS.length)]);
    }, [userId]);

    const fetchMoodData = async () => {
        if (!userId) return;
        const ago = new Date(); ago.setDate(ago.getDate() - 7);
        const { data } = await supabase.from('mood_logs').select('*').eq('user_id', userId)
            .gte('logged_at', ago.toISOString()).order('logged_at');
        if (data) {
            setMoodHistory(data);
            const todayStr = new Date().toDateString();
            const todayLog = data.find(m => new Date(m.logged_at).toDateString() === todayStr);
            if (todayLog) { setTodayMood(todayLog.mood); setMoodSaved(true); setSelectedMood(todayLog.mood); }
            let s = 0;
            for (let i = 0; i < 30; i++) {
                const d = new Date(); d.setDate(d.getDate() - i);
                if (data.find(m => new Date(m.logged_at).toDateString() === d.toDateString())) s++;
                else if (i > 0) break;
            }
            setStreak(s);
        }
    };

    const saveMood = async () => {
        if (!selectedMood || !userId) return;
        setSavingMood(true);
        const moodObj = MOODS.find(m => m.value === selectedMood);
        const { error } = await supabase.from('mood_logs').insert([{
            user_id: userId, mood: selectedMood, mood_label: moodObj.label, note: moodNote.trim() || null,
        }]);
        if (!error) { setMoodSaved(true); setTodayMood(selectedMood); fetchMoodData(); }
        setSavingMood(false);
    };

    const chartDays = [];
    for (let i = 6; i >= 0; i--) {
        const d = new Date(); d.setDate(d.getDate() - i);
        const dayNames = ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
        const log = moodHistory.find(m => new Date(m.logged_at).toDateString() === d.toDateString());
        chartDays.push({ day: dayNames[d.getDay()], score: log?.mood || 0, isToday: i === 0 });
    }

    const todayMoodObj = MOODS.find(m => m.value === todayMood);

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 mb-1">¡Bienvenido de nuevo, {userName}! 👋</h1>
                    <p className="text-blue-500 text-sm font-medium">¿Listo para enfocarte en ti mismo hoy?</p>
                </div>
                <div className="flex items-center gap-3 flex-wrap">
                    {streak > 0 && (
                        <div className="flex items-center gap-2 bg-gradient-to-r from-orange-400 to-amber-400 px-4 py-2 rounded-full shadow-sm">
                            <span className="text-base">🔥</span>
                            <span className="text-sm font-bold text-white">{streak} días de racha</span>
                        </div>
                    )}
                    <div className="text-blue-400 text-sm font-medium bg-white px-4 py-2 rounded-full border border-blue-100 shadow-sm">{today}</div>
                </div>
            </div>

            {tip && (
                <div className={`flex items-center gap-4 px-5 py-4 rounded-2xl border border-blue-100 ${tip.color}`}>
                    <span className="text-2xl">{tip.icon}</span>
                    <div>
                        <p className="text-xs font-bold uppercase tracking-widest opacity-60 mb-0.5">💡 Tip del día</p>
                        <p className="text-sm font-semibold">{tip.text}</p>
                    </div>
                </div>
            )}

            <div className="bg-white p-6 rounded-3xl border border-blue-100 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-semibold text-slate-900">😊 ¿Cómo te sientes hoy?</h2>
                    {moodSaved && (
                        <span className="flex items-center gap-1.5 text-xs text-green-600 font-semibold bg-green-50 border border-green-200 px-3 py-1 rounded-full">
                            <CheckCircle className="w-3.5 h-3.5" /> ¡Registrado!
                        </span>
                    )}
                </div>
                {moodSaved ? (
                    <div className="text-center py-4">
                        <div className={`w-24 h-24 rounded-full mx-auto flex items-center justify-center text-5xl mb-4 border-4 ${todayMoodObj?.color}`}>
                            {todayMoodObj?.icon}
                        </div>
                        <p className={`font-bold text-xl ${todayMoodObj?.text}`}>{todayMoodObj?.label}</p>
                        <p className="text-slate-400 text-sm mt-2">Ya registraste tu ánimo hoy. ¡Sigue así! 🎉</p>
                        <button onClick={() => { setMoodSaved(false); setSelectedMood(todayMood); }}
                            className="mt-4 text-xs text-blue-400 hover:text-blue-600 font-medium underline">
                            Cambiar registro
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="flex justify-between md:justify-center md:gap-8 items-center mb-6">
                            {MOODS.map((mood) => (
                                <button key={mood.value} onClick={() => setSelectedMood(mood.value)}
                                    className={`flex flex-col items-center gap-2 p-2 group transition-all ${selectedMood === mood.value ? 'scale-110' : 'hover:-translate-y-1'}`}>
                                    <div className={`w-14 h-14 rounded-full flex items-center justify-center text-3xl border-2 transition-all
                                        ${selectedMood === mood.value ? `${mood.color} ring-4 ring-blue-100 shadow-lg` : 'bg-blue-50 border-transparent opacity-50 hover:opacity-100 hover:border-blue-200'}`}>
                                        {mood.icon}
                                    </div>
                                    <span className={`text-xs font-semibold ${selectedMood === mood.value ? mood.text : 'text-slate-400'}`}>{mood.label}</span>
                                </button>
                            ))}
                        </div>
                        {selectedMood && (
                            <div className="space-y-3 mt-2">
                                <textarea rows={2} value={moodNote} onChange={e => setMoodNote(e.target.value)}
                                    placeholder="✏️ ¿Quieres agregar una nota? (opcional)"
                                    className="w-full text-sm bg-blue-50 border border-blue-200 rounded-2xl px-4 py-3 focus:ring-2 focus:ring-blue-300 focus:outline-none resize-none placeholder:text-blue-300" />
                                <button onClick={saveMood} disabled={savingMood}
                                    className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 disabled:opacity-50 text-white font-bold rounded-2xl transition-all shadow-md shadow-blue-200">
                                    {savingMood ? '⏳ Guardando...' : '💾 Guardar estado de ánimo'}
                                </button>
                            </div>
                        )}
                        {!selectedMood && <p className="text-center text-xs text-blue-300 mt-2">👆 Toca un emoji para registrar tu ánimo</p>}
                    </>
                )}
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-blue-100 shadow-sm">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-lg font-semibold text-slate-900">📊 Tendencias Emocionales</h2>
                        <span className="text-xs text-blue-500 font-semibold bg-blue-50 px-3 py-1 rounded-full border border-blue-100">Últimos 7 días</span>
                    </div>
                    <div className="h-48 flex items-end justify-between gap-2 px-2">
                        {chartDays.map((bar, i) => (
                            <div key={i} className="flex flex-col items-center gap-2 flex-1">
                                <span className="text-lg">{bar.score > 0 ? MOODS.find(m => m.value === bar.score)?.icon : '·'}</span>
                                <div className="w-full bg-blue-50 rounded-full overflow-hidden" style={{ height:'100px' }}>
                                    {bar.score > 0 && (
                                        <div className={`w-full rounded-full transition-all duration-700 ${bar.isToday ? 'bg-blue-600' : MOOD_BAR[bar.score]}`}
                                            style={{ height:`${(bar.score/5)*100}%`, marginTop:`${100-(bar.score/5)*100}%` }} />
                                    )}
                                </div>
                                <span className={`text-xs font-bold ${bar.isToday ? 'text-blue-600' : 'text-slate-400'}`}>{bar.day}</span>
                            </div>
                        ))}
                    </div>
                    {moodHistory.length === 0 && <p className="text-center text-blue-300 text-sm mt-4">Registra tu primer ánimo para ver la gráfica 📈</p>}
                </div>

                <div className="bg-gradient-to-br from-blue-600 via-blue-500 to-indigo-600 p-7 rounded-3xl text-white flex flex-col shadow-lg shadow-blue-300 relative overflow-hidden">
                    <div className="absolute -top-4 -right-4 text-[120px] opacity-10 leading-none">💭</div>
                    <div className="flex items-center gap-2 mb-5 opacity-80 text-sm font-semibold">
                        <Lightbulb className="w-4 h-4" /> Inspiración Diaria
                    </div>
                    <div className="flex-1 flex flex-col justify-center mb-6 relative z-10">
                        <p className="text-xl font-bold leading-snug mb-3">"{quote.text}"</p>
                        <p className="text-blue-200 text-sm font-medium">— {quote.author}</p>
                    </div>
                    <button onClick={() => setActiveTab('stats')}
                        className="w-full bg-white/20 hover:bg-white/30 text-white font-bold py-3 rounded-2xl transition-all backdrop-blur-sm relative z-10">
                        📈 Ver mis Estadísticas
                    </button>
                </div>
            </div>

            <div>
                <h2 className="text-xl font-bold text-slate-900 mb-5">⚡ Acceso Rápido</h2>
                <div className="grid md:grid-cols-3 gap-5">
                    {[
                        { emoji:'🌬️', grad:'from-blue-400 to-blue-600',    title:'Ejercicios de Respiración', desc:'Centra tu mente con una sesión guiada de 3 minutos.',   time:'3 mins',    btn:'Empezar',    tab:'exercises' },
                        { emoji:'✍️', grad:'from-indigo-400 to-violet-500', title:'Diario Personal',           desc:'Escribe tus pensamientos y reflexiona cada día.',      time:'Sin límite', btn:'Abrir',      tab:'journal' },
                        { emoji:'🧘', grad:'from-cyan-400 to-blue-500',     title:'Meditación Guiada',         desc:'Relaja tu mente con sonidos y guía calmantes.',        time:'10 mins',   btn:'Reproducir', tab:'exercises' },
                    ].map((card, i) => (
                        <div key={i} className="bg-white p-6 rounded-3xl border border-blue-100 shadow-sm hover:shadow-md transition-all group cursor-pointer" onClick={() => setActiveTab(card.tab)}>
                            <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${card.grad} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform shadow-sm`}>{card.emoji}</div>
                            <h3 className="text-base font-bold text-slate-900 mb-1">{card.title}</h3>
                            <p className="text-slate-400 text-sm mb-5 line-clamp-2">{card.desc}</p>
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-semibold text-blue-300 flex items-center gap-1"><Clock className="w-3 h-3" />{card.time}</span>
                                <span className="px-4 py-1.5 bg-blue-50 text-blue-600 font-bold text-sm rounded-full border border-blue-100">{card.btn}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-gradient-to-r from-slate-800 to-slate-700 rounded-3xl p-6 flex items-center justify-between gap-4 cursor-pointer hover:opacity-95 transition-opacity group shadow-lg" onClick={() => setActiveTab('progress')}>
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-blue-500/20 flex items-center justify-center text-2xl">📈</div>
                    <div>
                        <p className="font-bold text-white text-lg">Ver Mi Progreso completo</p>
                        <p className="text-slate-400 text-sm">Objetivos, racha y estadísticas detalladas</p>
                    </div>
                </div>
                <ChevronRight className="w-6 h-6 text-slate-400 group-hover:text-white transition-colors shrink-0" />
            </div>
        </div>
    );
};

// ─────────────────────────────────────────────────────────────────────────────
// MENSAJES
// ─────────────────────────────────────────────────────────────────────────────
const MensajesSection = ({ userId }) => {
    const [conversations, setConversations] = useState([]);
    const [loading, setLoading]             = useState(true);
    const [selected, setSelected]           = useState(null);
    const [thread, setThread]               = useState([]);
    const [loadingThread, setLoadingThread] = useState(false);
    const [reply, setReply]                 = useState('');
    const [sending, setSending]             = useState(false);
    const [search, setSearch]               = useState('');
    const threadEndRef = useRef(null);

    const fetchConversations = async () => {
        try {
            const { data, error } = await supabase
                .from('messages').select('*, professionals(id, specialty, users(full_name))')
                .eq('user_id', userId).order('sent_at', { ascending: false });
            if (error) throw error;
            const map = {};
            (data || []).forEach(msg => { const pid = msg.professional_id; if (!map[pid]) map[pid] = { ...msg }; });
            setConversations(Object.values(map));
        } catch (e) { console.error(e); } finally { setLoading(false); }
    };

    const fetchThread = async (professionalId) => {
        setLoadingThread(true);
        try {
            const { data, error } = await supabase
                .from('messages').select('*, users!messages_sender_id_fkey(full_name)')
                .eq('user_id', userId).eq('professional_id', professionalId).order('sent_at', { ascending: true });
            if (error) throw error;
            setThread(data || []);
        } catch (e) { console.error(e); } finally { setLoadingThread(false); }
    };

    useEffect(() => { fetchConversations(); }, [userId]);
    useEffect(() => { threadEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [thread]);

    const handleSelect = (conv) => { setSelected(conv); fetchThread(conv.professional_id); };
    const handleReply = async () => {
        if (!reply.trim() || !selected) return;
        setSending(true);
        try {
            const { error } = await supabase.from('messages').insert([{
                user_id: userId, professional_id: selected.professional_id, sender_id: userId, content: reply.trim()
            }]);
            if (error) throw error;
            setReply(''); fetchThread(selected.professional_id); fetchConversations();
        } catch (e) { console.error(e); } finally { setSending(false); }
    };

    if (loading) return <Spinner />;

    const filtered = conversations.filter(c =>
        (c.professionals?.users?.full_name || '').toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 mb-1">💬 Mis Mensajes</h1>
                <p className="text-blue-400 text-sm font-medium">Conversaciones con tus profesionales.</p>
            </div>
            {conversations.length === 0 ? (
                <div className="bg-white rounded-3xl border border-blue-100 shadow-sm p-16 text-center">
                    <div className="text-6xl mb-4">📭</div>
                    <p className="text-slate-600 font-bold text-lg">No tienes mensajes aún</p>
                    <p className="text-slate-400 text-sm mt-2">Visita el perfil de un profesional para contactarlo.</p>
                    <Link to="/professionals" className="inline-flex items-center gap-2 justify-center mt-6 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold px-8 py-3 rounded-2xl text-sm transition-all shadow-md shadow-blue-200">
                        🔍 Ver Profesionales
                    </Link>
                </div>
            ) : (
                <div className="grid md:grid-cols-3 gap-6">
                    <div className="space-y-3">
                        <div className="relative">
                            <Search className="w-4 h-4 text-blue-300 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar profesional..."
                                className="w-full pl-9 pr-4 py-2.5 bg-white border border-blue-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 placeholder:text-blue-200" />
                        </div>
                        {filtered.map((conv) => {
                            const profName   = conv.professionals?.users?.full_name || 'Profesional';
                            const isSelected = selected?.professional_id === conv.professional_id;
                            const initials   = profName.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase();
                            return (
                                <button key={conv.professional_id} onClick={() => handleSelect(conv)}
                                    className={`w-full text-left p-4 rounded-2xl border transition-all ${isSelected ? 'bg-blue-600 border-blue-600 shadow-md shadow-blue-200' : 'bg-white border-blue-100 hover:border-blue-300'}`}>
                                    <div className="flex items-center gap-3">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${isSelected ? 'bg-white text-blue-600' : 'bg-blue-100 text-blue-600'}`}>{initials}</div>
                                        <div className="min-w-0">
                                            <p className={`font-bold text-sm truncate ${isSelected ? 'text-white' : 'text-slate-800'}`}>{profName}</p>
                                            <p className={`text-xs truncate ${isSelected ? 'text-blue-200' : 'text-slate-400'}`}>{conv.professionals?.specialty}</p>
                                            <p className={`text-xs truncate mt-0.5 ${isSelected ? 'text-blue-200' : 'text-slate-400'}`}>{conv.content?.slice(0,40)}...</p>
                                        </div>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                    <div className="md:col-span-2 bg-white rounded-3xl border border-blue-100 shadow-sm flex flex-col" style={{ minHeight:'500px' }}>
                        {!selected ? (
                            <div className="flex-1 flex items-center justify-center text-center p-8">
                                <div><div className="text-5xl mb-3">👈</div><p className="text-slate-400 text-sm font-medium">Selecciona una conversación</p></div>
                            </div>
                        ) : (
                            <>
                                <div className="px-6 py-4 border-b border-blue-50 flex items-center gap-3 bg-blue-50 rounded-t-3xl">
                                    <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
                                        {(selected.professionals?.users?.full_name || 'P').charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-800 text-sm">{selected.professionals?.users?.full_name || 'Profesional'}</p>
                                        <p className="text-xs text-blue-400 font-medium">{selected.professionals?.specialty} · <span className="text-green-500">En línea</span></p>
                                    </div>
                                </div>
                                <div className="flex-1 overflow-auto p-6 space-y-4 bg-gradient-to-b from-blue-50/30 to-white">
                                    {loadingThread ? <Spinner /> : thread.map((msg) => {
                                        const isMe = msg.sender_id === userId;
                                        return (
                                            <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                                                <div className={`max-w-xs lg:max-w-sm px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${isMe ? 'bg-blue-600 text-white rounded-br-sm shadow-blue-200' : 'bg-white text-slate-800 rounded-bl-sm border border-blue-100'}`}>
                                                    <p>{msg.content}</p>
                                                    <p className={`text-xs mt-1.5 ${isMe ? 'text-blue-200' : 'text-slate-400'}`}>
                                                        {new Date(msg.sent_at).toLocaleTimeString('es-ES', { hour:'2-digit', minute:'2-digit' })}
                                                    </p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                    <div ref={threadEndRef} />
                                </div>
                                <div className="px-6 py-4 border-t border-blue-50 flex gap-3 items-end">
                                    <textarea rows={2}
                                        className="flex-1 text-sm bg-blue-50 border border-blue-200 rounded-2xl px-4 py-3 focus:ring-2 focus:ring-blue-300 focus:outline-none resize-none placeholder:text-blue-300"
                                        placeholder="✍️ Escribe un mensaje..."
                                        value={reply} onChange={e => setReply(e.target.value)}
                                        onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleReply(); } }} />
                                    <button onClick={handleReply} disabled={sending || !reply.trim()}
                                        className="w-12 h-12 flex items-center justify-center bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white rounded-2xl transition-colors shrink-0 shadow-md shadow-blue-200">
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

// ─────────────────────────────────────────────────────────────────────────────
// MI PROGRESO
// ─────────────────────────────────────────────────────────────────────────────
const ProgresoSection = ({ userId, userName }) => {
    const [moodData, setMoodData]         = useState([]);
    const [sessions, setSessions]         = useState(0);
    const [journalCount, setJournalCount] = useState(0);
    const [streak, setStreak]             = useState(0);
    const [goals, setGoals]               = useState([]);
    const [loading, setLoading]           = useState(true);
    const [showAdd, setShowAdd]           = useState(false);
    const [newGoal, setNewGoal]           = useState({ title:'', target:30, unit:'días' });
    const [saving, setSaving]             = useState(false);

    const fetchAll = async () => {
        if (!userId) return;
        const ago30 = new Date(); ago30.setDate(ago30.getDate() - 30);
        const [moodRes, sessRes, journalRes, goalsRes] = await Promise.all([
            supabase.from('mood_logs').select('*').eq('user_id', userId).gte('logged_at', ago30.toISOString()).order('logged_at'),
            supabase.from('exercise_sessions').select('id', { count:'exact' }).eq('user_id', userId),
            supabase.from('journal_entries').select('id', { count:'exact' }).eq('user_id', userId),
            supabase.from('user_goals').select('*').eq('user_id', userId).order('created_at', { ascending: false }),
        ]);
        const data = moodRes.data || [];
        setMoodData(data); setSessions(sessRes.count || 0); setJournalCount(journalRes.count || 0); setGoals(goalsRes.data || []);
        let s = 0;
        for (let i = 0; i < 30; i++) {
            const d = new Date(); d.setDate(d.getDate() - i);
            if (data.find(m => new Date(m.logged_at).toDateString() === d.toDateString())) s++;
            else if (i > 0) break;
        }
        setStreak(s); setLoading(false);
    };

    useEffect(() => { fetchAll(); }, [userId]);

    const addGoal = async () => {
        if (!newGoal.title.trim()) return;
        setSaving(true);
        const { error } = await supabase.from('user_goals').insert([{ user_id: userId, title: newGoal.title, target: newGoal.target, unit: newGoal.unit, progress: 0 }]);
        if (!error) { fetchAll(); setShowAdd(false); setNewGoal({ title:'', target:30, unit:'días' }); }
        setSaving(false);
    };

    const updateProgress = async (goal, delta) => {
        const np = Math.max(0, Math.min(goal.target, (goal.progress || 0) + delta));
        await supabase.from('user_goals').update({ progress: np }).eq('id', goal.id);
        fetchAll();
    };

    const deleteGoal = async (id) => { await supabase.from('user_goals').delete().eq('id', id); fetchAll(); };

    const avgMood  = moodData.length ? (moodData.reduce((a, m) => a + m.mood, 0) / moodData.length).toFixed(1) : 0;
    const moodEmoji = avgMood >= 4.5 ? '😄' : avgMood >= 3.5 ? '🙂' : avgMood >= 2.5 ? '😐' : avgMood >= 1.5 ? '🙁' : '😵';

    const last7 = [];
    for (let i = 6; i >= 0; i--) {
        const d = new Date(); d.setDate(d.getDate() - i);
        const dayNames = ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
        const log = moodData.find(m => new Date(m.logged_at).toDateString() === d.toDateString());
        last7.push({ day: dayNames[d.getDay()], score: log?.mood || 0, isToday: i === 0 });
    }

    if (loading) return <Spinner />;

    const statsCards = [
        { emoji:'🔥', label:'Racha actual',      value:`${streak} días`,        sub:'días consecutivos',  grad:'from-orange-400 to-amber-400' },
        { emoji:'❤️', label:'Ánimo promedio',     value:`${moodEmoji} ${avgMood}`, sub:'últimos 30 días', grad:'from-pink-400 to-rose-500' },
        { emoji:'⚡', label:'Ejercicios',         value: sessions,               sub:'completados',        grad:'from-blue-500 to-indigo-500' },
        { emoji:'📓', label:'Entradas de diario', value: journalCount,           sub:'en total',           grad:'from-violet-400 to-purple-500' },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 mb-1">📈 Mi Progreso</h1>
                <p className="text-blue-400 text-sm font-medium">Tu avance y bienestar este mes.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {statsCards.map((s, i) => (
                    <div key={i} className="bg-white rounded-3xl border border-blue-100 shadow-sm p-5 flex items-center gap-4 hover:shadow-md transition-shadow">
                        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${s.grad} flex items-center justify-center text-2xl shadow-sm shrink-0`}>{s.emoji}</div>
                        <div>
                            <p className="text-2xl font-bold text-slate-900">{s.value}</p>
                            <p className="text-sm font-semibold text-slate-700">{s.label}</p>
                            <p className="text-xs text-blue-400">{s.sub}</p>
                        </div>
                    </div>
                ))}
            </div>
            <div className="bg-white rounded-3xl border border-blue-100 shadow-sm p-6">
                <h2 className="text-lg font-semibold text-slate-900 mb-6">😊 Historial de Ánimo — Últimos 7 días</h2>
                {moodData.length === 0 ? (
                    <div className="text-center py-10"><div className="text-5xl mb-3">📊</div><p className="text-blue-300 text-sm">¡Empieza registrando tu ánimo desde el Dashboard!</p></div>
                ) : (
                    <div className="flex items-end justify-around gap-2" style={{ height:'140px' }}>
                        {last7.map((bar, i) => (
                            <div key={i} className="flex flex-col items-center gap-2 flex-1">
                                <span className="text-xl">{bar.score > 0 ? MOODS.find(m => m.value === bar.score)?.icon : '·'}</span>
                                <div className="w-full bg-blue-50 rounded-full relative" style={{ height:'80px' }}>
                                    {bar.score > 0 && <div className={`w-full rounded-full absolute bottom-0 transition-all duration-700 ${bar.isToday ? 'bg-blue-600' : MOOD_BAR[bar.score]}`} style={{ height:`${(bar.score/5)*100}%` }} />}
                                </div>
                                <span className={`text-xs font-bold ${bar.isToday ? 'text-blue-600' : 'text-slate-400'}`}>{bar.day}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            <div className="bg-white rounded-3xl border border-blue-100 shadow-sm p-6">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-semibold text-slate-900">🎯 Mis Objetivos</h2>
                    <button onClick={() => setShowAdd(true)} className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl transition-colors shadow-sm shadow-blue-200">
                        <Plus className="w-4 h-4" /> Nuevo objetivo
                    </button>
                </div>
                {showAdd && (
                    <div className="mb-6 p-5 bg-blue-50 rounded-2xl border border-blue-100 space-y-4">
                        <p className="font-bold text-blue-800 text-sm">✨ Nuevo objetivo</p>
                        <input type="text" placeholder="Ej: Meditar todos los días" value={newGoal.title} onChange={e => setNewGoal({ ...newGoal, title: e.target.value })}
                            className="w-full text-sm bg-white border border-blue-200 rounded-2xl px-4 py-3 focus:ring-2 focus:ring-blue-300 focus:outline-none placeholder:text-blue-200" />
                        <div className="flex gap-3">
                            <input type="number" min={1} max={365} value={newGoal.target} onChange={e => setNewGoal({ ...newGoal, target: parseInt(e.target.value)||1 })}
                                className="w-24 text-sm bg-white border border-blue-200 rounded-2xl px-4 py-3 focus:outline-none" />
                            <select value={newGoal.unit} onChange={e => setNewGoal({ ...newGoal, unit: e.target.value })}
                                className="flex-1 text-sm bg-white border border-blue-200 rounded-2xl px-4 py-3 focus:outline-none">
                                <option>días</option><option>veces</option><option>semanas</option><option>sesiones</option>
                            </select>
                        </div>
                        <div className="flex gap-2">
                            <button onClick={addGoal} disabled={saving || !newGoal.title.trim()} className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold text-sm rounded-xl">💾 Guardar</button>
                            <button onClick={() => setShowAdd(false)} className="px-5 py-2.5 bg-white hover:bg-blue-50 text-blue-600 font-bold text-sm rounded-xl border border-blue-100">Cancelar</button>
                        </div>
                    </div>
                )}
                {goals.length === 0 ? (
                    <div className="text-center py-10"><div className="text-5xl mb-3">🎯</div><p className="text-blue-300 text-sm font-medium">¡Crea tu primer objetivo para empezar!</p></div>
                ) : (
                    <div className="space-y-5">
                        {goals.map((goal) => {
                            const pct  = Math.min(100, Math.round(((goal.progress||0)/goal.target)*100));
                            const done = pct >= 100;
                            return (
                                <div key={goal.id}>
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-sm font-bold text-slate-800">{done ? '✅' : '🎯'} {goal.title}</span>
                                        <div className="flex items-center gap-2">
                                            <span className={`text-xs font-bold ${done ? 'text-green-600' : 'text-blue-500'}`}>{pct}%</span>
                                            <button onClick={() => updateProgress(goal, -1)} className="w-6 h-6 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-600 text-sm flex items-center justify-center font-bold">−</button>
                                            <span className="text-xs text-slate-600 font-medium">{goal.progress||0}/{goal.target} {goal.unit}</span>
                                            <button onClick={() => updateProgress(goal, 1)} className="w-6 h-6 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-sm flex items-center justify-center font-bold">+</button>
                                            <button onClick={() => deleteGoal(goal.id)} className="w-6 h-6 rounded-full hover:bg-red-50 text-slate-300 hover:text-red-400 flex items-center justify-center"><X size={12} /></button>
                                        </div>
                                    </div>
                                    <div className="h-3 bg-blue-50 rounded-full overflow-hidden">
                                        <div className={`h-full rounded-full transition-all duration-700 ${done ? 'bg-gradient-to-r from-green-400 to-emerald-500' : 'bg-gradient-to-r from-blue-500 to-indigo-500'}`} style={{ width:`${pct}%` }} />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
            {goals.length > 0 && (
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-lg shadow-blue-300">
                    <div>
                        <p className="text-blue-100 text-sm font-semibold mb-1">🏆 Resumen General</p>
                        <p className="text-2xl font-bold">¡Sigue así, {userName}! 💪</p>
                        <p className="text-blue-200 text-sm mt-1">{goals.filter(g => (g.progress||0) >= g.target).length} de {goals.length} objetivos completados.</p>
                    </div>
                    <div className="w-24 h-24 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center shrink-0">
                        <div className="text-center">
                            <p className="text-3xl font-bold">{goals.length > 0 ? Math.round(goals.reduce((s,g) => s + Math.min(100, ((g.progress||0)/g.target)*100), 0) / goals.length) : 0}%</p>
                            <p className="text-blue-200 text-xs">meta</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

// ─────────────────────────────────────────────────────────────────────────────
// ESTADÍSTICAS
// ─────────────────────────────────────────────────────────────────────────────
const StatsSection = ({ userName, userId }) => {
    const [stats, setStats]     = useState({ days:0, sessions:0, messages:0, streak:0 });
    const [moodData, setMoodData] = useState([]);
    const [period, setPeriod]   = useState(7);

    useEffect(() => {
        const fetchStats = async () => {
            if (!userId) return;
            const ago30 = new Date(); ago30.setDate(ago30.getDate() - 30);
            const [moodRes, sessRes, msgRes] = await Promise.all([
                supabase.from('mood_logs').select('*').eq('user_id', userId).gte('logged_at', ago30.toISOString()).order('logged_at'),
                supabase.from('exercise_sessions').select('id', { count:'exact' }).eq('user_id', userId),
                supabase.from('messages').select('id', { count:'exact' }).eq('user_id', userId).eq('sender_id', userId),
            ]);
            const data = moodRes.data || [];
            setMoodData(data);
            const uniqueDays = new Set(data.map(m => new Date(m.logged_at).toDateString())).size;
            let streak = 0;
            for (let i = 0; i < 30; i++) {
                const d = new Date(); d.setDate(d.getDate() - i);
                if (data.find(m => new Date(m.logged_at).toDateString() === d.toDateString())) streak++;
                else if (i > 0) break;
            }
            setStats({ days: uniqueDays, sessions: sessRes.count||0, messages: msgRes.count||0, streak });
        };
        fetchStats();
    }, [userId]);

    const avgMood    = moodData.length ? (moodData.reduce((a,m) => a+m.mood,0)/moodData.length).toFixed(1) : 0;
    const completion = Math.min(100, Math.round((stats.days/30)*100));

    const periodDays = [];
    for (let i = period-1; i >= 0; i--) {
        const d = new Date(); d.setDate(d.getDate() - i);
        const dayNames = ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
        const log = moodData.find(m => new Date(m.logged_at).toDateString() === d.toDateString());
        periodDays.push({ day: dayNames[d.getDay()], score: log?.mood||0, isToday: i === 0 });
    }

    const statCards = [
        { emoji:'📅', label:'Días activo',       value: stats.days,      sub:'este mes',        grad:'from-blue-500 to-blue-600' },
        { emoji:'⚡', label:'Ejercicios',         value: stats.sessions,  sub:'completados',     grad:'from-indigo-500 to-violet-500' },
        { emoji:'💬', label:'Mensajes enviados',  value: stats.messages,  sub:'a profesionales', grad:'from-cyan-500 to-blue-500' },
        { emoji:'🔥', label:'Racha actual',       value:`${stats.streak}d`, sub:'registro ánimo',grad:'from-orange-400 to-amber-500' },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 mb-1">📊 Mis Estadísticas</h1>
                <p className="text-blue-400 text-sm font-medium">Tu progreso y actividad en BetterMind.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {statCards.map((s, i) => (
                    <div key={i} className="bg-white rounded-3xl border border-blue-100 shadow-sm p-5 hover:shadow-md transition-shadow">
                        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${s.grad} flex items-center justify-center text-2xl mb-4 shadow-sm`}>{s.emoji}</div>
                        <p className="text-3xl font-bold text-slate-900">{s.value}</p>
                        <p className="text-sm font-bold text-slate-700 mt-0.5">{s.label}</p>
                        <p className="text-xs text-blue-400">{s.sub}</p>
                    </div>
                ))}
            </div>
            <div className="bg-white rounded-3xl border border-blue-100 shadow-sm p-6">
                <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
                    <h2 className="text-lg font-semibold text-slate-900">😊 Historial de Ánimo</h2>
                    <div className="flex gap-2">
                        {[7,14,30].map(p => (
                            <button key={p} onClick={() => setPeriod(p)}
                                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${period===p ? 'bg-blue-600 text-white shadow-sm' : 'bg-blue-50 text-blue-400 hover:bg-blue-100'}`}>
                                {p} días
                            </button>
                        ))}
                    </div>
                </div>
                {moodData.length === 0 ? (
                    <p className="text-blue-300 text-sm text-center py-10">Registra tu ánimo desde el Dashboard para ver la gráfica 📈</p>
                ) : (
                    <div className="flex items-end justify-around gap-1 overflow-x-auto" style={{ height:'130px' }}>
                        {periodDays.map((bar, i) => (
                            <div key={i} className="flex flex-col items-center gap-1 flex-1 min-w-[28px]">
                                <span className="text-sm">{bar.score > 0 ? MOODS.find(m => m.value === bar.score)?.icon : '·'}</span>
                                <div className="w-full bg-blue-50 rounded-full relative" style={{ height:'70px' }}>
                                    {bar.score > 0 && <div className={`w-full rounded-full absolute bottom-0 transition-all duration-500 ${bar.isToday ? 'bg-blue-600' : MOOD_BAR[bar.score]}`} style={{ height:`${(bar.score/5)*100}%` }} />}
                                </div>
                                {period <= 7 && <span className={`text-[10px] font-bold ${bar.isToday ? 'text-blue-600' : 'text-slate-400'}`}>{bar.day}</span>}
                            </div>
                        ))}
                    </div>
                )}
            </div>
            <div className="grid lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-3xl border border-blue-100 shadow-sm p-6">
                    <h2 className="text-lg font-semibold text-slate-900 mb-5">📋 Resumen del Mes</h2>
                    <div className="space-y-5">
                        {[
                            { label:'📅 Días con registro',       progress: completion, color:'from-blue-500 to-blue-600' },
                            { label:'😊 Ánimo promedio',           progress: Math.round((Number(avgMood)/5)*100), color:'from-indigo-400 to-violet-500' },
                            { label:'⚡ Ejercicios completados',   progress: Math.min(100, stats.sessions*10), color:'from-cyan-400 to-blue-500' },
                        ].map((goal, i) => (
                            <div key={i}>
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm font-semibold text-slate-700">{goal.label}</span>
                                    <span className={`text-xs font-bold ${goal.progress>=100 ? 'text-green-600' : 'text-blue-500'}`}>{goal.progress}%</span>
                                </div>
                                <div className="h-3 bg-blue-50 rounded-full overflow-hidden">
                                    <div className={`h-full rounded-full bg-gradient-to-r ${goal.color} transition-all duration-700`} style={{ width:`${goal.progress}%` }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="bg-white rounded-3xl border border-blue-100 shadow-sm p-6">
                    <h2 className="text-lg font-semibold text-slate-900 mb-5">🏆 Logros</h2>
                    <div className="space-y-3">
                        {[
                            { emoji:'🌱', label:'Primer registro',   desc:'Empezaste tu viaje',            done: moodData.length >= 1 },
                            { emoji:'🔥', label:'3 días seguidos',   desc:'Racha de 3 días',               done: stats.streak >= 3 },
                            { emoji:'⚡', label:'Primer ejercicio',  desc:'Completaste un ejercicio',       done: stats.sessions >= 1 },
                            { emoji:'💬', label:'Primer mensaje',    desc:'Contactaste a un profesional',   done: stats.messages >= 1 },
                            { emoji:'🏅', label:'7 días seguidos',   desc:'Racha de una semana',            done: stats.streak >= 7 },
                            { emoji:'🌟', label:'Mes activo',        desc:'30 días registrados',            done: stats.days >= 30 },
                        ].map((a, i) => (
                            <div key={i} className={`flex items-center gap-3 p-3 rounded-2xl transition-all ${a.done ? 'bg-blue-50 border border-blue-100' : 'opacity-40 bg-slate-50'}`}>
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl ${a.done ? 'bg-gradient-to-br from-blue-500 to-indigo-500 shadow-sm' : 'bg-slate-200'}`}>{a.emoji}</div>
                                <div>
                                    <p className="text-sm font-bold text-slate-800">{a.label}</p>
                                    <p className="text-xs text-slate-400">{a.desc}</p>
                                </div>
                                {a.done && <CheckCircle className="w-5 h-5 text-blue-500 ml-auto shrink-0" />}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-lg shadow-blue-300">
                <div>
                    <p className="text-blue-100 text-sm font-semibold mb-1">✨ Resumen General</p>
                    <p className="text-2xl font-bold">¡Vas muy bien, {userName}! 🎉</p>
                    <p className="text-blue-200 text-sm mt-1">Has estado activo {stats.days} días este mes.</p>
                </div>
                <div className="w-24 h-24 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center shrink-0">
                    <div className="text-center">
                        <p className="text-3xl font-bold">{completion}%</p>
                        <p className="text-blue-200 text-xs">del mes</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

// ─────────────────────────────────────────────────────────────────────────────
// DIARIO
// ─────────────────────────────────────────────────────────────────────────────
const DiarioSection = ({ userId }) => {
    const [entries, setEntries]   = useState([]);
    const [loading, setLoading]   = useState(true);
    const [writing, setWriting]   = useState(false);
    const [title, setTitle]       = useState('');
    const [content, setContent]   = useState('');
    const [mood, setMood]         = useState(null);
    const [saving, setSaving]     = useState(false);
    const [expanded, setExpanded] = useState(null);

    useEffect(() => { fetchEntries(); }, [userId]);

    const fetchEntries = async () => {
        const { data } = await supabase.from('journal_entries').select('*').eq('user_id', userId).order('created_at', { ascending: false });
        setEntries(data || []); setLoading(false);
    };

    const saveEntry = async () => {
        if (!content.trim()) return;
        setSaving(true);
        const { error } = await supabase.from('journal_entries').insert([{
            user_id: userId, title: title.trim() || `Entrada del ${new Date().toLocaleDateString('es-ES')}`, content: content.trim(), mood,
        }]);
        if (!error) { setTitle(''); setContent(''); setMood(null); setWriting(false); fetchEntries(); }
        setSaving(false);
    };

    const deleteEntry = async (id) => { await supabase.from('journal_entries').delete().eq('id', id); fetchEntries(); };

    if (loading) return <Spinner />;

    const PROMPTS = [
        '¿Cuál fue el mejor momento de hoy?', '¿Qué aprendiste hoy sobre ti mismo?',
        '¿Qué te generó estrés hoy y cómo lo manejaste?', '¿Qué tres cosas agradeces hoy?',
        '¿Cómo describirías tu energía hoy?', '¿Qué quieres mejorar mañana?',
    ];
    const todayPrompt = PROMPTS[new Date().getDay() % PROMPTS.length];

    return (
        <div className="space-y-6">
            <div className="flex items-end justify-between gap-4 flex-wrap">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 mb-1">📓 Diario Personal</h1>
                    <p className="text-blue-400 text-sm font-medium">Escribe, reflexiona y crece.</p>
                </div>
                <button onClick={() => { setWriting(true); setExpanded(null); }}
                    className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold px-5 py-2.5 rounded-2xl text-sm transition-all shadow-md shadow-blue-200">
                    <Plus className="w-4 h-4" /> Nueva entrada
                </button>
            </div>

            {!writing && (
                <div className="bg-gradient-to-r from-indigo-500 to-violet-500 rounded-2xl p-5 flex items-center gap-4 text-white shadow-md">
                    <div className="text-3xl">💭</div>
                    <div>
                        <p className="text-xs font-bold uppercase tracking-widest opacity-70 mb-0.5">Reflexión del día</p>
                        <p className="font-semibold text-sm">{todayPrompt}</p>
                    </div>
                    <button onClick={() => { setWriting(true); setContent(todayPrompt + '\n\n'); }}
                        className="ml-auto bg-white/20 hover:bg-white/30 font-bold text-xs px-4 py-2 rounded-xl transition-all shrink-0">
                        Responder ✍️
                    </button>
                </div>
            )}

            {writing && (
                <div className="bg-white rounded-3xl border border-blue-100 shadow-sm p-6 space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-bold text-slate-900">✍️ Nueva entrada</h2>
                        <button onClick={() => setWriting(false)} className="text-slate-300 hover:text-slate-500"><X className="w-5 h-5" /></button>
                    </div>
                    <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Título (opcional)"
                        className="w-full text-sm bg-blue-50 border border-blue-200 rounded-2xl px-4 py-3 focus:ring-2 focus:ring-blue-300 focus:outline-none placeholder:text-blue-200 font-semibold" />
                    <textarea rows={6} value={content} onChange={e => setContent(e.target.value)} placeholder="¿Qué tienes en mente hoy?..."
                        className="w-full text-sm bg-blue-50 border border-blue-200 rounded-2xl px-4 py-3 focus:ring-2 focus:ring-blue-300 focus:outline-none resize-none placeholder:text-blue-200 leading-relaxed" />
                    <div>
                        <p className="text-xs font-bold text-blue-400 mb-3">¿Cómo te sientes al escribir esto?</p>
                        <div className="flex gap-3">
                            {MOODS.map(m => (
                                <button key={m.value} onClick={() => setMood(m.value)}
                                    className={`flex flex-col items-center gap-1 p-2 rounded-2xl border-2 transition-all flex-1 ${mood===m.value ? `${m.color} scale-105` : 'border-blue-100 bg-blue-50 opacity-60 hover:opacity-100'}`}>
                                    <span className="text-xl">{m.icon}</span>
                                    <span className="text-[10px] font-bold text-slate-600 hidden sm:block">{m.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="flex gap-3 justify-end pt-2">
                        <button onClick={() => setWriting(false)} className="px-4 py-2 text-sm text-slate-400 hover:text-slate-600 font-semibold">Cancelar</button>
                        <button onClick={saveEntry} disabled={saving || !content.trim()}
                            className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 text-white font-bold text-sm rounded-xl transition-all shadow-sm">
                            {saving ? '⏳ Guardando...' : '💾 Guardar entrada'}
                        </button>
                    </div>
                </div>
            )}

            {entries.length === 0 && !writing ? (
                <div className="bg-white rounded-3xl border border-blue-100 shadow-sm p-16 text-center">
                    <div className="text-6xl mb-4">📓</div>
                    <p className="text-slate-600 font-bold text-lg">Aún no tienes entradas</p>
                    <p className="text-slate-400 text-sm mt-2">Escribe tu primera reflexión para empezar tu diario.</p>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 gap-4">
                    {entries.map((entry) => {
                        const moodObj = MOODS.find(m => m.value === entry.mood);
                        const isOpen  = expanded === entry.id;
                        return (
                            <div key={entry.id} className="bg-white rounded-3xl border border-blue-100 shadow-sm overflow-hidden hover:shadow-md transition-all">
                                <div className="p-5 cursor-pointer" onClick={() => setExpanded(isOpen ? null : entry.id)}>
                                    <div className="flex items-start justify-between gap-3 mb-3">
                                        <div className="flex items-center gap-2 flex-1 min-w-0">
                                            {moodObj && <span className="text-xl shrink-0">{moodObj.icon}</span>}
                                            <h3 className="font-bold text-slate-900 text-sm truncate">{entry.title}</h3>
                                        </div>
                                        <span className="text-xs text-blue-300 font-semibold shrink-0">
                                            {new Date(entry.created_at).toLocaleDateString('es-ES', { day:'numeric', month:'short' })}
                                        </span>
                                    </div>
                                    <p className={`text-slate-500 text-sm leading-relaxed ${isOpen ? '' : 'line-clamp-3'}`}>{entry.content}</p>
                                </div>
                                {isOpen && (
                                    <div className="px-5 pb-4 border-t border-blue-50 pt-3 flex justify-end">
                                        <button onClick={() => deleteEntry(entry.id)} className="text-xs text-red-400 hover:text-red-600 font-semibold flex items-center gap-1 transition-colors">
                                            <X size={12} /> Eliminar entrada
                                        </button>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

// ─────────────────────────────────────────────────────────────────────────────
// EJERCICIOS
// ─────────────────────────────────────────────────────────────────────────────
const EjerciciosSection = ({ userId }) => {
    const [activeEx, setActiveEx] = useState(null);
    const [timer, setTimer]       = useState(0);
    const [running, setRunning]   = useState(false);
    const [phase, setPhase]       = useState('inhale');
    const [sessions, setSessions] = useState([]);
    const intervalRef = useRef(null);

    const exercises = [
        { id:'breathing',  emoji:'🌬️', grad:'from-blue-400 to-cyan-400',    title:'Respiración 4-7-8',   desc:'Inhala 4s, sostén 7s, exhala 8s. Reduce la ansiedad.',         duration:'3 min',  benefit:'😴 Mejora el sueño' },
        { id:'meditation', emoji:'🧘', grad:'from-indigo-400 to-violet-500', title:'Meditación Guiada',   desc:'Relajación guiada para calmar la mente y el cuerpo.',           duration:'10 min', benefit:'🧠 Reduce el estrés' },
        { id:'grounding',  emoji:'🌿', grad:'from-teal-400 to-cyan-500',     title:'Técnica 5-4-3-2-1',   desc:'Conecta con tus sentidos para salir de la ansiedad.',           duration:'5 min',  benefit:'⚡ Calma inmediata' },
        { id:'stretching', emoji:'🤸', grad:'from-blue-500 to-indigo-500',   title:'Relajación Muscular', desc:'Ejercicios de relajación muscular progresiva para liberar tensión.', duration:'7 min', benefit:'💪 Libera tensión' },
    ];

    useEffect(() => {
        const fetchSessions = async () => {
            if (!userId) return;
            const { data } = await supabase.from('exercise_sessions').select('*').eq('user_id', userId).order('created_at', { ascending: false }).limit(5);
            setSessions(data || []);
        };
        fetchSessions();
    }, [userId, activeEx]);

    useEffect(() => {
        if (running) { intervalRef.current = setInterval(() => setTimer(t => t+1), 1000); }
        else { clearInterval(intervalRef.current); }
        return () => clearInterval(intervalRef.current);
    }, [running]);

    useEffect(() => {
        if (activeEx?.id !== 'breathing' || !running) return;
        const t = timer % 19;
        if (t < 4) setPhase('inhale');
        else if (t < 11) setPhase('hold');
        else setPhase('exhale');
    }, [timer, running, activeEx]);

    const stopExercise = async () => {
        if (activeEx && userId && timer >= 10) {
            await supabase.from('exercise_sessions').insert([{ user_id: userId, exercise_type: activeEx.id, duration_seconds: timer }]);
        }
        setRunning(false); setTimer(0); setActiveEx(null); setPhase('inhale');
    };

    const fmt = s => `${Math.floor(s/60).toString().padStart(2,'0')}:${(s%60).toString().padStart(2,'0')}`;

    const phaseInfo = {
        inhale: { label:'🫁 Inhala...', color:'text-blue-600',   scale:'scale-125' },
        hold:   { label:'⏸️ Sostén...',  color:'text-indigo-600', scale:'scale-125' },
        exhale: { label:'💨 Exhala...',  color:'text-cyan-600',   scale:'scale-75'  },
    };

    if (activeEx) return (
        <div className="space-y-6">
            <button onClick={stopExercise} className="flex items-center gap-2 text-blue-400 hover:text-blue-600 text-sm font-bold transition-colors">
                <X className="w-4 h-4" /> Terminar ejercicio
            </button>
            <div className="bg-white rounded-3xl border border-blue-100 shadow-sm p-10 text-center">
                {activeEx.id === 'breathing' && (
                    <>
                        <div className="flex items-center justify-center mb-8">
                            <div className={`w-40 h-40 rounded-full bg-blue-100 flex items-center justify-center transition-transform duration-1000 ${running ? phaseInfo[phase].scale : 'scale-100'}`}>
                                <div className="w-28 h-28 rounded-full bg-blue-200 flex items-center justify-center">
                                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-200">
                                        <span className="text-3xl">🌬️</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {running && <p className={`text-2xl font-bold mb-3 ${phaseInfo[phase].color}`}>{phaseInfo[phase].label}</p>}
                        <p className="text-xs text-blue-300 font-semibold mb-6">4s inhala · 7s sostén · 8s exhala</p>
                    </>
                )}
                {activeEx.id === 'meditation' && (
                    <>
                        <div className="text-6xl mb-6">🧘</div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-6">Meditación Guiada</h2>
                        <div className="space-y-3 text-left max-w-md mx-auto mb-8">
                            {['Siéntate cómodamente con la espalda recta.','Cierra los ojos suavemente.','Respira de forma natural. Solo observa.','Si tu mente divaga, regresa a tu respiración.','Permanece aquí el tiempo que necesites.'].map((s, i) => (
                                <div key={i} className="flex gap-3 p-3 bg-indigo-50 rounded-2xl border border-indigo-100">
                                    <span className="w-7 h-7 bg-gradient-to-br from-indigo-400 to-violet-500 text-white rounded-full flex items-center justify-center text-xs font-bold shrink-0">{i+1}</span>
                                    <p className="text-slate-700 text-sm">{s}</p>
                                </div>
                            ))}
                        </div>
                    </>
                )}
                {activeEx.id === 'grounding' && (
                    <>
                        <div className="text-6xl mb-6">🌿</div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-6">Técnica 5-4-3-2-1</h2>
                        <div className="space-y-3 text-left max-w-md mx-auto mb-8">
                            {[{n:5,e:'👁️',s:'Mira',d:'5 cosas que puedes VER a tu alrededor.'},{n:4,e:'✋',s:'Toca',d:'4 cosas que puedes TOCAR ahora mismo.'},{n:3,e:'👂',s:'Escucha',d:'3 cosas que puedes ESCUCHAR.'},{n:2,e:'👃',s:'Huele',d:'2 cosas que puedes OLER.'},{n:1,e:'👅',s:'Saborea',d:'1 cosa que puedes SABOREAR.'}].map((step, i) => (
                                <div key={i} className="flex items-center gap-4 p-4 bg-blue-50 rounded-2xl border border-blue-100">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 text-white flex items-center justify-center font-bold text-lg shrink-0">{step.n}</div>
                                    <div><p className="font-bold text-slate-900 text-sm">{step.e} {step.s}</p><p className="text-slate-500 text-sm">{step.d}</p></div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
                {activeEx.id === 'stretching' && (
                    <>
                        <div className="text-6xl mb-6">🤸</div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-6">Relajación Muscular Progresiva</h2>
                        <div className="space-y-3 text-left max-w-md mx-auto mb-8">
                            {['Aprieta los puños 5s → relaja completamente.','Tensa los hombros hacia las orejas 5s → suelta.','Aprieta el abdomen 5s → respira y libera.','Tensa las piernas 5s → déjalas caer.','Siente cómo tu cuerpo se hunde en calma.'].map((s, i) => (
                                <div key={i} className="flex gap-3 p-3 bg-blue-50 rounded-2xl border border-blue-100">
                                    <span className="w-7 h-7 bg-gradient-to-br from-blue-500 to-cyan-500 text-white rounded-full flex items-center justify-center text-xs font-bold shrink-0">{i+1}</span>
                                    <p className="text-slate-700 text-sm">{s}</p>
                                </div>
                            ))}
                        </div>
                    </>
                )}
                <p className="text-5xl font-bold text-slate-900 mb-6 font-mono">{fmt(timer)}</p>
                <div className="flex gap-4 justify-center">
                    <button onClick={() => setRunning(r => !r)}
                        className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold px-8 py-3 rounded-2xl transition-all shadow-md shadow-blue-200">
                        {running ? <><PauseCircle className="w-5 h-5" /> Pausar</> : <><PlayCircle className="w-5 h-5" /> Comenzar</>}
                    </button>
                    <button onClick={() => { setTimer(0); setRunning(false); setPhase('inhale'); }}
                        className="flex items-center gap-2 text-blue-400 hover:text-blue-600 font-bold px-4 py-3 rounded-2xl border border-blue-100 transition-colors hover:bg-blue-50">
                        <RotateCcw className="w-4 h-4" /> Reiniciar
                    </button>
                </div>
            </div>
        </div>
    );

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 mb-1">⚡ Ejercicios</h1>
                <p className="text-blue-400 text-sm font-medium">Herramientas para tu bienestar mental.</p>
            </div>
            <div className="grid md:grid-cols-2 gap-5">
                {exercises.map((ex) => (
                    <div key={ex.id} className="bg-white p-6 rounded-3xl border border-blue-100 shadow-sm hover:shadow-md transition-all group flex flex-col">
                        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${ex.grad} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform shadow-sm`}>{ex.emoji}</div>
                        <h3 className="text-lg font-bold text-slate-900 mb-1">{ex.title}</h3>
                        <p className="text-slate-400 text-sm mb-3 flex-1">{ex.desc}</p>
                        <div className="flex items-center gap-2 mb-5">
                            <span className="text-xs font-bold text-blue-400 bg-blue-50 px-3 py-1 rounded-full border border-blue-100 flex items-center gap-1"><Clock className="w-3 h-3" />{ex.duration}</span>
                            <span className="text-xs font-bold text-indigo-500 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">{ex.benefit}</span>
                        </div>
                        <button onClick={() => { setActiveEx(ex); setTimer(0); setRunning(false); }}
                            className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-2xl transition-all shadow-sm shadow-blue-200">
                            🚀 Empezar ejercicio
                        </button>
                    </div>
                ))}
            </div>
            {sessions.length > 0 && (
                <div className="bg-white rounded-3xl border border-blue-100 shadow-sm p-6">
                    <h2 className="text-lg font-semibold text-slate-900 mb-5">📋 Historial reciente</h2>
                    <div className="space-y-3">
                        {sessions.map((s, i) => {
                            const ex = exercises.find(e => e.id === s.exercise_type);
                            return (
                                <div key={i} className="flex items-center gap-4 p-3 bg-blue-50 rounded-2xl border border-blue-100">
                                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${ex?.grad||'from-blue-400 to-blue-600'} flex items-center justify-center text-lg shadow-sm`}>{ex?.emoji||'⚡'}</div>
                                    <div className="flex-1">
                                        <p className="text-sm font-bold text-slate-800">{ex?.title||s.exercise_type}</p>
                                        <p className="text-xs text-blue-400">{fmt(s.duration_seconds)} · {new Date(s.created_at).toLocaleDateString('es-ES',{day:'numeric',month:'short'})}</p>
                                    </div>
                                    <CheckCircle className="w-5 h-5 text-blue-400 shrink-0" />
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
};

// ─────────────────────────────────────────────────────────────────────────────
// RECURSOS (SECCIÓN COMPLETA)
// ─────────────────────────────────────────────────────────────────────────────
const RecursosSection = () => {
    const [search, setSearch]       = useState('');
    const [catFilter, setCatFilter] = useState('all');
    const [saved, setSaved]         = useState([]);

    const CATEGORIES = [
        { id:'all',        label:'Todos',      emoji:'🌐' },
        { id:'ansiedad',   label:'Ansiedad',   emoji:'😰' },
        { id:'meditacion', label:'Meditación', emoji:'🧘' },
        { id:'autoestima', label:'Autoestima', emoji:'💪' },
        { id:'sueno',      label:'Sueño',      emoji:'😴' },
        { id:'relaciones', label:'Relaciones', emoji:'❤️' },
    ];

    const RESOURCES = [
        { id:1, type:'articulo', emoji:'📄', grad:'from-blue-400 to-blue-600',    title:'¿Qué es la ansiedad y cómo manejarla?',      desc:'Guía completa sobre tipos de ansiedad y técnicas basadas en evidencia.',                       cat:'ansiedad',   time:'8 min',  rating:4.8 },
        { id:2, type:'audio',    emoji:'🎧', grad:'from-indigo-400 to-violet-500', title:'Meditación para principiantes — 10 minutos',  desc:'Sesión guiada ideal para quienes comienzan. Reduce el estrés.',                              cat:'meditacion', time:'10 min', rating:4.9 },
        { id:3, type:'video',    emoji:'🎬', grad:'from-cyan-400 to-blue-500',     title:'Cómo construir autoestima sólida',             desc:'Video sobre los pilares de la autoestima y ejercicios prácticos para fortalecerla.',           cat:'autoestima', time:'15 min', rating:4.7 },
        { id:4, type:'articulo', emoji:'📄', grad:'from-blue-500 to-indigo-500',   title:'Higiene del sueño: 10 hábitos esenciales',    desc:'Mejora la calidad de tu sueño con cambios simples en tu rutina nocturna.',                    cat:'sueno',      time:'6 min',  rating:4.6 },
        { id:5, type:'guia',     emoji:'📋', grad:'from-teal-400 to-cyan-500',     title:'Guía de comunicación en relaciones',           desc:'Aprende a expresar tus emociones y construir relaciones más saludables.',                     cat:'relaciones', time:'12 min', rating:4.5 },
        { id:6, type:'audio',    emoji:'🎧', grad:'from-violet-400 to-purple-600', title:'Respiración para dormir mejor',                desc:'Técnica 4-7-8 guiada para relajar el sistema nervioso antes de dormir.',                    cat:'sueno',      time:'7 min',  rating:4.9 },
        { id:7, type:'articulo', emoji:'📄', grad:'from-blue-400 to-cyan-500',     title:'El poder del autocuidado diario',              desc:'Por qué el autocuidado no es egoísmo y cómo integrarlo en tu rutina.',                       cat:'autoestima', time:'5 min',  rating:4.7 },
        { id:8, type:'guia',     emoji:'📋', grad:'from-indigo-500 to-blue-600',   title:'Técnicas de grounding para ansiedad',          desc:'Ejercicios prácticos para cuando sientes que pierdes el control. Funcionan en segundos.',    cat:'ansiedad',   time:'4 min',  rating:4.9 },
    ];

    const typeName = { articulo:'Artículo', audio:'Audio', video:'Video', guia:'Guía' };

    const filtered = RESOURCES.filter(r => {
        const matchCat    = catFilter === 'all' || r.cat === catFilter;
        const matchSearch = r.title.toLowerCase().includes(search.toLowerCase()) || r.desc.toLowerCase().includes(search.toLowerCase());
        return matchCat && matchSearch;
    });

    const toggleSave = (id) => setSaved(prev => prev.includes(id) ? prev.filter(s => s!==id) : [...prev,id]);

    const emergencyContacts = [
        { emoji:'📞', name:'Línea de Crisis IMSS',       number:'800 890 0024', desc:'Atención 24/7, México' },
        { emoji:'💬', name:'SAPTEL',                      number:'55 5259-8121', desc:'Crisis y apoyo emocional' },
        { emoji:'🆘', name:'CONAFE Apoyo Emocional',      number:'800 290 0024', desc:'Apoyo psicológico gratuito' },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 mb-1">📚 Recursos</h1>
                <p className="text-blue-400 text-sm font-medium">Artículos, audios y guías para tu bienestar.</p>
            </div>

            <div className="relative">
                <Search className="w-5 h-5 text-blue-300 absolute left-4 top-1/2 -translate-y-1/2" />
                <input value={search} onChange={e => setSearch(e.target.value)}
                    placeholder="Buscar recursos, temas, técnicas..."
                    className="w-full pl-12 pr-4 py-3.5 bg-white border border-blue-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 shadow-sm placeholder:text-blue-200 font-medium" />
            </div>

            <div className="flex gap-2 flex-wrap">
                {CATEGORIES.map(cat => (
                    <button key={cat.id} onClick={() => setCatFilter(cat.id)}
                        className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold transition-all ${catFilter===cat.id ? 'bg-blue-600 text-white shadow-sm shadow-blue-200' : 'bg-white text-blue-400 border border-blue-100 hover:border-blue-300 hover:text-blue-600'}`}>
                        {cat.emoji} {cat.label}
                    </button>
                ))}
            </div>

            {filtered.length === 0 ? (
                <div className="bg-white rounded-3xl border border-blue-100 p-16 text-center">
                    <div className="text-5xl mb-3">🔍</div>
                    <p className="text-slate-500 font-bold">No hay resultados para "{search}"</p>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 gap-5">
                    {filtered.map(r => (
                        <div key={r.id} className="bg-white rounded-3xl border border-blue-100 shadow-sm overflow-hidden hover:shadow-md transition-all group">
                            <div className={`h-1.5 bg-gradient-to-r ${r.grad}`} />
                            <div className="p-6">
                                <div className="flex items-start justify-between gap-3 mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${r.grad} flex items-center justify-center text-xl shadow-sm shrink-0`}>{r.emoji}</div>
                                        <span className="text-xs font-bold text-blue-400 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100">{typeName[r.type]}</span>
                                    </div>
                                    <button onClick={() => toggleSave(r.id)}
                                        className={`shrink-0 p-2 rounded-xl transition-all ${saved.includes(r.id) ? 'bg-blue-100 text-blue-600' : 'text-slate-300 hover:text-blue-400 hover:bg-blue-50'}`}>
                                        <Bookmark className="w-4 h-4" />
                                    </button>
                                </div>
                                <h3 className="font-bold text-slate-900 text-sm mb-2 leading-snug">{r.title}</h3>
                                <p className="text-slate-400 text-xs leading-relaxed mb-4 line-clamp-2">{r.desc}</p>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <span className="text-xs font-semibold text-blue-300 flex items-center gap-1"><Clock className="w-3 h-3" />{r.time}</span>
                                        <span className="text-xs font-semibold text-amber-400">⭐ {r.rating}</span>
                                    </div>
                                    <button className="flex items-center gap-1.5 px-4 py-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs rounded-full transition-all shadow-sm">
                                        {r.type==='audio' ? '▶️ Escuchar' : r.type==='video' ? '▶️ Ver' : '📖 Leer'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {saved.length > 0 && (
                <div className="bg-blue-50 rounded-3xl border border-blue-100 p-5">
                    <h3 className="text-sm font-bold text-blue-700 mb-3">🔖 Guardados ({saved.length})</h3>
                    <div className="flex gap-2 flex-wrap">
                        {saved.map(id => {
                            const r = RESOURCES.find(x => x.id===id);
                            return r ? (
                                <div key={id} className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl border border-blue-100 text-xs font-semibold text-blue-600">
                                    {r.emoji} {r.title.slice(0,30)}...
                                    <button onClick={() => toggleSave(id)} className="text-blue-300 hover:text-red-400 ml-1"><X size={10} /></button>
                                </div>
                            ) : null;
                        })}
                    </div>
                </div>
            )}

            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-6 text-white shadow-lg shadow-blue-300">
                <div className="flex items-center gap-3 mb-5">
                    <span className="text-2xl">🆘</span>
                    <div>
                        <p className="font-bold text-lg">Líneas de Apoyo en Crisis</p>
                        <p className="text-blue-200 text-sm">Si estás en un momento difícil, hay ayuda disponible ahora mismo.</p>
                    </div>
                </div>
                <div className="grid sm:grid-cols-3 gap-4">
                    {emergencyContacts.map((c, i) => (
                        <div key={i} className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 hover:bg-white/20 transition-all cursor-pointer">
                            <div className="text-2xl mb-2">{c.emoji}</div>
                            <p className="font-bold text-sm">{c.name}</p>
                            <p className="text-blue-200 font-mono text-sm mt-1">{c.number}</p>
                            <p className="text-blue-300 text-xs mt-1">{c.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// ─────────────────────────────────────────────────────────────────────────────
// DASHBOARD PRINCIPAL
// ─────────────────────────────────────────────────────────────────────────────
const DashboardUser = () => {
    const { user } = useAuth();
    const userName = user?.user_metadata?.full_name?.split(' ')[0] || user?.email?.split('@')[0] || 'Usuario';
    const [activeTab, setActiveTab] = useState('dashboard');
    const [unreadCount, setUnreadCount] = useState(0);

    useEffect(() => {
        const fetchUnread = async () => {
            if (!user) return;
            const { count } = await supabase.from('messages').select('*', { count:'exact', head:true })
                .eq('user_id', user.id).eq('is_read', false).neq('sender_id', user.id);
            setUnreadCount(count || 0);
        };
        fetchUnread();
    }, [user]);

    const sidebarLinks = [
        { id:'dashboard', label:'Dashboard',      emoji:'🏠' },
        { id:'mensajes',  label:'Mensajes',        emoji:'💬', badge: unreadCount },
        { id:'progress',  label:'Mi Progreso',     emoji:'📈' },
        { id:'stats',     label:'Estadísticas',    emoji:'📊' },
        { id:'exercises', label:'Ejercicios',      emoji:'⚡' },
        { id:'journal',   label:'Diario Personal', emoji:'📓' },
        { id:'resources', label:'Recursos',        emoji:'📚' },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-blue-100 flex font-sans">
            <aside className="w-64 bg-white/80 backdrop-blur-md border-r border-blue-100 flex-col hidden md:flex shadow-sm">
                <div className="h-20 flex items-center px-6 border-b border-blue-50">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-lg shadow-sm shadow-blue-200">🧠</div>
                        <span className="text-xl font-bold tracking-tight text-slate-900">BetterMind</span>
                    </div>
                </div>
                <div className="flex-1 py-5 flex flex-col gap-1 px-3">
                    {sidebarLinks.map((item) => {
                        const isActive = activeTab === item.id;
                        return (
                            <button key={item.id} onClick={() => setActiveTab(item.id)}
                                className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all text-sm font-bold ${isActive
                                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-200'
                                    : 'text-slate-500 hover:bg-blue-50 hover:text-blue-700'}`}>
                                <span className="text-base">{item.emoji}</span>
                                {item.label}
                                {item.badge > 0 && <span className="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">{item.badge}</span>}
                            </button>
                        );
                    })}
                </div>
                <div className="p-3 border-t border-blue-50 space-y-1">
                    <button className="flex items-center gap-3 px-4 py-3 w-full rounded-2xl text-sm font-bold text-slate-500 hover:bg-blue-50 hover:text-blue-700 transition-all">
                        <span className="text-base">👤</span> Perfil
                    </button>
                    <button className="flex items-center gap-3 px-4 py-3 w-full rounded-2xl text-sm font-bold text-slate-500 hover:bg-blue-50 hover:text-blue-700 transition-all">
                        <span className="text-base">⚙️</span> Configuración
                    </button>
                    <DeleteAccountButton role="user" />
                </div>
            </aside>

            <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <header className="h-20 bg-white/80 backdrop-blur-md border-b border-blue-100 px-8 flex items-center justify-between sticky top-0 z-10 shadow-sm">
                    <div className="max-w-md w-full relative hidden sm:block">
                        <Search className="w-4 h-4 text-blue-300 absolute left-4 top-1/2 -translate-y-1/2" />
                        <input type="text" placeholder="Buscar recursos, ejercicios..."
                            className="w-full pl-11 pr-4 py-2.5 bg-blue-50 border border-blue-100 rounded-full text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none placeholder:text-blue-300 font-medium" />
                    </div>
                    <div className="flex items-center gap-4 ml-auto">
                        <button onClick={() => setActiveTab('mensajes')} className="relative p-2 rounded-xl hover:bg-blue-50 transition-colors">
                            <Bell className="w-5 h-5 text-blue-400" />
                            {unreadCount > 0 && <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />}
                        </button>
                        <div className="flex items-center gap-3 pl-4 border-l border-blue-100">
                            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white font-bold text-sm shadow-sm">
                                {userName.charAt(0).toUpperCase()}
                            </div>
                            <span className="text-sm font-bold text-slate-700 hidden sm:block">{userName}</span>
                        </div>
                    </div>
                </header>

                <div className="flex-1 overflow-auto p-8">
                    <div className="max-w-5xl mx-auto space-y-8">
                        {activeTab === 'dashboard'  && <DashboardHome userName={userName} userId={user?.id} setActiveTab={setActiveTab} />}
                        {activeTab === 'mensajes'   && <MensajesSection userId={user?.id} />}
                        {activeTab === 'progress'   && <ProgresoSection userId={user?.id} userName={userName} />}
                        {activeTab === 'stats'      && <StatsSection userName={userName} userId={user?.id} />}
                        {activeTab === 'exercises'  && <EjerciciosSection userId={user?.id} />}
                        {activeTab === 'journal'    && <DiarioSection userId={user?.id} />}
                        {activeTab === 'resources'  && <RecursosSection />}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default DashboardUser;
