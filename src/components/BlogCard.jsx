import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User } from 'lucide-react';

const BlogCard = ({ blog }) => {
    return (
        <div className="bg-white overflow-hidden rounded-3xl border border-slate-100 hover:shadow-lg transition-all duration-300 group flex flex-col">
            {blog.image_url && (
                <div className="h-48 overflow-hidden">
                    <img
                        src={blog.image_url}
                        alt={blog.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                </div>
            )}
            {!blog.image_url && (
                <div className="h-48 bg-gradient-to-br from-blue-50 to-slate-100 flex items-center justify-center">
                    <span className="text-5xl opacity-30">📝</span>
                </div>
            )}
            <div className="p-6 flex flex-col flex-1">
                <h3 className="text-lg font-bold text-slate-900 mb-2 leading-snug group-hover:text-blue-600 transition-colors">
                    {blog.title}
                </h3>
                <p className="text-sm text-slate-500 line-clamp-3 flex-1">
                    {blog.content}
                </p>
                <div className="mt-5 flex items-center justify-between">
                    <div className="flex flex-col gap-1">
                        <div className="flex items-center text-xs text-slate-400">
                            <Calendar size={12} className="mr-1.5" />
                            {new Date(blog.published_at).toLocaleDateString('es-ES', { year: 'numeric', month: 'short', day: 'numeric' })}
                        </div>
                        {blog.professionals?.users?.full_name && (
                            <div className="flex items-center text-xs text-slate-400">
                                <User size={12} className="mr-1.5" />
                                {blog.professionals.users.full_name}
                            </div>
                        )}
                    </div>
                    <Link
                        to={`/blogs/${blog.id}`}
                        className="px-4 py-2 bg-blue-50 text-blue-600 hover:bg-blue-100 text-sm font-semibold rounded-full transition-colors"
                    >
                        Leer más
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default BlogCard;