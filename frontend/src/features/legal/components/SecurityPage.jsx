import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Server, Clock, Lock, CheckCircle2 } from 'lucide-react';

const SecurityPage = () => {
    return (
        <div className="min-h-screen bg-slate-50 pt-24 pb-20">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Hero */}
                <div className="text-center mb-16 opacity-0 animate-fade-in-up">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-200/50 text-slate-700 text-sm font-semibold mb-6 border border-slate-300/50">
                        <Shield className="w-4 h-4 text-slate-900" />
                        Infrastructure
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
                        Enterprise-Grade Security
                    </h1>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
                        FlexiFile is engineered from the ground up to guarantee complete data privacy through volatile memory execution and zero-retention policies.
                    </p>
                </div>

                {/* Structural Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Card 1 */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                        className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300"
                    >
                        <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-6 border border-blue-100">
                            <Clock className="w-6 h-6 text-blue-600" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-3">30-Minute Guaranteed Purge</h3>
                        <p className="text-slate-600 leading-relaxed text-sm">
                            FlexiFile operates on a strict zero-retention policy. An automated background task schedules the destruction of your files exactly 30 minutes after conversion. They are permanently wiped from our server buffers.
                        </p>
                    </motion.div>

                    {/* Card 2 */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
                        className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300"
                    >
                        <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-6 border border-blue-100">
                            <Server className="w-6 h-6 text-blue-600" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-3">Ephemeral Disk Processing</h3>
                        <p className="text-slate-600 leading-relaxed text-sm">
                            Our backend utilizes ephemeral cloud storage. Files are processed in temporary, volatile memory. If servers restart, all physical data is instantly and unrecoverably destroyed by the hypervisor.
                        </p>
                    </motion.div>

                    {/* Full Width Banner Card */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
                        className="md:col-span-2 bg-slate-900 rounded-2xl p-8 md:p-10 shadow-xl overflow-hidden relative border border-slate-800"
                    >
                        {/* Subtle tech pattern background */}
                        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
                        
                        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-8">
                            <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center flex-shrink-0 border border-white/20">
                                <Lock className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-3">End-to-End Transit Encryption</h3>
                                <p className="text-slate-300 leading-relaxed mb-6 max-w-2xl text-sm">
                                    All file streams between your browser and our conversion engine are secured using TLS 1.3 encryption. Data is protected against interception during both the upload and download phases.
                                </p>
                                <div className="flex flex-wrap gap-4">
                                    <span className="inline-flex items-center gap-2 text-xs font-bold text-slate-200 bg-white/10 px-4 py-2 rounded-lg border border-white/10">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-400"/> No Database Storage
                                    </span>
                                    <span className="inline-flex items-center gap-2 text-xs font-bold text-slate-200 bg-white/10 px-4 py-2 rounded-lg border border-white/10">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-400"/> No Content Analysis
                                    </span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default SecurityPage;