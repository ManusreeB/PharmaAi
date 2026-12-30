import { Link } from 'react-router-dom';
import { ShieldCheck, Mail, BookOpen } from 'lucide-react';
import Logo from './Logo.jsx';

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & About */}
          <div className="lg:col-span-1">
            <Logo />
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Learn Pharmacy Smarter. Explore Science Better. Powered by AI. Built to make
              pharmaceutical concepts crystal clear for B.Pharmacy students.
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-[#0369A1] ring-1 ring-sky-100">
              <BookOpen className="h-3.5 w-3.5" />
              Academic Study Companion
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Quick Links
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li><Link to="/assistant" className="hover:text-[#0284C7]">AI Assistant</Link></li>
              <li><Link to="/drug-explorer" className="hover:text-[#0284C7]">Drug Explorer</Link></li>
              <li><Link to="/notes" className="hover:text-[#0284C7]">Smart Notes</Link></li>
              <li><Link to="/quiz" className="hover:text-[#0284C7]">Quiz Generator</Link></li>
              <li><Link to="/flashcards" className="hover:text-[#0284C7]">Flashcards</Link></li>
              <li><Link to="/pharmacognosy" className="hover:text-[#0284C7]">Pharmacognosy Hub</Link></li>
              <li><Link to="/dictionary" className="hover:text-[#0284C7]">Pharmacy Dictionary</Link></li>
            </ul>
          </div>

          {/* Legal & About */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Information
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li><Link to="/about" className="hover:text-[#0284C7]">About Us &amp; Creator</Link></li>
              <li><Link to="/contact" className="hover:text-[#0284C7]">Contact Us</Link></li>
              <li><Link to="/disclaimer" className="hover:text-[#0284C7]">Medical Disclaimer</Link></li>
              <li><Link to="/privacy" className="hover:text-[#0284C7]">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Contact Info
            </h3>
            <div className="mt-3 space-y-2.5 text-sm text-slate-600">
              <p className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" />
                <span>Reach out via the <Link to="/contact" className="font-medium text-[#0284C7] hover:underline">Contact page</Link> for academic feedback or suggestions.</span>
              </p>
              <p className="text-xs leading-relaxed text-slate-500">
                Bhaskar Pharmacy College<br />
                B.Pharmacy Student Education Initiative
              </p>
            </div>
          </div>
        </div>

        {/* Persistent Educational Notice */}
        <div className="mt-10 flex items-start gap-2.5 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" />
          <p>
            <strong className="font-semibold text-slate-800">Educational Notice:</strong> PharmaAI
            is strictly an educational tool for pharmacy learning and exam preparation. It does not
            provide medical advice, diagnosis, prescriptions, or personal dosage recommendations.
            Always consult a qualified doctor or registered pharmacist for personal health decisions
            and verify academic facts against standard references (IP, USP, BP, Goodman &amp; Gilman).
          </p>
        </div>

        {/* Copyright & Creator Credit */}
        <div className="mt-6 border-t border-slate-100 pt-6 text-center text-xs text-slate-500">
          © 2026 PharmaAI · Created by Manusree Bandari, First-Year B.Pharmacy, Bhaskar Pharmacy College.
        </div>
      </div>
    </footer>
  );
}
