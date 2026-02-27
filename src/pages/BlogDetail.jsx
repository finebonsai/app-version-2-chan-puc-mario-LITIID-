import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../utils/supabase';
import { ArrowLeft, Calendar, User } from 'lucide-react';

const BlogDetail = () => {
    const { id } = useParams();
    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBlog = async () => {
            try {
                const { data, error } = await supabase
                    .from('blogs')
                    .select('*, professionals(id, users(full_name))')
                    .eq('id', id)
                    .single();

                if (error) throw error;
                setBlog(data);
            } catch (error) {
                console.error("Error fetching blog details:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchBlog();
    }, [id]);

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
            </div>
        );
    }

    if (!blog) {
        return (
            <div className="max-w-3xl mx-auto px-4 py-12 text-center">
                <h2 className="text-2xl font-bold text-slate-900">Blog no encontrado.</h2>
                <Link to="/blogs" className="text-primary-600 hover:underline mt-4 inline-block">Volver a blogs</Link>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Link to="/blogs" className="inline-flex items-center text-sm font-medium text-primary-600 hover:text-primary-800 mb-6">
                <ArrowLeft size={16} className="mr-1" />
                Volver a todos los blogs
            </Link>

            <article className="bg-white rounded-lg shadow-sm p-8 border border-slate-100">
                <h1 className="text-3xl font-extrabold text-slate-900 mb-4">{blog.title}</h1>

                <div className="flex items-center text-sm text-slate-500 mb-8 space-x-4">
                    <div className="flex items-center">
                        <User size={16} className="mr-1.5" />
                        <Link to={`/professionals/${blog.professionals?.id}`} className="hover:text-primary-600">
                            {blog.professionals?.users?.full_name || 'Desconocido'}
                        </Link>
                    </div>
                    <div className="flex items-center">
                        <Calendar size={16} className="mr-1.5" />
                        {new Date(blog.published_at).toLocaleDateString()}
                    </div>
                </div>

                <div className="prose prose-primary max-w-none text-slate-700 whitespace-pre-wrap">
                    {blog.content}
                </div>
            </article>
        </div>
    );
};

export default BlogDetail;
