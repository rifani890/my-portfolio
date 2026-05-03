import { projects } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ExternalLink, GitFork } from 'lucide-react';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return { title: 'Project Not Found' };
  return { title: `${project.title} — Rifani Portfolio` };
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);

  if (!project) notFound();

  return (
    <div className="section-padding max-w-4xl mx-auto">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 border-3 border-black dark:border-white px-4 py-2 font-black text-sm shadow-brutal dark:shadow-brutal-white hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg dark:hover:shadow-brutal-lg-white transition-all duration-150 mb-8"
      >
        <ArrowLeft size={16} strokeWidth={3} />
        Kembali
      </Link>

      {/* Cover */}
      <div className="relative h-64 md:h-96 border-3 border-black dark:border-white shadow-brutal dark:shadow-brutal-white mb-8 overflow-hidden">
        <Image
          src={project.coverUrl}
          alt={project.title}
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div>
          <span className="text-xs font-black uppercase tracking-widest text-black/40 dark:text-white/40 border-2 border-black/20 dark:border-white/20 px-2 py-0.5 capitalize">
            {project.category}
          </span>
          <h1 className="font-black text-4xl md:text-5xl mt-2">{project.title}</h1>
        </div>
        <div className="flex gap-3">
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-accent-yellow text-black border-3 border-black px-5 py-2.5 font-black text-sm shadow-brutal hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg transition-all duration-150"
          >
            <ExternalLink size={16} strokeWidth={3} />
            Live Demo
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 border-3 border-black dark:border-white px-5 py-2.5 font-black text-sm shadow-brutal dark:shadow-brutal-white hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg dark:hover:shadow-brutal-lg-white transition-all duration-150"
          >
            <GitFork size={16} strokeWidth={2} />
            GitHub
          </a>
        </div>
      </div>

      {/* Tech stack */}
      <div className="flex flex-wrap gap-2 mb-6">
        {project.tech.map((t) => (
          <span key={t} className="border-3 border-black dark:border-white px-3 py-1.5 font-bold text-sm">
            {t}
          </span>
        ))}
      </div>

      {/* Description */}
      <div className="border-3 border-black dark:border-white p-6 shadow-brutal dark:shadow-brutal-white">
        <p className="text-lg font-medium leading-relaxed text-black/80 dark:text-white/80">
          {project.longDescription}
        </p>
      </div>
    </div>
  );
}
