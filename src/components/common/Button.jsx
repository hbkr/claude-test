import { motion } from 'framer-motion';

export const Button = ({
  children,
  variant = 'primary',
  onClick,
  className = '',
  ...props
}) => {
  const baseClass = 'px-8 py-4 rounded-full font-semibold transition-all duration-300 cursor-pointer';

  const variants = {
    primary: 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-lg hover:shadow-2xl hover:shadow-purple-500/50',
    secondary: 'bg-white/10 backdrop-blur border border-white/20 hover:bg-white/20',
    outline: 'border-2 border-white/50 hover:bg-white/10',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseClass} ${variants[variant]} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.button>
  );
};
