import { motion } from 'framer-motion';
import { Section } from '../common/Section';
import { GradientText } from '../common/GradientText';
import { PricingCard } from './PricingCard';
import { pricingPlans } from '../../constants/pricing';
import { staggerContainer, staggerItem, fadeInUp } from '../../utils/animations';

export const Pricing = () => {
  return (
    <Section id="pricing" className="relative">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          <GradientText>料金プラン</GradientText>
        </h2>
        <p className="text-xl text-gray-600 dark:text-white/70 max-w-2xl mx-auto">
          ビジネスの規模に合わせて最適なプランをお選びください
        </p>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-8 max-w-6xl mx-auto"
      >
        {pricingPlans.map((plan) => (
          <motion.div key={plan.id} variants={staggerItem}>
            <PricingCard plan={plan} />
          </motion.div>
        ))}
      </motion.div>

      {/* Additional Info */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6 }}
        className="text-center mt-12 text-gray-500 dark:text-white/60"
      >
        <p>すべてのプランに14日間の無料トライアルが含まれます</p>
        <p className="mt-2">クレジットカード登録不要でお試しいただけます</p>
      </motion.div>
    </Section>
  );
};
