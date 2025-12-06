import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { Section } from '../common/Section';
import { GradientText } from '../common/GradientText';
import { ContactForm } from './ContactForm';
import { companyInfo } from '../../constants/company';
import { fadeInLeft, fadeInRight, fadeInUp } from '../../utils/animations';

export const Contact = () => {
  return (
    <Section id="contact" className="relative">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          <GradientText>お問い合わせ</GradientText>
        </h2>
        <p className="text-xl text-gray-600 dark:text-white/70 max-w-2xl mx-auto">
          ご質問やご相談がございましたら、お気軽にお問い合わせください
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Info */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInLeft}
          className="space-y-8"
        >
          <div className="glass-effect p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">お問い合わせ先</h3>

            <div className="space-y-6">
              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <div className="font-medium mb-1 text-gray-800 dark:text-white">メール</div>
                  <a
                    href={`mailto:${companyInfo.contact.email}`}
                    className="text-gray-600 dark:text-white/70 hover:text-gray-800 dark:hover:text-white transition-colors"
                  >
                    {companyInfo.contact.email}
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <div className="font-medium mb-1 text-gray-800 dark:text-white">電話</div>
                  <a
                    href={`tel:${companyInfo.contact.phone}`}
                    className="text-gray-600 dark:text-white/70 hover:text-gray-800 dark:hover:text-white transition-colors"
                  >
                    {companyInfo.contact.phone}
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <div className="font-medium mb-1 text-gray-800 dark:text-white">所在地</div>
                  <p className="text-gray-600 dark:text-white/70">{companyInfo.contact.address}</p>
                </div>
              </div>

              {/* Business Hours */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <div className="font-medium mb-1 text-gray-800 dark:text-white">営業時間</div>
                  <p className="text-gray-600 dark:text-white/70">平日 9:00 - 18:00</p>
                  <p className="text-gray-600 dark:text-white/70 text-sm mt-1">
                    (土日祝日を除く)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="glass-effect p-6 rounded-2xl"
          >
            <p className="text-gray-600 dark:text-white/70 text-sm">
              通常、お問い合わせいただいてから24時間以内にご返信いたします。
              お急ぎの場合は、お電話にてお問い合わせください。
            </p>
          </motion.div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInRight}
          className="glass-effect p-8 rounded-2xl"
        >
          <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">お問い合わせフォーム</h3>
          <ContactForm />
        </motion.div>
      </div>
    </Section>
  );
};
