"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle } from "lucide-react";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AskPortfolioChat } from "@/components/AskPortfolioChat";

const items = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/95 backdrop-blur-xl">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:bg-slate-950 focus:p-4">Skip to content</a>
      <nav aria-label="Main navigation" className="container-premium flex h-18 items-center justify-between gap-3">
        <Link href="/" className="text-sm font-semibold text-white sm:text-base">Mrityunjay Sahoo<span className="text-cyan-300">.</span></Link>
        <div className="hidden items-center gap-1 lg:flex">
          {items.map(item => <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined} className={`rounded-full px-4 py-2 text-sm ${pathname === item.href ? "bg-white/10 text-white" : "text-slate-300 hover:bg-white/5"}`}>{item.label}</Link>)}
        </div>
        <div className="flex gap-2">
          <Dialog>
            <DialogTrigger asChild><Button variant="secondary" size="sm"><MessageCircle className="h-4 w-4" /><span className="hidden sm:inline">Ask about me</span><span className="sm:hidden">Ask</span></Button></DialogTrigger>
            <DialogContent><DialogHeader className="pr-10"><DialogTitle>Ask about my work</DialogTitle><DialogDescription>Answers from my portfolio, including projects, experience, and skills. This is a curated demo.</DialogDescription></DialogHeader><AskPortfolioChat compact /></DialogContent>
          </Dialog>
          <Dialog>
            <DialogTrigger asChild><Button className="lg:hidden" variant="secondary" size="sm" aria-label="Open navigation menu"><Menu className="h-4 w-4" />Menu</Button></DialogTrigger>
            <DialogContent><DialogHeader><DialogTitle>Explore</DialogTitle><DialogDescription>Choose what you would like to know.</DialogDescription></DialogHeader><div className="grid gap-2">{items.map(item => <DialogClose asChild key={item.href}><Link href={item.href} aria-current={pathname === item.href ? "page" : undefined} className="rounded-xl p-4 text-lg text-white hover:bg-white/10">{item.label}</Link></DialogClose>)}</div></DialogContent>
          </Dialog>
        </div>
      </nav>
    </header>
  );
}
