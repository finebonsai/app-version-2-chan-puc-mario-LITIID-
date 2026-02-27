import React, { useState } from 'react';
import { supabase } from '../utils/supabase';
import { useAuth } from '../context/AuthContext';
import { Send, CheckCircle } from 'lucide-react';

const MessageForm = ({ professionalId, onSuccess }) => {
    const { user } = useAuth();
    const [content, setContent] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [sent, setSent] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!content.trim()) return;

        setLoading(true);
        setError(null);

        try {
            const { error: submitError } = await supabase
                .from('messages')
                .insert([{
                    user_id: user.id,
                    professional_id: professionalId,
                    sender_id: user.id,
                    content: content.trim()
                }]);

            if (submitError) throw submitError;

            setContent('');
            setSent(true);
            if (onSuccess) onSuccess();
            setTimeout(() => setSent(false), 4000);
        } catch (err) {
            console.error(err);
            setError('Error al enviar el mensaje. Inténtalo de nuevo.');
        } finally {
            setLoading(false);
        }
    };

    if (sent) {
        return (
            <div className="flex flex-col items-center justify-center py-8 gap-3 text-center">
                <div className="w-14 h-14 bg-green-50 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-7 h-7 text-green-500" />
                </div>
                <p className="font-semibold text-slate-800">¡Mensaje enviado!</p>
                <p className="text-sm text-slate-500">El profesional se pondrá en contacto contigo pronto.</p>
                <button
                    onClick={() => setSent(false)}
                    className="mt-2 text-sm text-blue-600 hover:underline"
                >
                    Enviar otro mensaje
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                    Tu consulta
                </label>
                <textarea
                    id="message"
                    rows={5}
                    className="block w-full text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-2xl p-4 focus:ring-2 focus:ring-blue-500/20 focus:outline-none resize-none placeholder:text-slate-400 transition"
                    placeholder="Escribe tu consulta aquí... El profesional responderá a la brevedad."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    required
                />
            </div>
            {error && (
                <p className="text-red-500 text-sm bg-red-50 px-4 py-2 rounded-xl">{error}</p>
            )}
            <button
                type="submit"
                disabled={loading || !content.trim()}
                className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-semibold py-3 px-6 rounded-xl transition-colors shadow-sm shadow-blue-600/20"
            >
                <Send size={16} />
                {loading ? 'Enviando...' : 'Enviar mensaje'}
            </button>
        </form>
    );
};

export default MessageForm;