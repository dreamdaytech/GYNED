import React from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, Award, Building2 } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-cloud-white min-h-screen">
      {/* Header Banner */}
      <div className="bg-[#152339] text-white py-20 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">About GYNED</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold mt-2 font-['Manrope']">Empowering People. Transforming Communities.</h1>
          <p className="text-slate-300 text-lg mt-4 max-w-2xl">
            Discover the history, leadership, vision, and strategic approach of the Global Youth Network for Empowerment and Development.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          <div className="lg:col-span-2 flex flex-col gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
              <h2 className="text-2xl font-extrabold text-gyned-navy font-['Manrope'] mb-4">Our Organizational Roots</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                Founded in Sierra Leone, the Global Youth Network for Empowerment and Development (GYNED) was established with a singular conviction: that Africa’s youth represent the continent’s most valuable catalyst for sustainable transformation, economic growth, and democratic resilience.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Over the past decade, GYNED has expanded its operations from local grassroots youth clubs in Freetown across all 16 districts of Sierra Leone and into neighboring West African countries including Liberia, Ghana, and Nigeria, establishing robust institutional partnerships with governments, ECOWAS, the United Nations, and international philanthropic foundations.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
              <h2 className="text-2xl font-extrabold text-gyned-navy font-['Manrope'] mb-4">Mission, Vision and Core Values</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div className="p-6 rounded-xl bg-blue-50/50 border border-blue-100">
                  <h3 className="font-bold text-gyned-blue text-lg mb-2 font-['Manrope']">Our Vision</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    An empowered, prosperous, and inclusive African society where young people lead sustainable community development and shape their own collective future.
                  </p>
                </div>
                <div className="p-6 rounded-xl bg-blue-50/50 border border-blue-100">
                  <h3 className="font-bold text-gyned-blue text-lg mb-2 font-['Manrope']">Our Mission</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    To unlock youth potential through catalytic entrepreneurship incubation, education, digital innovation, civic advocacy, and health equity.
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <h4 className="font-bold text-gyned-navy text-base mb-4">Core Values</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    'Local Leadership & Agency',
                    'Inclusion & Gender Equality',
                    'Transparency & Accountability',
                    'Innovation & Sustainability',
                    'Integrity & Excellence',
                    'Collaboration & Partnership'
                  ].map((value, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-cloud-white border border-slate-100">
                      <CheckCircle2 className="w-5 h-5 text-growth-green shrink-0" />
                      <span className="font-semibold text-slate-800 text-sm">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Navigation */}
          <div className="flex flex-col gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <h3 className="font-bold text-gyned-navy text-base mb-4 uppercase tracking-wider font-['Manrope']">Who We Are Directory</h3>
              <div className="flex flex-col gap-2">
                <button onClick={() => onNavigate('about')} className="text-left py-2.5 px-3 rounded-lg bg-blue-50 text-gyned-blue font-bold text-sm">About GYNED</button>
                <button onClick={() => onNavigate('mission')} className="text-left py-2.5 px-3 rounded-lg hover:bg-slate-50 text-slate-700 font-medium text-sm">Mission, Vision & Values</button>
                <button onClick={() => onNavigate('leadership')} className="text-left py-2.5 px-3 rounded-lg hover:bg-slate-50 text-slate-700 font-medium text-sm">Governance & Leadership</button>
                <button onClick={() => onNavigate('team')} className="text-left py-2.5 px-3 rounded-lg hover:bg-slate-50 text-slate-700 font-medium text-sm">Our Team</button>
                <button onClick={() => onNavigate('strategic-plan')} className="text-left py-2.5 px-3 rounded-lg hover:bg-slate-50 text-slate-700 font-medium text-sm">Strategic Plan 2030</button>
                <button onClick={() => onNavigate('partners')} className="text-left py-2.5 px-3 rounded-lg hover:bg-slate-50 text-slate-700 font-medium text-sm">Our Partners</button>
              </div>
            </div>

            <div className="bg-gyned-blue text-white p-6 rounded-2xl shadow-lg">
              <h3 className="font-bold text-lg mb-2 font-['Manrope']">Partner with GYNED</h3>
              <p className="text-blue-100 text-xs leading-relaxed mb-4">Join international development agencies and governments in creating sustainable impact across Africa.</p>
              <button onClick={() => onNavigate('become-partner')} className="w-full bg-white text-gyned-blue font-bold py-2.5 rounded-xl text-xs shadow hover:bg-blue-50 transition-colors">
                Become a Partner
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
