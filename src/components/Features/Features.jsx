import { motion } from 'framer-motion';
import { Section } from '../common/Section';
import { GradientText } from '../common/GradientText';
import { FeatureCard } from './FeatureCard';
import { features } from '../../constants/features';
import { staggerContainer, fadeInUp } from '../../utils/animations';

export const Features = () => {
  return (
    <Section id="features" className="relative">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          <GradientText>AizenSupportの主要機能</GradientText>
        </h2>
        <p className="text-xl text-gray-600 dark:text-white/70 max-w-2xl mx-auto">
          最先端のAI技術で、お客様のビジネスを次のレベルへ
        </p>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {features.map((feature) => (
          <FeatureCard key={feature.id} feature={feature} />
        ))}
      </motion.div>
    </Section>
  );
};
