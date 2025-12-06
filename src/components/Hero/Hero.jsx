import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Button } from '../common/Button';
import { GradientText } from '../common/GradientText';
import { AnimatedBackground } from './AnimatedBackground';
import { companyInfo } from '../../constants/company';
import { fadeInUp } from '../../utils/animations';

export const Hero = () => {
  const handleScrollToFeatures = () => {
    const element = document.querySelector('#features');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <AnimatedBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-32 text-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="space-y-8"
        >
          {/* Main Headline */}
          <motion.h1
            className="text-5xl md:text-7xl font-bold leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <GradientText>{companyInfo.tagline}</GradientText>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            className="text-xl md:text-2xl text-white/80 dark:text-white/80 text-gray-700 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {companyInfo.description}
            <br />
            AIとヒューマンタッチで、お客様に最高の体験を。
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Button variant="primary" onClick={handleScrollToContact}>
              無料で始める
            </Button>
            <Button variant="secondary" onClick={handleScrollToFeatures}>
              詳しく見る
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-4xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <div className="glass-effect p-6 rounded-2xl">
              <div className="text-4xl font-bold gradient-text">24/7</div>
              <div className="text-white/70 dark:text-white/70 text-gray-600 mt-2">いつでも対応</div>
            </div>
            <div className="glass-effect p-6 rounded-2xl">
              <div className="text-4xl font-bold gradient-text">100+</div>
              <div className="text-white/70 dark:text-white/70 text-gray-600 mt-2">対応言語</div>
            </div>
            <div className="glass-effect p-6 rounded-2xl">
              <div className="text-4xl font-bold gradient-text">99.9%</div>
              <div className="text-white/70 dark:text-white/70 text-gray-600 mt-2">稼働率</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{
            y: [0, 10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <ChevronDown
            size={32}
            className="text-white/50 dark:text-white/50 text-gray-400 cursor-pointer hover:text-white/80 dark:hover:text-white/80 hover:text-gray-600 transition-colors"
            onClick={handleScrollToFeatures}
          />
        </motion.div>
      </div>
    </section>
  );
};
