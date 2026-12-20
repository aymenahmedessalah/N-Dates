import Link from "next/link";
import { ArrowLeft, ClipboardList, Package, Settings2, TrendingUp, type LucideIcon } from "lucide-react";

const modules: { icon: LucideIcon; title: string; description: string }[] = [
  { icon: Package, title: "Products & packaging", description: "Manage varieties, grades, carton sizes and product specifications." },
  { icon: ClipboardList, title: "Quote requests", description: "Review wholesale enquiries, destinations, volumes and follow-up status." },
  { icon: Settings2, title: "Market settings", description: "Configure market-specific currencies, export terms and price lists." },
];

export default function AdminPreview() {
  return (
    <main className="min-h-screen bg-[#f7f5ef] text-[#252820]">
      <header className="bg-[#123d2d] text-white px-8 py-6 flex items-center justify-between">
        <div><p className="text-[10px] tracking-[.2em] text-[#d0b27a]">NEFZAOUA DATES</p><h1 className="font-display text-2xl mt-1">Management workspace</h1></div>
        <Link href="/" className="text-xs flex items-center gap-2 text-white/80 hover:text-white"><ArrowLeft size={15}/> View website</Link>
      </header>
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="border border-[#e5dfd2] bg-white p-6 mb-8">
          <p className="text-xs uppercase tracking-widest text-[#a17e43]">Setup stage</p>
          <h2 className="font-display text-3xl mt-3">Admin dashboard foundation</h2>
          <p className="text-sm leading-7 text-[#73766e] max-w-3xl mt-3">This is a private dashboard scaffold. Product, pricing, stock and enquiry records will become editable after the business database and administrator sign-in are connected. No demo data is presented as real business information.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {modules.map(({ icon: Icon, title, description }) => (
            <section key={title} className="bg-white border border-[#e5dfd2] p-6">
              <Icon size={22} className="text-[#a17e43]"/>
              <h3 className="font-display text-xl mt-5">{title}</h3>
              <p className="text-xs leading-6 text-[#73766e] mt-2">{description}</p>
              <span className="inline-block mt-5 text-[9px] uppercase tracking-widest text-[#a17e43]">Awaiting database connection</span>
            </section>
          ))}
        </div>
        <div className="mt-8 bg-[#eaf0e9] border border-[#d6e1d5] p-6 flex gap-4 items-start"><TrendingUp className="text-[#315a3d] mt-1"/><div><h3 className="font-semibold text-sm">Next integration step</h3><p className="text-xs text-[#536454] leading-6 mt-1">Connect Supabase for secure admin authentication, product management, market price lists and quote request storage. Add production credentials only through Vercel environment variables.</p></div></div>
      </div>
    </main>
  );
}
