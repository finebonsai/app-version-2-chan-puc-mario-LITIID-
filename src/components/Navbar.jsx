import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, User, Menu } from 'lucide-react';

const Navbar = () => {
    const { user, role, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            console.error("Error logging out:", error);
        }
    };

    return (
        <nav className="bg-white shadow">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex-shrink-0 flex items-center">
                            <span className="text-2xl font-bold text-primary-400">BetterMind</span>
                        </Link>
                        <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                            <Link to="/blogs" className="text-slate-500 hover:text-slate-900 px-3 py-2 rounded-md text-sm font-medium">Blogs</Link>
                            {user && (
                                <Link to="/professionals" className="text-slate-500 hover:text-slate-900 px-3 py-2 rounded-md text-sm font-medium">Profesionales</Link>
                            )}
                        </div>
                    </div>
                    <div className="hidden sm:ml-6 sm:flex sm:items-center sm:space-x-4">
                        {user ? (
                            <>
                                <Link
                                    to={role === 'professional' ? '/dashboard/professional' : '/dashboard/user'}
                                    className="text-slate-500 hover:text-slate-900 px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2"
                                >
                                    <User size={18} />
                                    Dashboard
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="bg-slate-100 text-slate-700 hover:bg-slate-200 px-4 py-2 rounded-md text-sm font-medium flex items-center gap-2 transition"
                                >
                                    <LogOut size={18} />
                                    Salir
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 rounded-md text-sm font-medium transition">Iniciar Sesión</Link>
                                <Link to="/register" className="bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 rounded-md text-sm font-medium transition">Registrarse</Link>
                            </>
                        )}
                    </div>

                    <div className="-mr-2 flex items-center sm:hidden">
                        <button type="button" className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500">
                            <span className="sr-only">Abrir menú principal</span>
                            <Menu size={24} />
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
