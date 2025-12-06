import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Button } from '../common/Button';

export const PricingCard = ({ plan }) => {
  return (
    <motion.div
      whileHover={{
        scale: plan.popular ? 1.05 : 1.03,
        rotateY: 2,
      }}
      className={`relative p-8 rounded-3xl ${
        plan.popular
          ? 'glass-effect border-2 border-purple-500/50 shadow-2xl shadow-purple-500/20 md:scale-110'
          : 'glass-effect'
      }`}
    >
      {/* Popular Badge */}
      {plan.popular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-2 rounded-full text-sm font-bold shadow-lg">
            人気プラン
          </div>
        </div>
      )}

      {/* Plan Name */}
      <h3 className="text-2xl font-bold mb-2 text-gray-800 dark:text-white">{plan.name}</h3>
      <p className="text-gray-500 dark:text-white/60 mb-6">{plan.description}</p>

      {/* Price */}
      <div className="mb-8">
        <div className="flex items-baseline gap-2">
          {plan.price === 'カスタム' ? (
            <span className="text-4xl font-bold gradient-text">{plan.price}</span>
          ) : (
            <>
              <span className="text-2xl text-white/60">¥</span>
              <span className="text-5xl font-bold gradient-text">{plan.price}</span>
              <span className="text-white/60">/{plan.period}</span>
            </>
          )}
        </div>
      </div>

      {/* Features */}
      <ul className="space-y-4 mb-8">
        {plan.features.map((feature, index) => (
          <motion.li
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="flex items-start gap-3"
          >
            <div className={`flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br ${plan.gradient} flex items-center justify-center mt-0.5`}>
              <Check size={14} className="text-white" />
            </div>
            <span className="text-gray-600 dark:text-white/80">{feature}</span>
          </motion.li>
        ))}
      </ul>

      {/* CTA Button */}
      <Button
        variant={plan.popular ? 'primary' : 'secondary'}
        className="w-full"
      >
        {plan.buttonText}
      </Button>

      {/* Background Gradient */}
      {plan.popular && (
        <div className={`absolute inset-0 bg-gradient-to-br ${plan.gradient} opacity-5 rounded-3xl -z-10`} />
      )}
    </motion.div>
  );
};
