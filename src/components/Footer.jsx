import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-300 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="md:flex md:items-center md:justify-between">
                    <div className="flex justify-center md:justify-start mb-6 md:mb-0">
                        <span className="text-2xl font-bold text-white">BetterMind</span>
                    </div>
                    <div className="flex justify-center space-x-6 md:order-2">
                        <a href="#" className="text-slate-400 hover:text-white">Acerca de</a>
                        <a href="#" className="text-slate-400 hover:text-white">Privacidad</a>
                        <a href="#" className="text-slate-400 hover:text-white">Términos</a>
                        <a href="#" className="text-slate-400 hover:text-white">Contacto</a>
                    </div>
                </div>
                <div className="mt-8 border-t border-slate-700 pt-8 md:flex md:items-center md:justify-between">
                    <p className="mt-8 text-base text-slate-400 md:mt-0 md:order-1 text-center md:text-left">
                        &copy; {new Date().getFullYear()} BetterMind. Todos los derechos reservados.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
