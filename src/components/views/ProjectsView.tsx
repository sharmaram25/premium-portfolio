import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Card from '../Card';
import projectsData from '../../data/projects.json';

export default function ProjectsView() {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const selected = projectsData.find(p => p.id === selectedProject);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl sm:text-4xl font-semibold text-deep-navy mb-2">
          Projects
        </h2>
        <div className="h-1 w-20 bg-gold"></div>
      </div>

      <AnimatePresence mode="wait">
        {!selectedProject ? (
          <motion.div
            key="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {projectsData.map((project) => (
              <Card
                key={project.id}
                className="p-6 cursor-pointer hover:shadow-xl"
                onClick={() => setSelectedProject(project.id)}
                whileHover={{ y: -4 }}
              >
                <h3 className="text-lg font-semibold text-deep-navy mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {project.summary}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.slice(0, 3).map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs px-2 py-1 bg-off-white text-ocean-blue rounded"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 3 && (
                    <span className="text-xs px-2 py-1 text-gray-500">
                      +{project.tech.length - 3}
                    </span>
                  )}
                </div>
              </Card>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="detail"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <Card className="p-8">
              <button
                onClick={() => setSelectedProject(null)}
                className="text-ocean-blue hover:underline mb-6 flex items-center gap-2"
              >
                ← Back to projects
              </button>

              <h3 className="text-3xl font-semibold text-deep-navy mb-4">
                {selected?.title}
              </h3>
              
              <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                {selected?.summary}
              </p>

              <div className="mb-6">
                <h4 className="text-sm uppercase tracking-wide text-gray-500 mb-3">
                  Technologies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selected?.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-ocean-blue text-white rounded text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-4 pt-4 border-t border-gray-200">
                {selected?.hostedUrl && (
                  <a
                    href={selected.hostedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2 bg-ocean-blue text-white rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    Live Demo
                  </a>
                )}
                {selected?.notes.includes('GitHub:') && (
                  <a
                    href={selected.notes.split('GitHub: ')[1].split(' |')[0].trim()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2 border-2 border-ocean-blue text-ocean-blue rounded-lg hover:bg-ocean-blue hover:text-white transition-all"
                  >
                    GitHub
                  </a>
                )}
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
