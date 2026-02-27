import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';

const Login = () => {
    // Determine initial mode based on the URL or just default to login
    const isRegisterRoute = window.location.pathname === '/register';
    const { login, register } = useAuth();
    const navigate = useNavigate();

    const [isLogin, setIsLogin] = useState(!isRegisterRoute);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setError('');
            setLoading(true);
            if (isLogin) {
                await login(email, password);
            } else {
                await register(email, password, '', 'user'); // Defaults for full_name and role
            }
            navigate('/');
        } catch (err) {
            setError(err.message || (isLogin ? 'Credenciales incorrectas o ha ocurrido un error.' : 'Error al registrar la cuenta.'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex bg-slate-50">
            {/* Left Side - Image & Welcome Message */}
            <div className="hidden lg:flex lg:w-[45%] bg-slate-900 relative overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1200&auto=format&fit=crop"
                    alt="Meditación"
                    className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent"></div>

                <div className="relative z-10 flex flex-col justify-between p-12 lg:p-16 text-white h-full w-full">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-md">
                            <span className="text-xl">🌿</span>
                        </div>
                        <span className="text-2xl font-semibold tracking-tight">BetterMind</span>
                    </div>

                    <div className="mt-auto mb-20 max-w-lg">
                        <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">
                            Tu viaje hacia una mente mejor comienza aquí.
                        </h1>
                        <p className="text-lg text-slate-200 mb-8 leading-relaxed">
                            Únete a más de 2 millones de personas que han encontrado paz, claridad y equilibrio a través de nuestras meditaciones guiadas y herramientas de bienestar.
                        </p>

                        <div className="flex items-center gap-4">
                            <div className="flex -space-x-3">
                                <img className="w-10 h-10 rounded-full border-2 border-slate-900" src="https://i.pravatar.cc/100?img=1" alt="Avatar 1" />
                                <img className="w-10 h-10 rounded-full border-2 border-slate-900" src="https://i.pravatar.cc/100?img=2" alt="Avatar 2" />
                                <img className="w-10 h-10 rounded-full border-2 border-slate-900" src="https://i.pravatar.cc/100?img=3" alt="Avatar 3" />
                                <div className="w-10 h-10 rounded-full border-2 border-slate-900 bg-blue-500 flex items-center justify-center text-xs font-medium">
                                    +2k
                                </div>
                            </div>
                            <span className="text-sm font-medium">Meditadores felices hoy</span>
                        </div>
                    </div>

                    <div className="flex gap-6 text-sm font-medium text-slate-300">
                        <a href="#" className="hover:text-white transition-colors">Política de Privacidad</a>
                        <a href="#" className="hover:text-white transition-colors">Términos de Servicio</a>
                    </div>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="flex-1 flex flex-col justify-center items-center p-6 sm:p-12">
                <div className="w-full max-w-[440px] bg-white rounded-[2rem] p-8 sm:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
                    <h2 className="text-3xl font-bold text-slate-900 mb-2">
                        {isLogin ? 'Bienvenido de nuevo' : 'Crea tu cuenta'}
                    </h2>
                    <p className="text-slate-500 mb-8 text-sm">
                        {isLogin
                            ? 'Por favor ingresa tus datos para acceder a tu santuario.'
                            : 'Regístrate solo con tu correo para comenzar tu viaje.'}
                    </p>

                    {/* Toggle */}
                    <div className="flex bg-slate-100/80 p-1 rounded-2xl mb-8">
                        <button
                            type="button"
                            onClick={() => { setIsLogin(true); navigate('/login'); }}
                            className={`flex-1 py-2.5 text-sm font-semibold rounded-xl transition-all ${isLogin ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            Iniciar Sesión
                        </button>
                        <button
                            type="button"
                            onClick={() => { setIsLogin(false); navigate('/register'); }}
                            className={`flex-1 py-2.5 text-sm font-semibold rounded-xl transition-all ${!isLogin ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            Registrarse
                        </button>
                    </div>

                    <form className="space-y-5" onSubmit={handleSubmit}>
                        {error && <div className="bg-red-50 text-red-500 p-3 rounded-xl text-sm font-medium">{error}</div>}

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1.5">Correo Electrónico</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                                    <Mail className="h-5 w-5 text-slate-400" />
                                </div>
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="nombre@ejemplo.com"
                                    className="block w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-none transition-all sm:text-sm text-slate-900 placeholder:text-slate-400"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1.5">Contraseña</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-slate-400" />
                                </div>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="block w-full pl-11 pr-11 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-none transition-all sm:text-sm text-slate-900 placeholder:text-slate-400"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                                >
                                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                                </button>
                            </div>
                        </div>

                        {isLogin && (
                            <div className="flex items-center justify-between pt-1">
                                <label className="flex items-center gap-2 cursor-pointer group">
                                    <input
                                        type="checkbox"
                                        className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500/30 transition-shadow"
                                    />
                                    <span className="text-sm text-slate-600 group-hover:text-slate-900 transition-colors">Recordarme</span>
                                </label>
                                <a href="#" className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors">
                                    ¿Olvidaste tu contraseña?
                                </a>
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-xl transition-all shadow-sm shadow-blue-600/20 disabled:opacity-70 disabled:cursor-not-allowed mt-2"
                        >
                            <span>{loading ? (isLogin ? 'Iniciando sesión...' : 'Registrando...') : (isLogin ? 'Iniciar Sesión' : 'Registrarse')}</span>
                            {!loading && <span className="text-lg leading-none">→</span>}
                        </button>
                    </form>

                    <p className="text-center text-sm text-slate-500 mt-8">
                        {isLogin ? '¿No tienes una cuenta?' : '¿Ya tienes una cuenta?'}{' '}
                        <button
                            type="button"
                            onClick={() => { setIsLogin(!isLogin); navigate(isLogin ? '/register' : '/login'); }}
                            className="font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                        >
                            {isLogin ? 'Crea una cuenta gratis' : 'Inicia sesión aquí'}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
