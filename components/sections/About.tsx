import { skills } from '@/lib/data';

const accentMap = {
  yellow: {
    badge: 'bg-accent-yellow text-black border-black',
    heading: 'bg-accent-yellow',
  },
  red: {
    badge: 'bg-accent-red text-white border-black dark:border-white',
    heading: 'bg-accent-red',
  },
  blue: {
    badge: 'bg-accent-blue text-white border-black dark:border-white',
    heading: 'bg-accent-blue',
  },
};

export function About() {
  return (
    <section id="about" className="section-padding bg-cream dark:bg-ink">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="mb-16">
          <span className="text-sm font-black tracking-widest uppercase text-black/40 dark:text-white/40">
            02 — About Me
          </span>
          <h2 className="font-black text-5xl md:text-6xl mt-2">
            Tentang{' '}
            <span className="relative inline-block">
              Saya
              <span className="absolute bottom-0 left-0 right-0 h-3 bg-accent-yellow -z-10" />
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* About text */}
          <div className="flex flex-col gap-6">
            <div className="border-3 border-black dark:border-white p-6 shadow-brutal dark:shadow-brutal-white">
              <p className="text-lg font-medium leading-relaxed text-black/80 dark:text-white/80">
                Saya adalah seorang <strong>Frontend Engineer</strong> dengan pengalaman lebih dari 3
                tahun dalam membangun aplikasi web modern. Saya sangat passionate dalam menciptakan
                antarmuka yang tidak hanya indah secara visual, tetapi juga fungsional dan mudah
                digunakan.
              </p>
            </div>
            <div className="border-3 border-black dark:border-white p-6 shadow-brutal dark:shadow-brutal-white">
              <p className="text-lg font-medium leading-relaxed text-black/80 dark:text-white/80">
                Dengan background yang kuat di <strong>React ecosystem</strong> dan pengalaman
                fullstack menggunakan Node.js serta PostgreSQL, saya mampu membangun produk dari
                desain hingga deployment. Saya percaya bahwa kode yang baik adalah kode yang mudah
                dibaca dan dipelihara.
              </p>
            </div>

            {/* Fun facts */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Lokasi', value: 'Jakarta, Indonesia 🇮🇩' },
                { label: 'Status', value: 'Open to Work ✅' },
                { label: 'Fokus', value: 'Web & Mobile Apps' },
                { label: 'Bahasa', value: 'ID / EN' },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="border-3 border-black dark:border-white p-3 shadow-brutal dark:shadow-brutal-white"
                >
                  <div className="text-xs font-black uppercase tracking-widest text-black/40 dark:text-white/40">
                    {label}
                  </div>
                  <div className="font-bold mt-0.5">{value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="flex flex-col gap-8">
            {skills.map((cat) => {
              const accent = accentMap[cat.accent];
              return (
                <div key={cat.label}>
                  <div className="flex items-center gap-3 mb-4">
                    <span
                      className={`${accent.heading} border-2 border-black dark:border-black px-3 py-0.5 text-xs font-black uppercase tracking-widest text-black`}
                    >
                      {cat.label}
                    </span>
                    <div className="flex-1 h-0.5 bg-black/10 dark:bg-white/10" />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`border-2 ${accent.badge} px-3 py-1 font-bold text-sm shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_rgba(0,0,0,0.5)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_#000] transition-all duration-100 cursor-default`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
