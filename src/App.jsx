
import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Instagram, Mail, MapPin, Phone, Sparkles, Star, Tag } from "lucide-react";

/* ---------- tiny UI kit (no external UI library) ---------- */
const cn = (...a) => a.filter(Boolean).join(" ");

function Button({ asChild, variant="default", size="md", className, children, ...props }) {
  const base = "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-orange-500/40 disabled:opacity-50 disabled:pointer-events-none";
  const sizes = { sm: "h-9 px-4", md: "h-10 px-5" };
  const variants = {
    default: "bg-gradient-to-r from-orange-500 via-orange-400 to-orange-300 text-white shadow-sm hover:shadow-md",
    outline: "border border-orange-500/25 bg-white/70 hover:bg-orange-500/10 text-neutral-900",
    ghost: "bg-transparent hover:bg-orange-500/10 text-neutral-800",
    secondary: "bg-orange-500/90 text-white hover:bg-orange-600",
  };
  const cls = cn(base, sizes[size] || sizes.md, variants[variant], className);

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, { className: cn(children.props.className, cls), ...props });
  }
  return <button className={cls} {...props}>{children}</button>;
}

function Card({ className, children }) {
  return <div className={cn("rounded-3xl border border-orange-500/15 bg-white/70 backdrop-blur shadow-sm", className)}>{children}</div>;
}
function CardHeader({ className, children }) { return <div className={cn("p-6 pb-2", className)}>{children}</div>; }
function CardTitle({ className, children }) { return <div className={cn("text-lg font-semibold text-neutral-900", className)}>{children}</div>; }
function CardContent({ className, children }) { return <div className={cn("p-6 pt-2", className)}>{children}</div>; }

function Input({ className, ...props }) {
  return <input className={cn("h-11 w-full rounded-2xl border border-orange-500/30 bg-white/70 px-4 text-sm outline-none transition focus:ring-2 focus:ring-orange-500/40", className)} {...props} />;
}
function Textarea({ className, ...props }) {
  return <textarea className={cn("min-h-[140px] w-full rounded-2xl border border-orange-500/30 bg-white/70 px-4 py-3 text-sm outline-none transition focus:ring-2 focus:ring-orange-500/40", className)} {...props} />;
}
function Badge({ variant="secondary", className, children }) {
  const variants = { secondary: "bg-orange-500/90 text-white hover:bg-orange-600", outline: "border border-orange-500/25 bg-white/60 text-neutral-800" };
  return <span className={cn("inline-flex items-center rounded-full px-3 py-1 text-xs", variants[variant], className)}>{children}</span>;
}

/* ---------- content ---------- */
const brand = {
  name: "Reed Renn",
  tagline: "Commercial • Lifestyle • Editorial • High Fashion • Runway",
  location: "Miami, FL",
  email: "cooper.renn@gmail.com",
  phone: "864-434-8925",
  instagram: "https://instagram.com/reedrenn_",
  motherAgency: "Premier Models Management",
};

const categories = ["All", "Commercial", "Lifestyle", "Editorial", "Fitness", "High Fashion"];

const photos = [
  { id: "p2", category: "Lifestyle", image: "/images/144A2620.JPG" },
  { id: "p3", category: "Editorial", image: "/images/Comp Card (6).JPG" },
  { id: "p4", category: "Editorial", image: "/images/Comp Card (5).JPG" },
  { id: "p5", category: "Editorial", image: "/images/Comp Card (4).JPG" },
  { id: "p6", category: "Commercial", image: "/images/Comp Card.JPG" },
  { id: "p7", category: "Commercial", image: "/images/Comp Card (2).JPG" },
  { id: "p8", category: "Editorial", image: "/images/Comp Card.jpeg" },
  { id: "p9", category: "Commercial", image: "/images/Comp Card (3).JPG" },
];

const stats = [
  { label: "Height", value: "6'1\"" },
  { label: "Chest", value: "38\"" },
  { label: "Waist", value: "32\"" },
  { label: "Low Hip", value: "37\"" },
  { label: "Inseam", value: "32\"" },
  { label: "Shoe", value: "11" },
  { label: "Hair", value: "Brown" },
  { label: "Eyes", value: "Brown" },
];

const services = [
  { title: "Commercial", desc: "Brand campaigns, e-commerce, product lifestyle.", icon: Tag },
  { title: "Editorial / High Fashion", desc: "Fashion stories, high fashion shoots, and creative direction.", icon: Sparkles },
  { title: "Runway", desc: "Runway shows, designer showcases, and fashion week events.", icon: Star },
  { title: "UGC / Social", desc: "Short-form content, reels, and product demos.", icon: Camera },
];

/* ---------- motion ---------- */
const fadeUp = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22,1,0.36,1] } } };
const softReveal = { hidden: { opacity: 0, y: 10, filter: "blur(6px)" }, show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.22,1,0.36,1] } } };

function SectionTitle({ kicker, title, children }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {kicker ? (
        <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-xs text-orange-600">
          <Camera className="h-3.5 w-3.5" />
          <span>{kicker}</span>
        </div>
      ) : null}
      <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl text-neutral-900" style={{ fontFamily: '"Playfair Display", serif', letterSpacing: "-0.01em" }}>
        {title}
      </h2>
      {children ? <p className="mt-3 text-pretty text-base text-neutral-600 sm:text-lg">{children}</p> : null}
    </div>
  );
}

function Pill({ children }) {
  return <span className="inline-flex items-center rounded-full border border-orange-500/20 bg-white/70 px-3 py-1 text-xs text-neutral-700">{children}</span>;
}

function TopNav({ active, onJump }) {
  const items = [
    { id: "work", label: "Work" },
    { id: "about", label: "About" },
    { id: "stats", label: "Stats" },
    { id: "book", label: "Book" },
  ];

  return (
    <div className="sticky top-0 z-50 border-b border-orange-500/20 bg-white/70 backdrop-blur shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <button onClick={() => onJump("top")} className="flex items-center gap-2 rounded-lg px-2 py-1 text-sm font-semibold tracking-tight hover:bg-orange-500/10">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-orange-500/20 bg-white/70">
            <Camera className="h-4 w-4" />
          </span>
          <span>{brand.name}</span>
        </button>

        <div className="hidden items-center gap-1 sm:flex">
          {items.map((it) => {
            const isActive = active === it.id;
            return (
              <Button key={it.id} variant="ghost" size="sm" onClick={() => onJump(it.id)}
                className={cn("relative rounded-full px-4 text-sm transition", isActive ? "text-neutral-900" : "text-neutral-600 hover:text-neutral-900")}
              >
                <span>{it.label}</span>
                {isActive ? (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-3 -bottom-1 h-[2px] rounded-full bg-gradient-to-r from-orange-500 via-orange-400 to-orange-300"
                    transition={{ duration: 0.35, ease: [0.22,1,0.36,1] }}
                  />
                ) : null}
              </Button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <Button asChild variant="outline" size="sm" className="hidden sm:inline-flex">
            <a href={brand.instagram} target="_blank" rel="noreferrer">
              <Instagram className="h-4 w-4" />
              Instagram
            </a>
          </Button>
          <Button size="sm" onClick={() => onJump("book")}>Book</Button>
        </div>
      </div>
    </div>
  );
}

function Hero({ onJump }) {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-gradient-to-br from-orange-400/20 via-neutral-300/40 to-white/40 blur-3xl" />
        <div className="absolute -bottom-28 right-6 h-80 w-80 rounded-full bg-gradient-to-tr from-orange-300/20 via-neutral-200/40 to-white/50 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-14 sm:py-20 lg:grid-cols-12 lg:gap-12">
        <motion.div variants={fadeUp} initial="hidden" animate="show" className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2">
            <Pill><MapPin className="mr-1 h-3.5 w-3.5" /> {brand.location}</Pill>
            <Pill>Available for travel</Pill>
            <Pill>Signed model</Pill>
          </div>

          <h1 className="mt-6 text-balance font-semibold tracking-tight text-4xl sm:text-6xl text-neutral-900"
              style={{ fontFamily: '"Playfair Display", serif', letterSpacing: "-0.02em" }}>
            {brand.name}
          </h1>
          <div className="mt-3 text-lg text-neutral-600 sm:text-xl font-medium tracking-wide">{brand.tagline}</div>

          <p className="mt-4 text-pretty text-base text-neutral-600 sm:text-lg">
            High fashion shoots + runway shows. Triathlete + entrepreneur. Clean, modern, and booking-ready.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Button onClick={() => onJump("work")}>View portfolio</Button>
            <Button variant="outline" onClick={() => onJump("book")}>Request availability</Button>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {["Commercial", "High Fashion", "Runway"].map((t) => (
              <Card key={t} className="rounded-2xl">
                <CardContent className="p-4 pt-4">
                  <div className="text-sm font-medium text-neutral-900">{t}</div>
                  <div className="mt-1 text-xs text-neutral-600">Client-ready</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.985 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22,1,0.36,1], delay: 0.08 }} className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl border border-orange-500/15 bg-white/70 shadow-sm backdrop-blur">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/70" />
            <img alt="Hero" className="h-[420px] w-full object-cover object-top sm:h-[520px]" src="/images/hero-bw.jpeg" />
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge>New polaroids available</Badge>
                <Badge variant="outline">Updated: {new Date().toLocaleDateString()}</Badge>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function Portfolio() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [activePhoto, setActivePhoto] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return photos
      .filter((p) => (category === "All" ? true : p.category === category))
      .filter((p) => (!q ? true : p.category.toLowerCase().includes(q)));
  }, [category, query]);

  return (
    <motion.section id="work" className="scroll-mt-24 border-t border-orange-500/10" variants={softReveal} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-120px" }}>
      <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
        <SectionTitle kicker="Work / Portfolio" title="Selected work">Click any image to view full size.</SectionTitle>

        <div className="mt-8 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex flex-1 items-center gap-2">
            <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by category (e.g., editorial)" className="h-11 rounded-full" />
          </div>
          <div className="w-full sm:w-56">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="h-11 w-full rounded-full border border-orange-500/30 bg-white/70 pl-4 pr-9 text-sm outline-none transition focus:ring-2 focus:ring-orange-500/40"
            >
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, idx) => (
            <motion.button
              key={p.id}
              onClick={() => setActivePhoto(p)}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.18), ease: [0.22,1,0.36,1] }}
              className="group relative overflow-hidden rounded-3xl border border-orange-500/25 bg-white text-left shadow-sm outline-none transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <img alt={p.category} src={p.image} className="h-72 w-full object-cover object-top transition duration-300 group-hover:scale-[1.02] group-hover:saturate-110" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/75" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="flex items-center justify-end">
                  <Badge>{p.category}</Badge>
                </div>
              </div>
              <div className="pointer-events-none absolute inset-0 opacity-0 ring-2 ring-orange-500/30 transition group-hover:opacity-100" />
            </motion.button>
          ))}
        </div>

        <AnimatePresence>
          {activePhoto ? (
            <motion.div className="fixed inset-0 z-[60] grid place-items-center bg-white/70 p-4 backdrop-blur"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setActivePhoto(null)}>
              <motion.div
                initial={{ scale: 0.985, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.985, opacity: 0 }}
                transition={{ duration: 0.22, ease: [0.22,1,0.36,1] }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-4xl overflow-hidden rounded-3xl border border-orange-500/15 bg-white shadow-lg"
              >
                <div className="flex items-center justify-between gap-3 border-b border-orange-500/10 p-4">
                  <div className="text-sm font-medium text-neutral-900">{activePhoto.category}</div>
                  <Button variant="ghost" onClick={() => setActivePhoto(null)}>Close</Button>
                </div>
                <img alt={activePhoto.category} src={activePhoto.image} className="max-h-[75vh] w-full object-contain bg-white" />
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}

function About() {
  return (
    <motion.section id="about" className="scroll-mt-24 border-t border-orange-500/10" variants={softReveal} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-120px" }}>
      <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
        <SectionTitle kicker="About" title="A simple story that books work">
          High-fashion energy, professional reliability, and a performance mindset.
        </SectionTitle>

        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <Card className="lg:col-span-7">
            <CardHeader><CardTitle>Bio</CardTitle></CardHeader>
            <CardContent className="space-y-4 text-sm text-neutral-600">
              <p>
                I’m {brand.name}, a Miami-based model focused on commercial, lifestyle, editorial, high fashion shoots, and runway shows.
                I’m also a dedicated triathlete and entrepreneur—bringing discipline, resilience, and a performance-driven mindset to every set.
                I take direction quickly and deliver a clean, modern look with strong on-camera presence.
              </p>
              <div className="flex flex-wrap gap-2">
                {["On-time", "Direction-friendly", "Camera-ready", "Travel-ready"].map((t) => (
                  <Badge key={t} variant="outline">{t}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 lg:col-span-5">
            <Card>
              <CardHeader><CardTitle>Representation</CardTitle></CardHeader>
              <CardContent className="space-y-2 text-sm text-neutral-600">
                <div className="rounded-2xl border border-orange-500/15 bg-white/70 p-4">
                  <div className="font-medium text-neutral-900">Mother agency</div>
                  <div>{brand.motherAgency}</div>
                </div>
                <div className="rounded-2xl border border-orange-500/15 bg-white/70 p-4">
                  <div className="font-medium text-neutral-900">Direct booking</div>
                  <div>{brand.email}</div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>Best fit</CardTitle></CardHeader>
              <CardContent className="text-sm text-neutral-600">
                High fashion, runway, editorial, and premium commercial brands.
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <Card key={s.title}>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-orange-500/20 bg-white/70">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="font-medium text-neutral-900">{s.title}</div>
                    <div className="text-sm text-neutral-600">{s.desc}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

function Stats() {
  return (
    <motion.section id="stats" className="scroll-mt-24 border-t border-orange-500/10" variants={softReveal} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-120px" }}>
      <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
        <SectionTitle kicker="Model stats" title="Everything a client needs, fast">
          Measurements + contact info.
        </SectionTitle>

        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <Card className="lg:col-span-7">
            <CardHeader><CardTitle>Measurements</CardTitle></CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {stats.map((s) => (
                  <div key={s.label} className="rounded-2xl border border-orange-500/20 bg-orange-500/5 p-4">
                    <div className="text-xs text-neutral-600">{s.label}</div>
                    <div className="mt-1 text-sm font-medium text-neutral-900">{s.value}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button variant="outline" onClick={() => window.print()}>Print / Save PDF</Button>
                <Button variant="secondary" asChild>
                  <a href={brand.instagram} target="_blank" rel="noreferrer">View socials</a>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-5">
            <CardHeader><CardTitle>Quick contact</CardTitle></CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-2xl border border-orange-500/20 bg-white/70"><Mail className="h-4 w-4" /></span>
                <div>
                  <div className="font-medium text-neutral-900">Email</div>
                  <a className="text-neutral-600 hover:underline" href={`mailto:${brand.email}`}>{brand.email}</a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-2xl border border-orange-500/20 bg-white/70"><Phone className="h-4 w-4" /></span>
                <div>
                  <div className="font-medium text-neutral-900">Phone</div>
                  <a className="text-neutral-600 hover:underline" href={`tel:${brand.phone}`}>{brand.phone}</a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-2xl border border-orange-500/20 bg-white/70"><Instagram className="h-4 w-4" /></span>
                <div>
                  <div className="font-medium text-neutral-900">Instagram</div>
                  <a className="text-neutral-600 hover:underline" href={brand.instagram} target="_blank" rel="noreferrer">@reedrenn_</a>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.section>
  );
}

function Booking() {
  const [status, setStatus] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", project: "Commercial", location: "", date: "", message: "" });

  const onChange = (k,v) => setForm((p) => ({...p,[k]:v}));

  async function onSubmit(e) {
    e.preventDefault();
    try {
      const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      if (response.ok) {
        setStatus("Request sent successfully. I’ll be in touch soon.");
        setForm({ name: "", email: "", project: "Commercial", location: "", date: "", message: "" });
      } else setStatus("Something went wrong. Please email me directly.");
    } catch {
      setStatus("Network error. Please email me directly.");
    }
  }

  return (
    <motion.section id="book" className="scroll-mt-24 border-t border-orange-500/10" variants={softReveal} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-120px" }}>
      <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
        <SectionTitle kicker="Bookings" title="Request availability">
          Elegant, direct, and fast—built for serious inquiries.
        </SectionTitle>

        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <Card className="lg:col-span-7">
            <CardHeader><CardTitle>Booking form</CardTitle></CardHeader>
            <CardContent>
              <form onSubmit={onSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Input required placeholder="Your name" value={form.name} onChange={(e)=>onChange("name", e.target.value)} />
                  <Input required type="email" placeholder="Your email" value={form.email} onChange={(e)=>onChange("email", e.target.value)} />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <select value={form.project} onChange={(e)=>onChange("project", e.target.value)}
                    className="h-11 w-full rounded-2xl border border-orange-500/30 bg-white/70 pl-4 pr-9 text-sm outline-none transition focus:ring-2 focus:ring-orange-500/40">
                    {["Commercial","Lifestyle","Editorial","High Fashion","Runway","Fitness","Beauty","UGC / Social"].map(p=>(
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                  <Input placeholder="Location (city / studio)" value={form.location} onChange={(e)=>onChange("location", e.target.value)} />
                  <Input placeholder="Date / window" value={form.date} onChange={(e)=>onChange("date", e.target.value)} />
                </div>

                <Textarea placeholder="Shoot details, usage, rate range, call time, deliverables, etc."
                  value={form.message} onChange={(e)=>onChange("message", e.target.value)} />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Button type="submit">Send request</Button>
                  <div className="text-xs text-neutral-600">Or email <a className="underline" href={`mailto:${brand.email}`}>{brand.email}</a></div>
                </div>

                {status ? <div className="rounded-2xl border border-orange-500/15 bg-orange-500/10 p-3 text-sm">{status}</div> : null}
              </form>
            </CardContent>
          </Card>

          <div className="grid gap-4 lg:col-span-5">
            <Card>
              <CardHeader><CardTitle>Agency / representation</CardTitle></CardHeader>
              <CardContent className="text-sm text-neutral-600">
                <div className="space-y-2">
                  <div className="rounded-2xl border border-orange-500/15 bg-white/70 p-4">
                    <div className="font-medium text-neutral-900">Mother agency</div>
                    <div>{brand.motherAgency}</div>
                  </div>
                  <div className="rounded-2xl border border-orange-500/15 bg-white/70 p-4">
                    <div className="font-medium text-neutral-900">Direct booking</div>
                    <div>{brand.email}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>What to include</CardTitle></CardHeader>
              <CardContent className="space-y-2 text-sm text-neutral-600">
                <div>• Usage (organic, paid, print), term, and territory</div>
                <div>• Deliverables (stills, video, UGC count)</div>
                <div>• Date/window + call time + location</div>
                <div>• Rate range + payment terms</div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mt-6 text-xs text-neutral-500">
          <span className="font-medium">Note:</span> Replace <span className="font-mono">YOUR_FORM_ID</span> with your real Formspree form ID.
        </div>
      </div>
    </motion.section>
  );
}

function Footer({ onJump }) {
  return (
    <footer className="border-t border-orange-500/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm text-neutral-600">© {new Date().getFullYear()} {brand.name}. All rights reserved.</div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => onJump("top")}>Back to top</Button>
          <Button asChild variant="outline" size="sm">
            <a href={brand.instagram} target="_blank" rel="noreferrer"><Instagram className="h-4 w-4" /> Instagram</a>
          </Button>
          <Button asChild size="sm">
            <a href={`mailto:${brand.email}`}><Mail className="h-4 w-4" /> Email</a>
          </Button>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [active, setActive] = useState("work");

  function jump(id) {
    if (id === "top") return window.scrollTo({ top: 0, behavior: "smooth" });
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  React.useEffect(() => {
    const sections = ["work", "about", "stats", "book"].map((id) => document.getElementById(id)).filter(Boolean);
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0];
        if (visible?.target?.id) setActive(visible.target.id);
      },
      { threshold: [0.2, 0.35, 0.5], rootMargin: "-20% 0px -60% 0px" }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <div
      className="min-h-screen bg-[radial-gradient(1200px_600px_at_50%_-10%,rgba(249,115,22,0.18),transparent_60%),radial-gradient(900px_500px_at_85%_15%,rgba(0,0,0,0.06),transparent_60%),linear-gradient(to_bottom,white,#f5f5f5,#f3f4f6)] text-neutral-900"
      style={{ fontFamily: "Montserrat, ui-sans-serif, system-ui" }}
    >
      <style>{`
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600&family=Playfair+Display:wght@400;600;700&display=swap');
`}</style>

      <TopNav active={active} onJump={jump} />
      <main>
        <div id="top" />
        <Hero onJump={jump} />
        <Portfolio />
        <About />
        <Stats />
        <Booking />
      </main>
      <Footer onJump={jump} />
    </div>
  );
}
