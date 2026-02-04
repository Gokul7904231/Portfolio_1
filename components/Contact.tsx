import React, { useState } from 'react';
import { SectionId } from '../types';
import { sendMessage } from '../services/firebaseService';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('submitting');
    const result = await sendMessage(formData.name, formData.email, formData.message);

    if (result.success) {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } else {
      setStatus('error');
    }
  };

  return (
    <section id={SectionId.Contact} className="py-24 relative">
        {/* Solid State Style dimensional background container */}
        <div className="container mx-auto px-6 relative z-10">
            <div className="bg-[#2e3141] bg-opacity-95 p-8 md:p-12 max-w-4xl mx-auto shadow-2xl transform md:skew-y-0 border-l-4 border-blue-500">
                <h2 className="text-3xl font-bold text-white mb-2 uppercase tracking-widest">Get In Touch</h2>
                <p className="text-gray-400 mb-8">Have a project in mind or want to discuss engineering solutions?</p>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label htmlFor="name" className="text-xs font-bold text-white uppercase tracking-wider block">Name</label>
                            <input
                                type="text"
                                id="name"
                                value={formData.name}
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                                className="w-full bg-[#1e212b] border border-gray-600 text-white p-3 focus:outline-none focus:border-blue-500 transition-colors"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="email" className="text-xs font-bold text-white uppercase tracking-wider block">Email</label>
                            <input
                                type="email"
                                id="email"
                                value={formData.email}
                                onChange={(e) => setFormData({...formData, email: e.target.value})}
                                className="w-full bg-[#1e212b] border border-gray-600 text-white p-3 focus:outline-none focus:border-blue-500 transition-colors"
                                required
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="message" className="text-xs font-bold text-white uppercase tracking-wider block">Message</label>
                        <textarea
                            id="message"
                            value={formData.message}
                            onChange={(e) => setFormData({...formData, message: e.target.value})}
                            rows={5}
                            className="w-full bg-[#1e212b] border border-gray-600 text-white p-3 focus:outline-none focus:border-blue-500 transition-colors"
                            required
                        ></textarea>
                    </div>

                    <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className={`px-8 py-3 text-white font-bold uppercase tracking-widest transition-colors duration-300 ${
                            status === 'submitting' ? 'bg-gray-600 cursor-wait' : 'bg-blue-600 hover:bg-blue-700'
                        }`}
                    >
                        {status === 'submitting' ? 'Sending...' : 'Send Message'}
                    </button>

                    {status === 'success' && (
                        <div className="p-4 bg-green-900/50 border border-green-500 text-green-200 text-sm">
                            Message sent successfully!
                        </div>
                    )}
                    {status === 'error' && (
                        <div className="p-4 bg-red-900/50 border border-red-500 text-red-200 text-sm">
                            Failed to send message. Please try again later.
                        </div>
                    )}
                </form>
            </div>
        </div>
    </section>
  );
};

export default Contact;
