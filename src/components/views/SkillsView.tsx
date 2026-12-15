import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Card from '../Card';
import skillsData from '../../data/skills.json';

export default function SkillsView() {
  const [expandedSkill, setExpandedSkill] = useState<string | null>(null);

  // Group skills by technology type based on their labels
  const groupedSkills = {
    'Frontend': skillsData.filter(s => 
      ['React.js', 'HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'TailwindCSS', 'Bootstrap'].includes(s.label)
    ),
    'Backend': skillsData.filter(s => 
      ['Node.js', 'Python', 'Django', 'Spring Boot', 'REST APIs', 'Express.js'].includes(s.label)
    ),
    'Databases & Cloud': skillsData.filter(s => 
      ['Databases', 'MySQL', 'PostgreSQL', 'MongoDB', 'Firebase', 'AWS', 'Azure'].includes(s.label)
    ),
    'Tools & Other': skillsData.filter(s => 
      !['React.js', 'HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'TailwindCSS', 'Bootstrap',
        'Node.js', 'Python', 'Django', 'Spring Boot', 'REST APIs', 'Express.js',
        'Databases', 'MySQL', 'PostgreSQL', 'MongoDB', 'Firebase', 'AWS', 'Azure'].includes(s.label)
    )
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl sm:text-4xl font-semibold text-deep-navy mb-2">
          Skills & Technologies
        </h2>
        <div className="h-1 w-20 bg-gold"></div>
      </div>

      <div className="space-y-6">
        {Object.entries(groupedSkills).map(([category, categorySkills]) => {
          if (categorySkills.length === 0) return null;
          
          return (
            <Card key={category} className="p-6">
              <h3 className="text-lg font-semibold text-ocean-blue mb-4 uppercase tracking-wide">
                {category}
              </h3>
              
              <div className="flex flex-wrap gap-3">
                {categorySkills.map((skill) => (
                  <motion.button
                    key={skill.id}
                    onClick={() => setExpandedSkill(expandedSkill === skill.id ? null : skill.id)}
                    className={`px-4 py-2 rounded-lg border transition-all ${
                      expandedSkill === skill.id
                        ? 'bg-ocean-blue text-white border-ocean-blue'
                        : 'bg-white text-deep-navy border-gray-200 hover:border-ocean-blue'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {skill.label}
                  </motion.button>
                ))}
              </div>

              <AnimatePresence>
                {expandedSkill && categorySkills.find(s => s.id === expandedSkill) && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 p-4 bg-off-white rounded-lg">
                      <p className="text-gray-700 mb-2">
                        {categorySkills.find(s => s.id === expandedSkill)?.summary}
                      </p>
                      <p className="text-gray-600 text-sm">
                        {categorySkills.find(s => s.id === expandedSkill)?.detail}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
