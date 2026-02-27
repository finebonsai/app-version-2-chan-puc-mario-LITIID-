import React, { useEffect, useState } from 'react';
import { supabase } from '../utils/supabase';
import ProfessionalCard from '../components/ProfessionalCard';

const ProfessionalsList = () => {
    const [professionals, setProfessionals] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfessionals = async () => {
            try {
                const { data, error } = await supabase
                    .from('professionals')
                    .select('*, users(full_name, avatar_url)')
                    .order('is_verified', { ascending: false });

                if (error) throw error;
                setProfessionals(data || []);
            } catch (error) {
                console.error("Error fetching professionals:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProfessionals();
    }, []);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                    Nuestros Profesionales
                </h2>
                <p className="mt-3 max-w-2xl mx-auto text-xl text-slate-500 sm:mt-4">
                    Encuentra al especialista ideal para guiarte en tu proceso.
                </p>
            </div>

            {loading ? (
                <div className="flex justify-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
                </div>
            ) : (
                <div className="grid gap-8 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1">
                    {professionals.length > 0 ? (
                        professionals.map(prof => <ProfessionalCard key={prof.id} professional={prof} />)
                    ) : (
                        <p className="text-slate-500 col-span-full text-center">No hay profesionales registrados aún.</p>
                    )}
                </div>
            )}
        </div>
    );
};

export default ProfessionalsList;
