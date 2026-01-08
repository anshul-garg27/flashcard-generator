import { motion } from 'framer-motion';
import { Grid, List, Layout } from 'lucide-react';

export default function LayoutSwitcher({ layout, onLayoutChange }) {
  const layouts = [
    { id: 'grid', icon: Grid, label: 'Grid' },
    { id: 'masonry', icon: Layout, label: 'Masonry' },
    { id: 'carousel', icon: List, label: 'Carousel' }
  ];

  return (
    <motion.div 
      className="flex items-center space-x-2 bg-gray-800 rounded-lg p-1 border border-gray-700"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      {layouts.map((layoutOption) => {
        const Icon = layoutOption.icon;
        const isActive = layout === layoutOption.id;
        
        return (
          <motion.button
            key={layoutOption.id}
            onClick={() => onLayoutChange(layoutOption.id)}
            className={`relative px-4 py-2 rounded-lg flex items-center space-x-2 transition-all duration-200 ${
              isActive 
                ? 'bg-orange-500 text-white' 
                : 'text-gray-300 hover:text-white hover:bg-gray-700'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Icon className="w-4 h-4" />
            <span className="text-sm font-medium">{layoutOption.label}</span>
          </motion.button>
        );
      })}
    </motion.div>
  );
}
