/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  Lock, 
  Car, 
  FileText, 
  AlertTriangle, 
  Gavel, 
  History, 
  ShieldCheck, 
  Zap, 
  Award,
  ChevronRight,
  Download,
  Info,
  Calendar,
  MapPin,
  Clock,
  ArrowRight
} from 'lucide-react';

// Types and data
interface RecordItem {
  id: string;
  title: string;
  icon: any;
  preview: string;
}

const LOCKED_RECORDS: RecordItem[] = [
  { id: 'accident', title: 'Accident Records', icon: AlertTriangle, preview: '2 Incidents Detected in 2021' },
  { id: 'theft', title: 'Theft Records', icon: ShieldCheck, preview: 'Police Data Logs Restricted' },
  { id: 'auction', title: 'Auction History', icon: Gavel, preview: 'Historical Bid of $14,200 Found' },
  { id: 'mileage', title: 'Mileage Records', icon: Clock, preview: 'Odometer Inconsistency Alert' },
  { id: 'ownership', title: 'Ownership History', icon: History, preview: '3 Previous Registered Owners' },
  { id: 'lien', title: 'Lien / Loan Records', icon: Zap, preview: 'Active Lien Search: 1 Match' },
  { id: 'value', title: 'Market Value', icon: Award, preview: 'Est. Retail: $19,450 (Private)' },
  { id: 'title', title: 'Title Issues', icon: FileText, preview: 'Salvage/Rebuilt Title Check' },
];

export default function App() {
  const [showNotification, setShowNotification] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowNotification(false), 8000);
    return () => clearTimeout(timer);
  }, []);

  const scrollToPricing = () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen font-sans pb-24 md:pb-0">
      {/* Top Notification */}
      <AnimatePresence>
        {showNotification && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-green-50 overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-center gap-2 text-green-700 text-sm font-medium">
              <CheckCircle2 size={16} />
              <span>Success! We found detailed records for VIN 6R08C204294</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="bg-white border-b border-slate-200 py-4 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold tracking-tighter">VS</div>
            <span className="font-bold text-lg md:text-xl tracking-tight text-slate-800">VIN Scout<span className="text-primary">.</span></span>
          </div>
          <button 
            onClick={scrollToPricing}
            className="text-primary font-semibold text-sm hover:underline flex items-center gap-1 group"
          >
            Upgrade Plan <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Vehicle Content */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Hero / Summary */}
          <section id="hero" className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col items-center md:items-start">
            <div className="w-full space-y-4 text-center md:text-left">
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center shrink-0 self-center md:self-auto shadow-sm">
                  <Car className="text-white" size={24} />
                </div>
                <div>
                  <h1 className="text-2xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                    2019 Toyota Highlander
                  </h1>
                  <div className="flex items-center justify-center md:justify-start gap-2 mt-1">
                    <span className="text-slate-500 font-mono text-sm tracking-widest bg-slate-50 px-2 py-0.5 rounded border border-slate-100 uppercase">
                      6R08C204294
                    </span>
                    <CheckCircle2 size={16} className="text-green-500" />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Exclusive Sales Data */}
          <section id="sales" className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base md:text-lg font-bold text-slate-900 flex items-center gap-2">
                <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center text-white shadow-sm shadow-primary/20">
                  <Award size={16} />
                </div>
                Unlock Exclusive Records
              </h2>
              <div className="flex items-center gap-1.5 px-3 py-1 bg-green-50 border border-green-100 rounded-lg text-[9px] md:text-[10px] font-bold text-green-700 uppercase tracking-widest leading-none">
                <ShieldCheck size={12} />
                Verified
              </div>
            </div>
            
            <div className="group relative bg-white border border-slate-200 rounded-2xl p-3 md:p-4 hover:border-primary hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 overflow-hidden cursor-pointer">
              <div className="flex items-center gap-5 mb-4">
                <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden bg-slate-100 shrink-0 shadow-inner border border-slate-100 group-hover:scale-105 transition-transform duration-500">
                  <img 
                    src="https://images.unsplash.com/photo-1550355291-bbee04a92027?q=80&w=600&auto=format&fit=crop" 
                    alt="2019 Toyota Highlander" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="bg-primary text-white rounded-full p-1 shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      <ArrowRight size={14} />
                    </div>
                  </div>
                </div>
                
                <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-y-3 md:gap-y-0 gap-x-6">
                  <div className="flex flex-col justify-center">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <Clock size={10} className="text-slate-400" />
                      <span className="text-[8px] md:text-[9px] uppercase font-bold tracking-widest text-slate-400">Mileage</span>
                    </div>
                    <p className="font-bold text-sm md:text-base text-primary">6,991 <span className="text-[10px] opacity-70">MI</span></p>
                  </div>
                  
                  <div className="flex flex-col justify-center md:border-l md:border-slate-100 md:pl-5">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <AlertTriangle size={10} className="text-slate-400" />
                      <span className="text-[8px] md:text-[9px] uppercase font-bold tracking-widest text-slate-400">Condition</span>
                    </div>
                    <p className="font-bold text-sm md:text-base text-amber-600">Mechanical</p>
                  </div>
                  
                  <div className="flex flex-col justify-center md:border-l md:border-slate-100 md:pl-5">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <Zap size={10} className="text-slate-400" />
                      <span className="text-[8px] md:text-[9px] uppercase font-bold tracking-widest text-slate-400">Final Price</span>
                    </div>
                    <p className="font-bold text-sm md:text-base text-slate-900">$15,000</p>
                  </div>
                  
                  <div className="flex flex-col justify-center md:border-l md:border-slate-100 md:pl-5">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <Calendar size={10} className="text-slate-400" />
                      <span className="text-[8px] md:text-[9px] uppercase font-bold tracking-widest text-slate-400">Sold Date</span>
                    </div>
                    <p className="font-bold text-sm md:text-base text-slate-900 whitespace-nowrap">Mar 18, 2025</p>
                  </div>
                </div>
              </div>

              {/* Detailed Condition Notes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-3 border-t border-slate-100">
                <div className="flex items-start gap-2.5 p-2 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="mt-1 w-5 h-5 bg-amber-100 rounded flex items-center justify-center text-amber-600 shrink-0">
                    <AlertTriangle size={12} />
                  </div>
                  <div>
                    <h4 className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Reported Damage</h4>
                    <p className="text-[11px] font-medium text-slate-600 leading-snug">Minor front-end scratches and localized paint chipping on hood noted at last inspection.</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 p-2 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="mt-1 w-5 h-5 bg-green-100 rounded flex items-center justify-center text-green-600 shrink-0">
                    <History size={12} />
                  </div>
                  <div>
                    <h4 className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Maintenance History</h4>
                    <p className="text-[11px] font-medium text-slate-600 leading-snug">Full synthetic oil change and 21-point check performed at 6,500 mi. Factory recalls: 0.</p>
                  </div>
                </div>
              </div>

              <div className="absolute right-0 top-0 bottom-0 w-1 bg-primary transform scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300" />
            </div>
          </section>

          {/* Locked Records */}
          <section id="locked" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base md:text-lg font-bold text-slate-900 flex items-center gap-2">
                <div className="w-7 h-7 bg-slate-100 rounded-lg flex items-center justify-center text-slate-500 shadow-sm">
                  <ShieldCheck size={16} />
                </div>
                Dossier Records 
              </h2>
              <span className="text-[9px] md:text-[10px] font-bold text-primary uppercase tracking-widest px-3 py-1 bg-primary/5 rounded-lg border border-primary/10 leading-none">
                8 Sensitive Alerts
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              {LOCKED_RECORDS.map((record) => (
                <button 
                  key={record.id}
                  onClick={scrollToPricing}
                  className="group relative bg-gradient-to-br from-white to-slate-50 border border-slate-200 rounded-2xl p-4 text-left hover:border-primary hover:shadow-xl hover:shadow-primary/5 transition-all cursor-pointer overflow-hidden active:scale-[0.98]"
                >
                  <div className="relative z-10 space-y-4">
                    <div className="flex items-center justify-between">
                       <div className="flex items-center justify-center w-9 h-9 bg-accent rounded-xl text-slate-900 shadow-sm group-hover:scale-110 transition-transform duration-300">
                        <Lock size={18} fill="currentColor" />
                      </div>
                      <div className="px-2 py-0.5 bg-slate-900/5 rounded text-[8px] font-bold tracking-widest text-slate-400 uppercase">
                        Private
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="text-[9px] font-bold text-primary uppercase tracking-widest">Unlock To Reveal</span>
                        <ChevronRight size={10} className="text-primary" />
                      </div>
                      <h3 className="text-sm font-bold text-slate-800 leading-tight group-hover:text-primary transition-colors">
                        {record.title}
                      </h3>
                      <div className="mt-3 relative">
                        <p className="text-[11px] font-bold text-slate-400 blur-[5px] select-none line-clamp-1 leading-relaxed">
                          *** {record.preview} ***
                        </p>
                        <div className="absolute inset-0 flex items-center justify-start">
                          <span className="text-[10px] font-bold text-slate-400 opacity-60">•••••••••••••••••••••</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 h-1 bg-slate-100 group-hover:bg-primary transition-colors" />
                </button>
              ))}
            </div>
            
            <div className="pt-4 text-center">
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Click to authorize secure access to vehicle archives.</p>
            </div>
          </section>

        </div>

        {/* Right Column: Pricing & Conversion */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 h-fit space-y-6">
          <section id="pricing" className="space-y-6">
            <h2 className="text-xl font-extrabold text-slate-900 text-center lg:text-left">Choose Your Access Level</h2>
            
            {/* Primary: Subscription */}
            <motion.div 
              whileHover={{ y: -4 }}
              className="relative bg-white border-2 border-primary rounded-3xl p-6 shadow-xl shadow-primary/5 overflow-hidden"
            >
              <div className="absolute top-0 right-0 bg-primary text-white text-[10px] font-bold uppercase tracking-widest py-1 px-4 rounded-bl-xl">
                Best Value
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-xl text-slate-900">VIP Subscription</h3>
                    <p className="text-xs font-bold text-primary uppercase tracking-wider">Unlimited Access</p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-extrabold text-slate-900">$29.99</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">/ Month</p>
                  </div>
                </div>

                <ul className="space-y-3 pt-2">
                  {[
                    'Unlimited Window Stickers',
                    'Instant VIN Access',
                    'Downloadable PDF Reports',
                    'Cancel Anytime'
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                      <CheckCircle2 size={16} className="text-green-500 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>

                <button className="w-full bg-primary hover:bg-slate-900 text-white font-bold py-4 rounded-2xl shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2 group">
                  Unlock All Records Now
                  <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
                
                <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Most customers choose unlimited access</p>
              </div>
            </motion.div>

            {/* Secondary: Package */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-slate-300 transition-colors">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-slate-800 text-sm">Full Report + Sticker</h3>
                  <span className="text-[9px] bg-slate-100 text-slate-600 font-bold px-1.5 py-0.5 rounded uppercase">Best for One-Time</span>
                </div>
                <p className="font-bold text-lg text-slate-900">$50.00</p>
              </div>
              
              <div className="mb-4 flex items-center gap-2 bg-green-50 px-3 py-2 rounded-lg border border-green-100">
                <CheckCircle2 size={14} className="text-green-600" />
                <span className="text-[11px] font-bold text-green-700">Get a FREE bill of sale with this package</span>
              </div>

              <button className="w-full border-2 border-slate-800 text-slate-800 hover:bg-slate-800 hover:text-white font-bold py-3 rounded-xl transition-all text-sm">
                Get Single Report
              </button>
            </div>

            {/* Tertiary: Sticker */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 opacity-80 hover:opacity-100 transition-opacity">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-slate-600 text-sm">Window Sticker Only</h3>
                <p className="font-bold text-lg text-slate-700">$40.00</p>
              </div>
              <button className="w-full border-2 border-slate-200 text-slate-500 font-bold py-2.5 hover:text-slate-800 hover:border-slate-300 rounded-xl transition-all text-xs">
                Purchase Sticker
              </button>
            </div>

            {/* Trust Badges */}
            <div className="pt-4 flex flex-col gap-4">
              <div className="flex items-center justify-center gap-6 grayscale opacity-60">
                <div className="flex items-center gap-1 text-[10px] font-bold tracking-tighter"><ShieldCheck size={14} /> SECURE</div>
                <div className="flex items-center gap-1 text-[10px] font-bold tracking-tighter"><Zap size={14} /> INSTANT</div>
                <div className="flex items-center gap-1 text-[10px] font-bold tracking-tighter"><Award size={14} /> VERIFIED</div>
              </div>
              
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <p className="text-[11px] text-slate-500 italic leading-snug">
                  "I was able to find the exact auction history for this Toyota. The information is incredibly accurate and helped me negotiate $2,000 off the dealer price."
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <div className="w-4 h-4 bg-slate-300 rounded-full" />
                  <span className="text-[10px] font-bold text-slate-600 uppercase">James M., Verified User</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-0 inset-x-0 bg-white/90 backdrop-blur-lg border-t border-slate-200 p-4 z-50 md:hidden sticky-cta-shadow">
        <button 
          onClick={scrollToPricing}
          className="w-full bg-accent hover:bg-accent-hover text-slate-900 font-bold py-4 rounded-xl shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2 shadow-accent/20"
        >
          <Zap size={20} fill="currentColor" />
          Unlock Complete History Now
        </button>
      </div>
      
      {/* Footer Content */}
      <footer className="bg-slate-900 text-slate-500 py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 text-white mb-4">
              <div className="w-6 h-6 bg-primary rounded-md flex items-center justify-center text-[10px] font-bold tracking-tighter">VS</div>
              <span className="font-bold tracking-tight">VIN Scout<span className="text-primary">.</span></span>
            </div>
            <p className="text-xs leading-relaxed max-w-xs">
              Privacy guaranteed. 256-bit SSL encrypted checkout. We do not store your credit card information.
            </p>
          </div>
          
          <div className="flex gap-12">
            <div>
              <h4 className="text-white text-[10px] font-bold uppercase tracking-widest mb-4">Product</h4>
              <ul className="text-xs space-y-2">
                <li><button className="hover:text-white transition-colors">Pricing</button></li>
                <li><button className="hover:text-white transition-colors">VIN Lookup</button></li>
                <li><button className="hover:text-white transition-colors">Support</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white text-[10px] font-bold uppercase tracking-widest mb-4">Legal</h4>
              <ul className="text-xs space-y-2">
                <li><button className="hover:text-white transition-colors">Privacy Policy</button></li>
                <li><button className="hover:text-white transition-colors">Terms of Service</button></li>
                <li><button className="hover:text-white transition-colors">Refund Policy</button></li>
              </ul>
            </div>
          </div>
          
          <div className="md:text-right">
             <div className="inline-flex items-center gap-4 py-2 px-4 bg-slate-800 rounded-full">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => (
                    <div key={i} className="w-5 h-5 rounded-full border-2 border-slate-800 bg-slate-600" />
                  ))}
                </div>
                <span className="text-[10px] font-bold text-slate-300 uppercase tracking-tighter">12,402 Reports Unlocked Today</span>
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
