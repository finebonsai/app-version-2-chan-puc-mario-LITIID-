import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../utils/supabase';
import { ArrowLeft, MapPin, Award, MessageCircle, BookOpen, Clock } from 'lucide-react';
import MessageForm from '../components/MessageForm';
import { useAuth } from '../context/AuthContext';

const ProfessionalDetail = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const [professional, setProfessional] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfessional = async () => {
            try {
                const { data, error } = await supabase
                    .from('professionals')
                    .select('*, users(full_name, email, avatar_url), blogs(*)')
                    .eq('id', id)
                    .single();

                if (error) throw error;
                setProfessional(data);
            } catch (error) {
                console.error("Error fetching professional details:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProfessional();
    }, [id]);

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen bg-slate-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    if (!professional) {
        return (
            <div className="max-w-3xl mx-auto px-4 py-12 text-center">
                <h2 className="text-2xl font-bold text-slate-900">Profesional no encontrado.</h2>
                <Link to="/professionals" className="text-blue-600 hover:underline mt-4 inline-block">Volver a profesionales</Link>
            </div>
        );
    }

    const initials = professional.users?.full_name?.split(' ').map(w => w[0]).slice(0, 2).join('') || 'P';

    return (
        <div className="bg-slate-50 min-h-screen">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <Link to="/professionals" className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800 mb-8">
                    <ArrowLeft size={16} className="mr-1.5" />
                    Volver a profesionales
                </Link>

                {/* Profile Card */}
                <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden mb-8">
                    <div className="h-28 bg-gradient-to-r from-blue-600 to-blue-400"></div>
                    <div className="px-8 pb-8">
                        <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-12 mb-6">
                            <div className="w-24 h-24 rounded-2xl bg-white border-4 border-white shadow-md flex items-center justify-center text-blue-600 font-bold text-3xl">
                                {initials}
                            </div>
                            <div className="pb-1">
                                <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide bg-blue-50 px-3 py-1 rounded-full">
                                    {professional.specialty}
                                </span>
                                <h1 className="text-2xl font-bold text-slate-900 mt-2">
                                    {professional.users?.full_name}
                                </h1>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-4 text-sm text-slate-500 mb-6">
                            {professional.location && (
                                <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-full">
                                    <MapPin size={14} className="text-slate-400" />
                                    {professional.location}
                                </div>
                            )}
                            {professional.experience_years && (
                                <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-full">
                                    <Award size={14} className="text-slate-400" />
                                    {professional.experience_years} años de experiencia
                                </div>
                            )}
                            {professional.hourly_rate && (
                                <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-full">
                                    <Clock size={14} className="text-slate-400" />
                                    ${professional.hourly_rate}/hora
                                </div>
                            )}
                        </div>

                        <p className="text-slate-600 leading-relaxed">
                            {professional.bio || 'Sin biografía disponible.'}
                        </p>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Contact Section */}
                    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8">
                        <h2 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                            <div className="w-8 h-8 bg-blue-50 rounded-xl flex items-center justify-center">
                                <MessageCircle size={16} className="text-blue-600" />
                            </div>
                            Contactar
                        </h2>
                        <p className="text-sm text-slate-500 mb-6">
                            Envía tu consulta y el profesional te responderá a la brevedad.
                        </p>
                        {user ? (
                            <MessageForm professionalId={professional.id} />
                        ) : (
                            <div className="bg-slate-50 rounded-2xl p-6 text-center">
                                <span className="text-4xl mb-3 block">🔒</span>
                                <p className="text-slate-600 mb-4 text-sm">Para enviar mensajes, debes iniciar sesión.</p>
                                <Link
                                    to="/login"
                                    className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-2.5 rounded-xl text-sm transition-colors"
                                >
                                    Iniciar Sesión
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Recent Articles */}
                    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8">
                        <h2 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                            <div className="w-8 h-8 bg-purple-50 rounded-xl flex items-center justify-center">
                                <BookOpen size={16} className="text-purple-600" />
                            </div>
                            Artículos Publicados
                        </h2>
                        <p className="text-sm text-slate-500 mb-6">
                            Contenido escrito por este profesional.
                        </p>
                        {professional.blogs && professional.blogs.length > 0 ? (
                            <ul className="space-y-4">
                                {professional.blogs.slice(0, 4).map(blog => (
                                    <li key={blog.id} className="group">
                                        <Link
                                            to={`/blogs/${blog.id}`}
                                            className="block p-4 bg-slate-50 rounded-2xl hover:bg-blue-50 transition-colors"
                                        >
                                            <span className="text-slate-800 group-hover:text-blue-700 font-medium text-sm block mb-1">
                                                {blog.title}
                                            </span>
                                            <span className="text-xs text-slate-400">
                                                {new Date(blog.published_at).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}
                                            </span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <div className="text-center py-8">
                                <span className="text-4xl mb-3 block opacity-40">📝</span>
                                <p className="text-slate-500 text-sm">Este profesional no ha publicado artículos aún.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfessionalDetail;