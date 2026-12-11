import { Link } from "@tanstack/react-router";
import { MapPin, Phone, User, FileText } from "lucide-react";
import { COMPANY } from "./data";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand-deep text-primary-foreground">
      <div className="absolute -top-px right-0 h-24 w-1/3 bg-brand-bright/20 slash-accent" aria-hidden />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="inline-block rounded-md bg-background p-3"><Logo className="h-12 w-auto" /></div>
          <p className="mt-4 text-sm font-semibold uppercase tracking-widest text-brand-bright">{COMPANY.tagline}</p>
        </div>
        <div>
          <h2 className="text-base font-bold">Quick Links</h2>
          <ul className="mt-4 space-y-2 text-sm opacity-90">
            <li><Link to="/" className="hover:underline">Home</Link></li>
            <li><Link to="/about" className="hover:underline">About Us</Link></li>
            <li><Link to="/services" className="hover:underline">Services</Link></li>
            <li><Link to="/why-choose-us" className="hover:underline">Why Choose Us</Link></li>
            <li><Link to="/contact" className="hover:underline">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-base font-bold">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm opacity-90">
            <li className="flex gap-2"><User className="size-4 shrink-0 text-brand-bright" />{COMPANY.contact}</li>
            <li className="flex gap-2"><Phone className="size-4 shrink-0 text-brand-bright" /><a href={COMPANY.phoneHref} className="hover:underline">{COMPANY.phone}</a></li>
            <li className="flex gap-2"><FileText className="size-4 shrink-0 text-brand-bright" />GSTIN: {COMPANY.gstin}</li>
          </ul>
        </div>
        <div>
          <h2 className="text-base font-bold">Address</h2>
          <address className="mt-4 flex gap-2 text-sm not-italic opacity-90">
            <MapPin className="size-4 shrink-0 text-brand-bright" />
            <span>{COMPANY.address.map((l) => <span key={l} className="block">{l}</span>)}</span>
          </address>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15 py-5 text-center text-xs opacity-80">
        © {new Date().getFullYear()} RAM Logistics. All rights reserved.
      </div>
    </footer>
  );
}
