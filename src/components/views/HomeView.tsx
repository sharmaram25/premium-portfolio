import { motion } from 'framer-motion';
import Card from '../Card';
import { useExperienceStore } from '../../store/useExperienceStore';

export default function HomeView() {
  const { meta, setActiveZone } = useExperienceStore();

  return (
    <div className="flex items-center justify-center min-h-[80vh]">
      <Card className="p-12 sm:p-16 max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="text-5xl sm:text-6xl font-semibold text-deep-navy mb-6">
            Alex Morgan
          </h1>
          <p className="text-xl sm:text-2xl text-ocean-blue font-medium mb-4">
            {meta.tagline}
          </p>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
            {meta.onPrimary}
          </p>
          
          <div className="flex gap-4 justify-center flex-wrap">
            <motion.button
              onClick={() => setActiveZone('projects')}
              className="px-6 py-3 bg-ocean-blue text-white rounded-lg font-medium shadow-sm hover:shadow-md"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              View Projects
            </motion.button>
            <motion.button
              onClick={() => setActiveZone('connect')}
              className="px-6 py-3 border-2 border-ocean-blue text-ocean-blue rounded-lg font-medium hover:bg-ocean-blue hover:text-white"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              Get in Touch
            </motion.button>
          </div>
        </motion.div>
      </Card>
    </div>
  );
}
