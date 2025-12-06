import { motion } from 'framer-motion';

export const Section = ({
  children,
  className = '',
  id,
  ...props
}) => {
  return (
    <section
      id={id}
      className={`py-20 px-6 md:px-12 lg:px-24 ${className}`}
      {...props}
    >
      <div className="max-w-7xl mx-auto">
        {children}
      </div>
    </section>
  );
};
