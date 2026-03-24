import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const fullStackProjects = [
  {
    title: 'OffSync',
    subtitle: 'Employee Leave Management System',
    description:
      'Full-stack HR system with role-based dashboards, authentication, and leave workflow management. Features admin, manager, and employee views with real-time updates.',
    image: '/projects/offsync.png',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    github: 'https://github.com/adityarajahuja8/OffSync',
    live: 'https://off-sync.vercel.app/',
  },
  {
    title: 'MoneyMetric',
    subtitle: 'Personal Finance Tracker',
    description:
      'A modern Personal Finance Tracker web application that helps users manage their income, expenses, and overall financial activity efficiently.',
    image: '/projects/moneymetric.png',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    github: 'https://github.com/adityarajahuja8/MoneyMetric',
    live: 'https://money-metric-umber.vercel.app/login',
  },
];

const dsProjects = [
  {
    title: 'EduPredict',
    subtitle: 'Student Performance Prediction System',
    description:
      'ML-based prediction system using structured datasets to forecast student performance. Implements regression, classification, and data preprocessing pipelines.',
    image: '/projects/edupredict.jpg',
    tech: ['Python', 'Pandas', 'Scikit-learn', 'Matplotlib'],
    github: 'https://github.com/adityarajahuja8/EduPredict-Student-Performance-Intelligence-',
  },
  {
    title: 'Coffee Chain Sales Analysis',
    subtitle: 'Data Analysis Dashboard',
    description:
      'Comprehensive data analysis dashboard with insights and visualization on sales trends, customer behavior, and regional performance metrics.',
    image: '/projects/coffee_chain.jpg',
    tech: ['Python', 'Pandas', 'Seaborn', 'EDA'],
    github: 'https://github.com/adityarajahuja8/PythonProject',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

function ProjectCard({ project }) {
  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -8, scale: 1.02 }}
      className="project-card group overflow-hidden"
    >
      {/* Top accent bar */}
      <div className="project-card-accent" />

      <div className="relative z-10 flex flex-col h-full">
        {/* Project Image Banner */}
        <div className="w-full h-48 sm:h-56 mb-5 rounded-xl overflow-hidden bg-primary/40 border border-white/5 group-hover:border-accent/30 transition-colors relative">
           {project.image ? (
             <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
           ) : (
             <div className="w-full h-full flex flex-col items-center justify-center text-text-muted bg-primary/20">
                <span className="text-sm font-medium">Project Snapshot</span>
             </div>
           )}
           <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
        </div>

        <div className="mb-3 px-1">
          <h3 className="text-xl font-bold text-text-primary group-hover:text-accent transition-colors duration-300">
            {project.title}
          </h3>
          <p className="text-accent text-sm font-medium mt-1">{project.subtitle}</p>
        </div>

        <p className="text-text-secondary text-sm leading-relaxed mb-4 flex-grow px-1">{project.description}</p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((t) => (
            <span key={t} className="project-tech-badge">
              {t}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-secondary text-sm !py-2 !px-4">
              <FaGithub /> GitHub
            </a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-primary text-sm !py-2 !px-4">
              <FaExternalLinkAlt /> Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeTab, setActiveTab] = useState('fullstack');

  return (
    <section id="projects" className="relative py-24">
      {/* Background decorations */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-72 h-72 bg-accent-purple/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold section-title section-title-center">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-text-secondary mt-6 max-w-xl mx-auto">
            A selection of projects I've worked on across Full Stack and Data Science
          </p>
        </motion.div>

        {/* Tab Switcher */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex rounded-xl p-1" style={{ background: 'rgba(15,23,42,0.8)', border: '1px solid rgba(148,163,184,0.1)' }}>
            <button
              onClick={() => setActiveTab('fullstack')}
              className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 ${activeTab === 'fullstack'
                ? 'bg-accent text-primary shadow-lg shadow-accent/20'
                : 'text-text-secondary hover:text-text-primary'
                }`}
            >
              🔹 Full Stack
            </button>
            <button
              onClick={() => setActiveTab('datascience')}
              className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 ${activeTab === 'datascience'
                ? 'bg-accent-purple text-white shadow-lg shadow-accent-purple/20'
                : 'text-text-secondary hover:text-text-primary'
                }`}
            >
              📊 Data Science
            </button>
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div
          key={activeTab}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className={`grid gap-8 ${(activeTab === 'fullstack' ? fullStackProjects : dsProjects).length === 1
            ? 'max-w-md mx-auto grid-cols-1'
            : 'md:grid-cols-2 lg:grid-cols-3'
            }`}
        >
          {(activeTab === 'fullstack' ? fullStackProjects : dsProjects).map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
