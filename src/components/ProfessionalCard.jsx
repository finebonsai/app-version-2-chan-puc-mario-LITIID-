import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Award } from 'lucide-react';

const ProfessionalCard = ({ professional }) => {
    return (
        <div className="bg-white overflow-hidden shadow rounded-lg border border-slate-100 p-6 flex flex-col h-full hover:shadow-md transition">
            <div className="flex items-center space-x-4 mb-4">
                <div className="flex-shrink-0 h-12 w-12 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold text-xl">
                    {professional.users?.full_name?.charAt(0) || 'P'}
                </div>
                <div>
                    <h3 className="text-lg font-medium text-slate-900">{professional.users?.full_name}</h3>
                    <p className="text-sm text-slate-500">{professional.specialty}</p>
                </div>
            </div>
            <div className="flex-grow">
                <p className="text-sm text-slate-600 line-clamp-3 mb-4">
                    {professional.bio || 'Sin biografía disponible.'}
                </p>
            </div>
            <div className="mt-4 border-t border-slate-100 pt-4 flex items-center justify-between text-sm text-slate-500">
                <div className="flex items-center">
                    <MapPin size={16} className="mr-1" />
                    {professional.location || 'Online'}
                </div>
                <div className="flex items-center">
                    <Award size={16} className="mr-1" />
                    {professional.experience_years ? `${professional.experience_years} años exp.` : 'Nuevo'}
                </div>
            </div>
            <div className="mt-4">
                <Link
                    to={`/professionals/${professional.id}`}
                    className="w-full flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-primary-700 bg-primary-50 hover:bg-primary-100"
                >
                    Ver Perfil
                </Link>
            </div>
        </div>
    );
};

export default ProfessionalCard;
