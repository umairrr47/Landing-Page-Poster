import { Instagram, Twitter, Facebook, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-gradient-to-b from-transparent to-indigo-950/50">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-white mb-4" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
              Lifestyle Premium
            </h3>
            <p className="text-purple-200/70 mb-6" style={{ lineHeight: 1.6 }}>
              Elevate your daily life with exclusive access to yoga, music, wellness, and personalized experiences.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                <Instagram className="w-5 h-5 text-purple-200" />
              </a>
              <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                <Twitter className="w-5 h-5 text-purple-200" />
              </a>
              <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                <Facebook className="w-5 h-5 text-purple-200" />
              </a>
              <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                <Mail className="w-5 h-5 text-purple-200" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white mb-4" style={{ fontWeight: 600 }}>
              Quick Links
            </h4>
            <ul className="space-y-3">
              {['About Us', 'Events', 'Membership', 'Contact'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-purple-200/70 hover:text-purple-200 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white mb-4" style={{ fontWeight: 600 }}>
              Legal
            </h4>
            <ul className="space-y-3">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Refund Policy'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-purple-200/70 hover:text-purple-200 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-purple-200/60 text-sm">
            © 2025 Lifestyle Premium. All rights reserved.
          </p>
          <p className="text-purple-200/60 text-sm">
            Designed with ❤️ for premium experiences
          </p>
        </div>
      </div>
    </footer>
  );
}
