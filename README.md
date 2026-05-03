# Portfolio Neo-Brutalism

Portfolio profesional berbasis **Next.js 14 App Router**, **TypeScript**, dan **Tailwind CSS** dengan estetika **Neo-Brutalism** — border tebal, shadow offset, dan warna aksen bold.

---

## Daftar Isi

1. [Tech Stack](#tech-stack)
2. [Struktur Folder](#struktur-folder)
3. [Design System](#design-system)
4. [Routes & Halaman](#routes--halaman)
5. [Komponen](#komponen)
6. [Data Layer (lib/data.ts)](#data-layer)
7. [Cara Menjalankan Lokal](#cara-menjalankan-lokal)
8. [Cara Mengganti Konten](#cara-mengganti-konten)
9. [Cara Mengganti Warna / Tema](#cara-mengganti-warna--tema)
10. [Cara Push ke GitHub](#cara-push-ke-github)
11. [Deploy ke Vercel](#deploy-ke-vercel)

---

## Tech Stack

| Teknologi | Versi | Kegunaan |
|---|---|---|
| [Next.js](https://nextjs.org) | 14 | Framework React (App Router) |
| TypeScript | 5 | Type safety |
| Tailwind CSS | 3 | Utility-first styling |
| [Framer Motion](https://www.framer.com/motion/) | latest | Animasi & transisi |
| [Lucide React](https://lucide.dev) | latest | Icon library |
| [next-themes](https://github.com/pacocoursey/next-themes) | latest | Dark / Light mode |

---

## Struktur Folder

```
portfolio2/
│
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout: font, Navbar, MobileNav, footer, providers
│   ├── page.tsx                  # Landing page: Hero + About + Projects (scroll)
│   ├── globals.css               # CSS global: custom properties, dot pattern, utilities
│   │
│   └── (portfolio)/              # Route group — setiap section punya halaman sendiri
│       ├── layout.tsx            # Shared layout untuk semua route portfolio
│       ├── hero/page.tsx         # /hero
│       ├── about/page.tsx        # /about
│       ├── projects/
│       │   ├── page.tsx          # /projects
│       │   └── [slug]/page.tsx   # /projects/:slug (detail proyek)
│       ├── experience/page.tsx   # /experience (halaman terpisah)
│       └── contact/page.tsx      # /contact (halaman terpisah)
│
├── components/
│   ├── Navbar.tsx                # Navbar desktop — fixed top, hide on scroll down
│   ├── MobileNav.tsx             # Floating pill nav — fixed bottom, only mobile
│   ├── ThemeToggle.tsx           # Tombol toggle dark/light mode (animasi rotate)
│   ├── ScrollProgress.tsx        # Progress bar kuning tipis di paling atas halaman
│   ├── CustomCursor.tsx          # Dot cursor kustom (desktop only)
│   ├── providers.tsx             # Wrapper ThemeProvider (next-themes)
│   │
│   └── sections/
│       ├── Hero.tsx              # Section hero: typing animation, stagger entrance
│       ├── About.tsx             # Section about: bio, skill badges per kategori
│       ├── Projects.tsx          # Section projects: filter kategori, grid card
│       ├── Experience.tsx        # Section experience: timeline alternating
│       └── Contact.tsx           # Section contact: form + social links
│
├── hooks/
│   └── useScrollDirection.ts    # Hook: deteksi arah scroll (up/down) dengan threshold
│
├── lib/
│   └── data.ts                  # Semua data konten (projects, skills, experiences)
│
├── next.config.mjs              # Konfigurasi Next.js (remote image patterns)
├── tailwind.config.ts           # Tailwind: custom colors, shadows, font, borderWidth
├── tsconfig.json                # TypeScript config
└── package.json
```

---

## Design System

Semua token desain didefinisikan di `tailwind.config.ts`:

### Warna

| Token | Nilai | Keterangan |
|---|---|---|
| `cream` | `#FFFFF0` | Background light mode |
| `ink` | `#0a0a0a` | Background dark mode |
| `accent-yellow` | `#FFE500` | Aksen utama (aktif, hover, highlight) |
| `accent-red` | `#FF2D20` | Aksen sekunder (badge, tag) |
| `accent-blue` | `#0057FF` | Aksen tersier (cursor light mode) |

### Shadow Brutal

```css
shadow-brutal         /* 4px 4px 0px #000 */
shadow-brutal-white   /* 4px 4px 0px #fff */
shadow-brutal-lg      /* 8px 8px 0px #000 */
shadow-brutal-yellow  /* 4px 4px 0px #FFE500 */
```

### Border

Tailwind dikonfigurasi dengan `border-3` (3px) — pakai dengan `border-3 border-black`.

### Font

**Space Grotesk** dari Google Fonts via `next/font/google`. Diset sebagai font `sans` default di Tailwind.

---

## Routes & Halaman

| URL | File | Deskripsi |
|---|---|---|
| `/` | `app/page.tsx` | Landing: Hero → About → Projects (scroll) |
| `/hero` | `app/(portfolio)/hero/page.tsx` | Hero saja (standalone) |
| `/about` | `app/(portfolio)/about/page.tsx` | About + Skills (standalone) |
| `/projects` | `app/(portfolio)/projects/page.tsx` | Semua proyek + filter |
| `/projects/:slug` | `app/(portfolio)/projects/[slug]/page.tsx` | Detail satu proyek |
| `/experience` | `app/(portfolio)/experience/page.tsx` | Timeline experience |
| `/contact` | `app/(portfolio)/contact/page.tsx` | Form kontak + social links |

> **Catatan:** `/experience` dan `/contact` **tidak muncul** di halaman utama (`/`) — mereka hanya bisa diakses via Navbar atau URL langsung.

---

## Komponen

### `Navbar.tsx`

- **Desktop only** (hidden di mobile via `hidden md:flex`)
- Fixed di atas, slide ke atas saat scroll down (via `useScrollDirection`)
- Active state link: background kuning, border hitam
- Link `Experience` dan `Contact` diarahkan ke route (`/experience`, `/contact`)
- Link lain menggunakan anchor hash (`/#hero`, `/#about`, `/#projects`)
- Active detection: `IntersectionObserver` untuk anchor, `usePathname` untuk route

### `MobileNav.tsx`

- **Mobile only** (hidden di desktop via `md:hidden`)
- Floating pill di tengah bawah layar — `rounded-2xl`, shadow brutal
- Slide keluar ke bawah saat scroll down, muncul kembali saat scroll up
- Item **aktif**: background kuning, label muncul dengan animasi slide-down
- Item **tidak aktif**: ikon redup saja (tanpa label)
- `whileTap` spring animation saat ditekan

### `CustomCursor.tsx`

- Hanya tampil di desktop (`hidden md:block`)
- Warna: **biru** di light mode, **kuning** di dark mode
- Membesar saat hover di `<a>` atau `<button>`
- Menggunakan `useTheme` dari next-themes untuk deteksi tema

### `ScrollProgress.tsx`

- Bar tipis kuning di paling atas viewport
- Lebar mengikuti persentase scroll halaman

### `ThemeToggle.tsx`

- Tombol toggle Sun/Moon dengan animasi rotasi Framer Motion
- Menggunakan `setTheme` dari next-themes

### `providers.tsx`

- Wrapper `ThemeProvider` dari next-themes
- Konfigurasi: `attribute="class"`, `defaultTheme="light"`, `enableSystem={false}`

### `useScrollDirection.ts`

```ts
useScrollDirection(threshold: number): 'up' | 'down'
```

Hook yang mengembalikan arah scroll. `threshold` adalah minimum pixel sebelum arah dianggap berubah (default 8px untuk MobileNav, 10px untuk Navbar).

---

## Data Layer

Semua konten dikelola di satu file: `lib/data.ts`.

### `projects: Project[]`

```ts
interface Project {
  slug: string;         // URL identifier: /projects/:slug
  title: string;
  description: string;  // Teks pendek (card)
  longDescription: string; // Teks panjang (halaman detail)
  coverUrl: string;     // URL gambar cover
  tech: string[];       // Daftar teknologi
  category: "web" | "mobile" | "design" | "all";
  demoUrl: string;
  githubUrl: string;
  featured: boolean;    // Ditampilkan di halaman utama
}
```

### `skills: SkillCategory[]`

```ts
interface SkillCategory {
  label: string;                       // "Frontend", "Backend", "Tools"
  accent: "yellow" | "red" | "blue";  // Warna badge
  skills: string[];                    // Daftar nama skill
}
```

### `experiences: Experience[]`

```ts
interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;         // Contoh: "Jan 2024 – Sekarang"
  description: string[];  // Poin-poin pencapaian
  color: string;          // Warna kotak inisial (hex)
  initials: string;       // Inisial perusahaan (2 huruf)
}
```

---

## Cara Menjalankan Lokal

```bash
# 1. Masuk ke folder project
cd /home/rifani.dev/Documents/portfolio2

# 2. Install dependencies (jika belum)
npm install

# 3. Jalankan dev server
npm run dev

# Buka di browser
# http://localhost:3000
```

---

## Cara Mengganti Konten

Semua teks dan data ada di **`lib/data.ts`**. Tidak perlu menyentuh komponen.

### Ganti Profil / Hero

Edit `components/sections/Hero.tsx`:

```tsx
// Ganti nama
"Hi, I'm Rifani"  →  "Hi, I'm [NamaKamu]"

// Ganti subtitle typing animation (array)
const roles = ['Frontend Engineer', 'Fullstack Developer', ...]

// Ganti avatar — swap URL di tag <img>
src="https://api.dicebear.com/..."
// Bisa diganti dengan foto sendiri:
src="/foto-saya.jpg"  // taruh file di folder public/
```

### Ganti Proyek

Edit array `projects` di `lib/data.ts`:

```ts
{
  slug: "nama-project",       // URL: /projects/nama-project
  title: "Nama Project",
  description: "Deskripsi singkat...",
  longDescription: "Deskripsi panjang...",
  coverUrl: "/gambar.jpg",    // atau URL eksternal
  tech: ["React", "Next.js"],
  category: "web",
  demoUrl: "https://...",
  githubUrl: "https://...",
  featured: true,
}
```

### Ganti Pengalaman

Edit array `experiences` di `lib/data.ts`.

### Ganti Skill

Edit array `skills` di `lib/data.ts`.

### Ganti Info Kontak

Edit `components/sections/Contact.tsx` — cari bagian `socialLinks` dan ganti URL GitHub, LinkedIn, dll.

---

## Cara Mengganti Warna / Tema

Edit `tailwind.config.ts`:

```ts
colors: {
  cream: "#FFFFF0",         // ← background light mode
  ink: "#0a0a0a",           // ← background dark mode
  accent: {
    yellow: "#FFE500",      // ← warna aksen utama
    red: "#FF2D20",
    blue: "#0057FF",        // ← warna cursor light mode
  },
},
```

Untuk mengubah warna cursor, edit `components/CustomCursor.tsx`:

```ts
const cursorColor = isDark ? '#FFE500' : '#0057FF';
// Ganti nilai hex sesuai keinginan
```

---

## Cara Push ke GitHub

### Jika repo sudah ada di GitHub

```bash
cd /home/rifani.dev/Documents/portfolio2

# Stage semua perubahan
git add .

# Commit
git commit -m "feat: initial portfolio neo-brutalism"

# Push ke branch main
git push origin main
```

### Jika belum ada repo di GitHub

```bash
# 1. Buat repo baru di https://github.com/new
#    (jangan centang "Initialize with README")

# 2. Hubungkan remote
git remote add origin https://github.com/USERNAME/NAMA-REPO.git

# 3. Push pertama kali
git push -u origin main
```

### Jika muncul error autentikasi

Gunakan **Personal Access Token** (PAT) sebagai pengganti password:

1. Buka GitHub → Settings → Developer settings → Personal access tokens → Generate new token
2. Centang scope: `repo`
3. Saat `git push` meminta password, masukkan token tersebut (bukan password GitHub)

Atau gunakan SSH:

```bash
# Cek SSH key yang ada
ls ~/.ssh/id_*.pub

# Buat SSH key baru (jika belum ada)
ssh-keygen -t ed25519 -C "email@kamu.com"

# Copy public key dan tambahkan di GitHub → Settings → SSH Keys
cat ~/.ssh/id_ed25519.pub

# Ganti remote ke SSH
git remote set-url origin git@github.com:USERNAME/NAMA-REPO.git
```

---

## Deploy ke Vercel

1. Buka [vercel.com](https://vercel.com) dan login dengan akun GitHub
2. Klik **"Add New Project"**
3. Import repository portfolio dari GitHub
4. Vercel otomatis mendeteksi Next.js — klik **Deploy**
5. Selesai! Setiap `git push` akan trigger deploy otomatis

> **Catatan penting:** `next.config.mjs` sudah dikonfigurasi untuk mengizinkan gambar dari `picsum.photos` dan `api.dicebear.com`. Jika Anda menambahkan sumber gambar eksternal lain, tambahkan hostname-nya di file tersebut.
