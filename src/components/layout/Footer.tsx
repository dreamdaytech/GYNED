import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Youtube, ArrowRight } from 'lucide-react';
import { Logo } from '../branding/Logo';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#152339] text-slate-300 pt-16 pb-8 border-t-4 border-gyned-blue">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand & Info */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <Logo variant="footer" onClick={() => onNavigate('home')} />
            <p className="text-sm text-slate-400 leading-relaxed">
              Empowering People. Transforming Communities. Shaping the Future. GYNED is an international non-governmental development organization rooted in Sierra Leone, advancing youth empowerment, inclusive opportunities, and sustainable development across Africa.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="https://www.facebook.com/GYNEDSL" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-slate-800 hover:bg-gyned-blue flex items-center justify-center text-white transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://twitter.com/GYNED_Global" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-slate-800 hover:bg-gyned-blue flex items-center justify-center text-white transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-slate-800 hover:bg-gyned-blue flex items-center justify-center text-white transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-slate-800 hover:bg-gyned-blue flex items-center justify-center text-white transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-bold text-base font-['Manrope'] uppercase tracking-wider">Quick Links</h4>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li><button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">About GYNED</button></li>
              <li><button onClick={() => onNavigate('mission')} className="hover:text-white transition-colors">Mission & Values</button></li>
              <li><button onClick={() => onNavigate('leadership')} className="hover:text-white transition-colors">Governance & Leadership</button></li>
              <li><button onClick={() => onNavigate('strategic-plan')} className="hover:text-white transition-colors">Strategic Plan 2030</button></li>
              <li><button onClick={() => onNavigate('partners')} className="hover:text-white transition-colors">Our Partners</button></li>
            </ul>
          </div>

          {/* Col 3: Programmes & Work */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-bold text-base font-['Manrope'] uppercase tracking-wider">What We Do</h4>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li><button onClick={() => onNavigate('programmes')} className="hover:text-white transition-colors">Our Programmes</button></li>
              <li><button onClick={() => onNavigate('projects')} className="hover:text-white transition-colors">Featured Projects</button></li>
              <li><button onClick={() => onNavigate('where-we-work')} className="hover:text-white transition-colors">Where We Work</button></li>
              <li><button onClick={() => onNavigate('impact-overview')} className="hover:text-white transition-colors">Impact & Results</button></li>
              <li><button onClick={() => onNavigate('newsroom')} className="hover:text-white transition-colors">Newsroom</button></li>
            </ul>
          </div>

          {/* Col 4: Contact & HQ */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-bold text-base font-['Manrope'] uppercase tracking-wider">Contact HQ</h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gyned-blue shrink-0 mt-1" />
                <span>44 Wilkinson Road, Freetown, Sierra Leone</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gyned-blue shrink-0" />
                <span>+232 76 000 000</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gyned-blue shrink-0" />
                <span>info@gyned.org</span>
              </li>
              <li className="pt-2">
                <button
                  onClick={() => onNavigate('contact')}
                  className="w-full bg-gyned-blue hover:bg-blue-600 text-white py-2 rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-2"
                >
                  <span>Send Enquiry</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Global Youth Network for Empowerment and Development (GYNED). All rights reserved.</p>
          <div className="flex items-center gap-6 flex-wrap">
            <button onClick={() => onNavigate('privacy')} className="hover:text-white transition-colors">Privacy Policy</button>
            <button onClick={() => onNavigate('terms')} className="hover:text-white transition-colors">Terms of Use</button>
            <button onClick={() => onNavigate('safeguarding')} className="hover:text-white transition-colors">Safeguarding</button>
            <button onClick={() => onNavigate('accessibility')} className="hover:text-white transition-colors">Accessibility</button>
            <button onClick={() => onNavigate('report-concern')} className="hover:text-white text-growth-green transition-colors font-medium">Report a Concern</button>
          </div>
        </div>
      </div>
    </footer>
  );
};
