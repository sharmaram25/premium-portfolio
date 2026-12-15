import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Card from '../Card';

const experiences = [
  {
    id: 'northwind',
    company: 'Northwind Labs',
    role: 'Full-Stack Developer Intern',
    period: 'Jun 2025 - Sep 2025',
    details: [
      'Developed end-to-end web applications using React and Node.js',
      'Implemented responsive designs and optimized performance',
      'Collaborated with cross-functional teams on client projects'
    ]
  },
  {
    id: 'brightpath',
    company: 'Brightpath',
    role: 'Python Developer Intern',
    period: 'May 2024 - July 2024',
    details: [
      'Built data processing pipelines and automation tools',
      'Developed Django-based web applications',
      'Worked on data analysis and visualization projects'
    ]
  }
];

export default function ExperienceView() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl sm:text-4xl font-semibold text-deep-navy mb-2">
          Experience
        </h2>
        <div className="h-1 w-20 bg-gold"></div>
      </div>

      <div className="space-y-4">
        {experiences.map((exp) => (
          <Card
            key={exp.id}
            className="overflow-hidden cursor-pointer"
            onClick={() => setExpandedId(expandedId === exp.id ? null : exp.id)}
          >
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-xl font-semibold text-deep-navy">
                    {exp.role}
                  </h3>
                  <p className="text-ocean-blue font-medium">{exp.company}</p>
                </div>
                <span className="text-sm text-gray-500 bg-off-white px-3 py-1 rounded">
                  {exp.period}
                </span>
              </div>

              <AnimatePresence>
                {expandedId === exp.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <ul className="mt-4 space-y-2 border-t border-gray-200 pt-4">
                      {exp.details.map((detail, i) => (
                        <li key={i} className="flex gap-2 text-gray-700">
                          <span className="text-gold mt-1">•</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
