import { motion } from 'framer-motion';
import {
  Package, Globe, ShieldCheck, Headset, MapPin, Route,
  MessageCircle, CalendarCheck, BadgeDollarSign, Boxes, Check
} from 'lucide-react';
import BrandName from '@/components/BrandName';

const BOX_RULES = [
  'First amenity box — US$150, inclusive of Global Membership.',
  'Each subsequent amenity box — US$150.',
  'Maximum of 4 amenity boxes per eligible traveller within a 12-month membership period.',
  'One amenity box per participating country, per visit, per eligible traveller.',
];

const INCLUDED_ITEMS = [
  {
    icon: Package,
    title: 'Your First Amenity Box',
    desc: 'Your 10 kg or 20 kg official amenity box, shipped directly to your doorstep — US$150, inclusive of Global Membership.',
  },
  {
    icon: Globe,
    title: 'Global Membership',
    desc: 'A 12-month Global Membership from activation, giving you member rates across all participating SendITHome partner hotels.',
  },
  {
    icon: ShieldCheck,
    title: 'Premium Transit Protection',
    desc: 'Up to US$3,000 of Declared Value Transit Protection included with every eligible amenity box.',
  },
  {
    icon: Headset,
    title: 'Seamless Shipping Experience',
    desc: 'Digital customs processing, online shipment tracking, and dedicated human customer support every step of the way.',
  },
  {
    icon: MapPin,
    title: 'Destination Verification',
    desc: 'Available shipping destinations are confirmed during account creation based on active approved shipping corridors.',
  },
];

const FUTURE_BENEFITS = [
  {
    icon: Boxes,
    title: 'Additional Amenity Boxes',
    desc: 'Every further amenity box is US$150 — up to a maximum of four amenity boxes per eligible traveller within your 12-month membership period.',
  },
  {
    icon: Route,
    title: 'Growing Global Network',
    desc: 'Available destinations are confirmed during account creation based on active approved shipping corridors. New global shipping corridors will continue to be added as the SendITHome network expands.',
  },
  {
    icon: ShieldCheck,
    title: 'Premium Transit Protection',
    desc: 'Every eligible amenity box includes up to US$3,000 of Declared Value Transit Protection for qualified personal shopping items.',
  },
  {
    icon: Headset,
    title: 'Seamless Shipping Experience',
    desc: 'Every shipment includes digital customs processing, online shipment tracking and dedicated human customer support from collection through to delivery.',
  },
  {
    icon: MessageCircle,
    title: 'Exclusive Member Benefits',
    desc: "As a Global Member, you'll receive updates on new destinations, partner offers and exclusive membership benefits via WhatsApp throughout your membership.",
  },
];

function Item({ icon: Icon, title, desc, compact }) {
  return (
    <div className="flex items-start gap-3">
      <div className={`shrink-0 rounded-xl bg-accent/10 flex items-center justify-center ${compact ? 'w-8 h-8' : 'w-10 h-10'}`}>
        <Icon className={`text-accent ${compact ? 'w-4 h-4' : 'w-5 h-5'}`} />
      </div>
      <div className="min-w-0">
        <p className={`font-bold text-foreground ${compact ? 'text-xs' : 'text-sm'}`}>{title}</p>
        <p className={`text-muted-foreground leading-relaxed mt-0.5 ${compact ? 'text-[11px]' : 'text-xs'}`}>{desc}</p>
      </div>
    </div>
  );
}

export default function PricingCard() {
  return (
    <div className="mt-4 space-y-6">
      {/* Checkout hero total */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative overflow-hidden rounded-2xl bg-primary p-6 text-center"
      >
        <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-accent/15 blur-2xl" />
        <div className="relative">
          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/50 mb-2">First Amenity Box</p>
          <div className="flex items-start justify-center gap-0.5">
            <span className="text-5xl font-black text-accent leading-none">US$150</span>
            <sup className="text-lg font-black text-accent leading-none">*</sup>
          </div>
          <p className="text-xs text-white/70 mt-3 leading-relaxed max-w-[300px] mx-auto">
            Includes your first amenity box and a <span className="font-semibold text-white">12-month Global Membership</span>.
          </p>
          <div className="inline-flex items-center gap-1.5 mt-3 bg-white/10 border border-white/15 rounded-full px-3 py-1">
            <CalendarCheck className="w-3 h-3 text-accent" />
            <span className="text-[10px] font-semibold text-white/80">Global Membership · 12 Months</span>
          </div>
        </div>
      </motion.div>

      {/* What's included today */}
      <div>
        <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-3 px-1">
          What's Included Today
        </p>
        <div className="space-y-3.5">
          {INCLUDED_ITEMS.map((item, i) => (
            <Item key={i} {...item} />
          ))}
        </div>
      </div>

      {/* Our Future Benefits */}
      <div className="rounded-2xl bg-accent/5 border border-accent/20 p-5">
        <p className="text-lg font-bold text-foreground">Our Future Benefits</p>
        <p className="text-[11px] text-muted-foreground mb-4 mt-1.5 leading-relaxed">
          Your Global Membership travels with you — unlocking member pricing and premium shipping benefits at participating <BrandName /> destinations for 12 months.
        </p>
        <div className="space-y-4">
          {FUTURE_BENEFITS.map((item, i) => (
            <Item key={i} {...item} compact />
          ))}
        </div>

        {/* Amenity Box Rate — featured */}
        <div className="rounded-xl bg-accent/10 border-2 border-accent/30 p-4 mt-4">
          <p className="text-[10px] font-bold uppercase tracking-wider text-accent mb-1.5 text-center">Amenity Box Rate</p>
          <div className="flex items-start justify-center gap-0.5">
            <span className="text-3xl font-black text-accent leading-none">US$150</span>
            <sup className="text-sm font-black text-accent leading-none">*</sup>
          </div>
          <p className="text-[10px] text-muted-foreground mt-1.5 text-center">per amenity box</p>

          <ul className="mt-3 pt-3 border-t border-accent/20 space-y-1.5">
            {BOX_RULES.map((rule, i) => (
              <li key={i} className="flex items-start gap-1.5 text-[10px] text-muted-foreground leading-relaxed">
                <Check className="w-3 h-3 text-accent shrink-0 mt-0.5" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Hotel Concierge & Amenity Service — supplementary, smaller font */}
      <div className="flex items-start gap-2 bg-muted/40 border border-border rounded-xl px-3 py-2.5">
        <BadgeDollarSign className="w-3.5 h-3.5 text-muted-foreground shrink-0 mt-0.5" />
        <p className="text-[10px] text-muted-foreground leading-relaxed">
          <span className="font-bold text-foreground">Hotel Concierge &amp; Amenity Service: US$25</span> — Billed separately to your hotel room account by the hotel. Provides complete on-site white-glove service, including your 10 kg or 20 kg official amenity box, expert packing materials, printing of all customs declarations and shipping documentation, digital box scanning, tamper-proof security taping, and 24/7 hotel CCTV-monitored holding until secure handover to our international courier partner.
        </p>
      </div>

      {/* Pricing footnote */}
      <p className="text-[10px] text-muted-foreground leading-relaxed px-1">
        * Pricing applies to participating <BrandName /> destinations, approved hotels and eligible shipping corridors. Premium Transit Protection of up to US$3,000 is included with every eligible amenity box. Available routes will continue to expand as the <BrandName /> network grows.
      </p>
    </div>
  );
}