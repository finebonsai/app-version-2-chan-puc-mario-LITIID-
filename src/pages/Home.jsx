import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BookOpen, User, MessageCircle, ArrowRight } from 'lucide-react';

const Home = () => {
    const { user, role } = useAuth();

    return (
        <div className="bg-slate-50 min-h-screen">
            {/* Hero Section */}
            <div className="relative bg-slate-900 overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2000&auto=format&fit=crop"
                    alt="Meditación"
                    className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-overlay"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-transparent to-transparent"></div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-40 flex flex-col items-center sm:items-start">
                    <div className="flex items-center gap-3 mb-8 sm:mb-12">
                        <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-md">
                            <span className="text-2xl">🌿</span>
                        </div>
                        <span className="text-3xl font-semibold tracking-tight text-white">BetterMind</span>
                    </div>

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white max-w-3xl leading-tight mb-6 text-center sm:text-left">
                        Tu salud mental al alcance de tus manos.
                    </h1>

                    <p className="text-lg md:text-xl text-slate-200 max-w-2xl mb-10 text-center sm:text-left leading-relaxed">
                        Conecta con profesionales, encuentra tu paz interior y alcanza el equilibrio perfecto. BetterMind es tu santuario digital para el bienestar.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                        {!user ? (
                            <Link
                                to="/register"
                                className="group flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all shadow-lg shadow-blue-600/30 w-full sm:w-auto"
                            >
                                Empieza tu viaje hoy
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        ) : (
                            <>
                                <Link
                                    to={role === 'professional' ? '/dashboard/professional' : '/dashboard/user'}
                                    className="group flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all shadow-lg shadow-blue-600/30 w-full sm:w-auto"
                                >
                                    Ir a mi Dashboard
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </Link>
                                <Link
                                    to="/professionals"
                                    className="flex items-center justify-center bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-xl font-semibold text-lg transition-all w-full sm:w-auto"
                                >
                                    Buscar Profesionales
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-blue-600 font-semibold tracking-wide uppercase text-sm mb-2">Por qué BetterMind</h2>
                        <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900">
                            Una ruta clara hacia una mejor versión de ti
                        </h3>
                    </div>

                    <div className="grid md:grid-cols-3 gap-10">
                        {/* Feature 1 */}
                        <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:shadow-lg transition-all group">
                            <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <BookOpen className="w-7 h-7" />
                            </div>
                            <h4 className="text-xl font-bold text-slate-900 mb-3">Recursos Diarios</h4>
                            <p className="text-slate-600 leading-relaxed">
                                Accede a cientos de artículos, meditaciones guiadas y ejercicios de respiración validados por expertos.
                            </p>
                        </div>

                        {/* Feature 2 */}
                        <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:shadow-lg transition-all group">
                            <div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <User className="w-7 h-7" />
                            </div>
                            <h4 className="text-xl font-bold text-slate-900 mb-3">Profesionales Certificados</h4>
                            <p className="text-slate-600 leading-relaxed">
                                {!user
                                    ? "Al registrarte, podrás explorar nuestro directorio exclusivo de terapeutas y especialistas que se adaptan a tus necesidades."
                                    : "Explora nuestro directorio y conéctate con los terapeutas que mejor se adapten a tu perfil para guiarte."}
                            </p>
                        </div>

                        {/* Feature 3 */}
                        <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:shadow-lg transition-all group">
                            <div className="w-14 h-14 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <MessageCircle className="w-7 h-7" />
                            </div>
                            <h4 className="text-xl font-bold text-slate-900 mb-3">Conexión Segura</h4>
                            <p className="text-slate-600 leading-relaxed">
                                Comunícate directamente con tu especialista en un entorno completamente privado y confidencial.
                            </p>
                        </div>
                    </div>

                    {!user && (
                        <div className="mt-20 text-center">
                            <Link
                                to="/register"
                                className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all shadow-lg"
                            >
                                Crear mi cuenta gratis
                            </Link>

                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Home;
