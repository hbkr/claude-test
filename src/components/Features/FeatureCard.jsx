import { motion } from 'framer-motion';
import { staggerItem } from '../../utils/animations';

export const FeatureCard = ({ feature }) => {
  const Icon = feature.icon;

  return (
    <motion.div
      variants={staggerItem}
      whileHover={{
        scale: 1.05,
        y: -10,
      }}
      className="glass-effect p-8 rounded-2xl group cursor-pointer relative overflow-hidden"
    >
      {/* Gradient Background on Hover */}
      <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

      <div className="relative z-10">
        {/* Icon */}
        <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
          <Icon size={32} className="text-white" />
        </div>

        {/* Title */}
        <h3 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all">
          {feature.title}
        </h3>

        {/* Description */}
        <p className="text-gray-600 dark:text-white/70 group-hover:text-gray-800 dark:group-hover:text-white/90 transition-colors">
          {feature.description}
        </p>
      </div>

      {/* Border Gradient */}
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-20 -z-10`} />
    </motion.div>
  );
};
