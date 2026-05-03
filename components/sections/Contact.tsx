'use client';

import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GitFork, Link2, X, Mail, Send, CheckCircle2 } from 'lucide-react';

const socialLinks = [
  {
    href: 'https://github.com',
    label: 'GitHub',
    icon: GitFork,
    color: 'hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black',
  },
  {
    href: 'https://linkedin.com',
    label: 'LinkedIn',
    icon: Link2,
    color: 'hover:bg-accent-blue hover:text-white hover:border-accent-blue',
  },
  {
    href: 'https://twitter.com',
    label: 'Twitter / X',
    icon: X,
    color: 'hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black',
  },
  {
    href: 'mailto:rifani@example.com',
    label: 'Email',
    icon: Mail,
    color: 'hover:bg-accent-yellow hover:text-black hover:border-black',
  },
];

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  const inputClass =
    'w-full border-3 border-black dark:border-white bg-cream dark:bg-ink px-4 py-3 font-medium text-base focus:outline-none focus:shadow-brutal dark:focus:shadow-brutal-white focus:-translate-x-0.5 focus:-translate-y-0.5 transition-all duration-150 placeholder:text-black/30 dark:placeholder:text-white/30';

  return (
    <section id="contact" className="section-padding">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="mb-16">
          <span className="text-sm font-black tracking-widest uppercase text-black/40 dark:text-white/40">
            05 — Contact
          </span>
          <h2 className="font-black text-5xl md:text-6xl mt-2">
            Mari{' '}
            <span className="relative inline-block">
              Terhubung
              <span className="absolute bottom-0 left-0 right-0 h-3 bg-accent-yellow -z-10" />
            </span>
          </h2>
          <p className="mt-4 font-medium text-lg text-black/60 dark:text-white/60 max-w-xl">
            Tertarik untuk berkolaborasi atau punya proyek menarik? Jangan ragu untuk menghubungi
            saya. Saya selalu terbuka untuk diskusi!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact form */}
          <div>
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col gap-4"
                >
                  <div>
                    <label className="block font-black text-sm mb-1.5 uppercase tracking-wide">
                      Nama
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Nama lengkap kamu"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="block font-black text-sm mb-1.5 uppercase tracking-wide">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="email@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="block font-black text-sm mb-1.5 uppercase tracking-wide">
                      Pesan
                    </label>
                    <textarea
                      required
                      rows={6}
                      placeholder="Ceritakan project atau ideamu..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="flex items-center justify-center gap-3 bg-black dark:bg-white text-white dark:text-black border-3 border-black dark:border-white px-8 py-4 font-black text-base shadow-brutal-yellow hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[6px_6px_0px_#FFE500] transition-all duration-150 disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-x-0 disabled:translate-y-0"
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white dark:border-black border-t-transparent rounded-full animate-spin" />
                        Mengirim...
                      </>
                    ) : (
                      <>
                        <Send size={18} strokeWidth={2.5} />
                        Kirim Pesan
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                  className="border-3 border-black dark:border-white bg-accent-yellow text-black p-8 shadow-brutal flex flex-col items-center text-center gap-4"
                >
                  <CheckCircle2 size={56} strokeWidth={2} />
                  <h3 className="font-black text-2xl">Pesan Terkirim! 🎉</h3>
                  <p className="font-medium">
                    Terima kasih telah menghubungi saya. Saya akan membalas dalam 1-2 hari kerja.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: '', email: '', message: '' });
                    }}
                    className="border-3 border-black px-6 py-2 font-black text-sm bg-black text-white shadow-[3px_3px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-150"
                  >
                    Kirim Pesan Lagi
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Social links */}
          <div className="flex flex-col gap-6">
            <div className="border-3 border-black dark:border-white p-6 shadow-brutal dark:shadow-brutal-white">
              <h3 className="font-black text-xl mb-2">Let's connect!</h3>
              <p className="font-medium text-black/60 dark:text-white/60 text-sm">
                Temukan saya di berbagai platform berikut.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {socialLinks.map(({ href, label, icon: Icon, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-3 border-3 border-black dark:border-white px-4 py-4 font-black text-sm shadow-brutal dark:shadow-brutal-white hover:-translate-x-1 hover:-translate-y-1 hover:shadow-brutal-lg dark:hover:shadow-brutal-lg-white transition-all duration-150 ${color}`}
                >
                  <Icon size={22} strokeWidth={2} />
                  {label}
                </a>
              ))}
            </div>

            <div className="border-3 border-black dark:border-white p-5 shadow-brutal dark:shadow-brutal-white bg-accent-yellow text-black">
              <p className="font-black text-sm uppercase tracking-wider mb-1">Response Time</p>
              <p className="font-bold text-2xl">{'< 24 jam'}</p>
              <p className="font-medium text-sm mt-1 text-black/70">
                Hari kerja Senin – Jumat
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
