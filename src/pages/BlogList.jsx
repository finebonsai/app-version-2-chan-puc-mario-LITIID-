import React, { useEffect, useState } from 'react';
import { supabase } from '../utils/supabase';
import BlogCard from '../components/BlogCard';
import { BookOpen, Search } from 'lucide-react';

const BlogList = () => {
    const [blogs, setBlogs] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const { data, error } = await supabase
                    .from('blogs')
                    .select('*, professionals(users(full_name))')
                    .order('published_at', { ascending: false });

                if (error) throw error;
                setBlogs(data || []);
                setFiltered(data || []);
            } catch (error) {
                console.error("Error fetching blogs:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchBlogs();
    }, []);

    useEffect(() => {
        const q = search.toLowerCase();
        if (!q) {
            setFiltered(blogs);
        } else {
            setFiltered(
                blogs.filter(b =>
                    b.title.toLowerCase().includes(q) ||
                    b.content.toLowerCase().includes(q) ||
                    b.professionals?.users?.full_name?.toLowerCase().includes(q)
                )
            );
        }
    }, [search, blogs]);

    return (
        <div className="bg-slate-50 min-h-screen">
            {/* Header Banner */}
            <div className="bg-white border-b border-slate-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex flex-col items-center text-center">
                    <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-5">
                        <BookOpen className="w-7 h-7" />
                    </div>
                    <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3">
                        Artículos & Recursos
                    </h1>
                    <p className="text-slate-500 text-lg max-w-xl mb-8">
                        Contenido sobre salud mental escrito por profesionales certificados.
                    </p>

                    {/* Search */}
                    <div className="relative w-full max-w-md">
                        <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                        <input
                            type="text"
                            placeholder="Buscar artículos..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-full text-sm focus:ring-2 focus:ring-blue-500/20 focus:outline-none placeholder:text-slate-400"
                        />
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                    </div>
                ) : (
                    <>
                        {search && (
                            <p className="text-sm text-slate-500 mb-6">
                                {filtered.length} resultado{filtered.length !== 1 ? 's' : ''} para "{search}"
                            </p>
                        )}
                        <div className="grid gap-8 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1">
                            {filtered.length > 0 ? (
                                filtered.map(blog => <BlogCard key={blog.id} blog={blog} />)
                            ) : (
                                <div className="col-span-full text-center py-20">
                                    <span className="text-5xl mb-4 block">🔍</span>
                                    <p className="text-slate-500 text-lg">No se encontraron artículos.</p>
                                </div>
                            )}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default BlogList;