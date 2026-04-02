import React from 'react';
import { Mail, MapPin, Globe, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark pt-24 pb-12 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          
          {/* Brand Identity */}
          <div className="lg:col-span-2">
            <img 
              src="https://res.cloudinary.com/dn7esger9/image/upload/v1774406117/BOC-Black_tedsrz.png" 
              alt="BOC" 
              className="h-10 mb-8 opacity-90"
            />
            <p className="font-body text-zinc-500 text-sm max-w-sm leading-relaxed mb-8">
              The infrastructure of ambition is here. The forge, the narrative, the marketplace, the covenant. What remains is you.
            </p>
            <div className="flex gap-4">
              {['LinkedIn', 'Instagram', 'X'].map((social) => (
                <a key={social} href="#" className="font-display text-[10px] tracking-widest text-zinc-600 hover:text-gold transition-colors uppercase">
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Details from Slide 38-40 */}
          <div>
            <h4 className="font-display text-white text-xs tracking-[0.3em] uppercase mb-8">Contact</h4>
            <ul className="space-y-6">
              <li className="group flex items-start gap-4">
                <Mail size={18} className="text-gold mt-1" />
                <div>
                  <p className="text-[10px] font-display text-zinc-600 uppercase tracking-widest mb-1">Email</p>
                  <a href="mailto:info@buildersofconsequence.com" className="font-body text-zinc-300 hover:text-white transition-colors">
                    info@buildersofconsequence.com
                  </a>
                </div>
              </li>
              <li className="group flex items-start gap-4">
                <Globe size={18} className="text-gold mt-1" />
                <div>
                  <p className="text-[10px] font-display text-zinc-600 uppercase tracking-widest mb-1">Websites</p>
                  <div className="flex flex-col gap-1">
                    <a href="https://www.buildersofconsequence.com" className="font-body text-zinc-300 hover:text-white flex items-center gap-1 group">
                      buildersofconsequence.com <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                    <a href="https://www.portraitsofambition.com" className="font-body text-zinc-300 hover:text-white flex items-center gap-1 group">
                      portraitsofambition.com <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </div>
                </div>
              </li>
            </ul>
          </div>

          {/* Address Details from Slide 40 */}
          <div>
            <h4 className="font-display text-white text-xs tracking-[0.3em] uppercase mb-8">Location</h4>
            <div className="flex items-start gap-4">
              <MapPin size={18} className="text-gold mt-1" />
              <div>
                <p className="text-[10px] font-display text-zinc-600 uppercase tracking-widest mb-1">HQ</p>
                <p className="font-body text-zinc-300 leading-relaxed">
                  Agora Village, <br />
                  Thabo Mbeki Road <br />
                  Lusaka, Zambia
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Final Bottom Bar */}
        <div className="pt-12 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="font-display text-zinc-700 text-[10px] tracking-[0.4em] uppercase text-center md:text-left">
            © {currentYear} Builders of Consequence • Studio X Capital & Stratosphere
          </p>
          <div className="flex gap-8">
            <a href="#" className="font-display text-zinc-700 text-[10px] tracking-widest hover:text-zinc-400 transition-colors uppercase">Privacy</a>
            <a href="#" className="font-display text-zinc-700 text-[10px] tracking-widest hover:text-zinc-400 transition-colors uppercase">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}