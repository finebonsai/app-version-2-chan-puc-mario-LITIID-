import React, { useState } from 'react';
import { supabase } from '../utils/supabase';
import { useAuth } from '../context/AuthContext';
import { Trash2 } from 'lucide-react';

const DeleteAccountButton = ({ role }) => {
    const { user } = useAuth();
    const [showModal, setShowModal] = useState(false);
    const [deleting, setDeleting] = useState(false);

    const handleDelete = async () => {
        setDeleting(true);
        try {
            if (role === 'professional') {
                await supabase.from('messages').delete().eq('professional_id', user.id);
                await supabase.from('blogs').delete().eq('author_id', user.id);
                await supabase.from('professionals').delete().eq('id', user.id);
            } else {
                await supabase.from('messages').delete().eq('user_id', user.id);
            }
            await supabase.from('users').delete().eq('id', user.id);
            await supabase.auth.signOut();
        } catch (e) {
            console.error(e);
            setDeleting(false);
            setShowModal(false);
        }
    };

    return (
        <>
            <button
                onClick={() => setShowModal(true)}
                className="flex items-center gap-3 px-4 py-3 w-full rounded-xl transition-colors text-sm font-medium text-red-500 hover:bg-red-50"
            >
                <Trash2 className="w-5 h-5" />
                Eliminar cuenta
            </button>

            {showModal && (
                <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl shadow-xl p-8 max-w-sm w-full">
                        <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-5">
                            <Trash2 className="w-7 h-7 text-red-500" />
                        </div>
                        <h2 className="text-xl font-bold text-slate-900 text-center mb-2">
                            ¿Eliminar tu cuenta?
                        </h2>
                        <p className="text-slate-500 text-sm text-center mb-7">
                            {role === 'professional'
                                ? 'Se borrarán tu perfil, artículos y mensajes. Esta acción no se puede deshacer.'
                                : 'Se borrarán todos tus datos y mensajes. Esta acción no se puede deshacer.'
                            }
                        </p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setShowModal(false)}
                                className="flex-1 py-3 rounded-xl text-sm font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
                            >
                                Cancelar
                            </button>
                            <button
                                onClick={handleDelete}
                                disabled={deleting}
                                className="flex-1 py-3 rounded-xl text-sm font-semibold text-white bg-red-500 hover:bg-red-600 disabled:opacity-50 transition-colors"
                            >
                                {deleting ? 'Eliminando...' : 'Sí, eliminar'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default DeleteAccountButton;