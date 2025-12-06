import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Twitter, Facebook, Linkedin } from 'lucide-react';
import { companyInfo } from '../../constants/company';

export const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-slate-900 via-purple-900/50 to-slate-900 dark:from-gray-950 dark:via-purple-950/50 dark:to-gray-950 border-t border-white/10 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold gradient-text mb-4">
              {companyInfo.name}
            </h3>
            <p className="text-gray-600 dark:text-white/70 mb-4">{companyInfo.tagline}</p>
            <p className="text-gray-500 dark:text-white/60 text-sm">{companyInfo.description}</p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">お問い合わせ</h4>
            <div className="space-y-3 text-gray-600 dark:text-white/70">
              <div className="flex items-center gap-2">
                <Mail size={18} className="text-purple-400" />
                <span className="text-sm">{companyInfo.contact.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={18} className="text-purple-400" />
                <span className="text-sm">{companyInfo.contact.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={18} className="text-purple-400" />
                <span className="text-sm">{companyInfo.contact.address}</span>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">フォローする</h4>
            <div className="flex gap-4">
              <motion.a
                href={companyInfo.social.twitter}
                whileHover={{ scale: 1.2, rotate: 5 }}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Twitter size={20} />
              </motion.a>
              <motion.a
                href={companyInfo.social.facebook}
                whileHover={{ scale: 1.2, rotate: -5 }}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Facebook size={20} />
              </motion.a>
              <motion.a
                href={companyInfo.social.linkedin}
                whileHover={{ scale: 1.2, rotate: 5 }}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Linkedin size={20} />
              </motion.a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-300 dark:border-white/10 pt-8 text-center text-gray-500 dark:text-white/50 text-sm">
          <p>&copy; {new Date().getFullYear()} {companyInfo.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
