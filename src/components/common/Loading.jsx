import { motion } from 'framer-motion';

export const Loading = ({ text = 'جاري التحميل...' }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[200px] gap-4">
      <motion.div
        className="w-16 h-16 border-4 border-gold border-t-transparent rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      />
      <p className="text-lg text-gray-600">{text}</p>
    </div>
  );
};
