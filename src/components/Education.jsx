import { motion } from 'framer-motion';
import { FaGraduationCap, FaUniversity } from 'react-icons/fa';

const educationData = [
  {
    degree: 'Bachelor of Technology - Computer Science and Engineering',
    institution: 'Lovely Professional University, Phagwara, Punjab',
    duration: 'Aug 2023 - Present',
    score: 'CGPA: 7.8',
    description: 'Pursuing my undergraduate degree with a strong focus on full-stack development, software engineering, and modern web application life-cycles.',
  },
  {
    degree: 'Intermediate (12th Grade)',
    institution: 'Nirmala Convent Sr. Sec. School, Haldwani, Uttarakhand',
    duration: 'Apr 2022 - Mar 2023',
    score: 'Percentage: 74%',
    description: 'Completed higher secondary education.',
  },
  {
    degree: 'Matriculation (10th Grade)',
    institution: 'Nirmala Convent Sr. Sec. School, Haldwani, Uttarakhand',
    duration: 'Apr 2021 - Mar 2022',
    score: 'Percentage: 71%',
    description: 'Completed secondary education.',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Education() {
  return (
    <section id="education" className="relative py-24">
      {/* Background decorations */}
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="relative max-w-5xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold section-title section-title-center inline-flex items-center justify-center gap-3 drop-shadow-[3px_3px_0px_rgba(0,212,255,0.4)]">
            <FaGraduationCap className="text-text-primary" /> My <span className="gradient-text">Education</span>
          </h2>
          <p className="text-text-secondary mt-6 max-w-xl mx-auto">
            My academic background and qualifications
          </p>
        </motion.div>

        {/* Education Timeline / Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="space-y-6"
        >
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              className="group relative glass-card p-6 sm:p-8 rounded-3xl overflow-hidden shadow-lg transition-transform duration-300"
            >
              <div className="project-card-accent" />
              
              <div className="relative z-10 flex flex-col md:flex-row gap-6 items-start md:items-center">
                {/* Icon wrapper */}
                <div className="w-16 h-16 rounded-2xl bg-primary/50 border border-white/10 flex items-center justify-center text-3xl text-accent shadow-inner shrink-0 group-hover:bg-accent/10 group-hover:text-accent-purple transition-all duration-300">
                  <FaUniversity />
                </div>
                
                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-xl sm:text-2xl font-bold text-text-primary group-hover:text-accent transition-colors duration-300">
                    {edu.degree}
                  </h3>
                  <p className="text-text-secondary font-medium mt-1">
                    {edu.institution}
                  </p>
                  <p className="text-sm text-text-muted mt-3 leading-relaxed">
                    {edu.description}
                  </p>
                </div>
                
                {/* Meta details (Right side on desktop) */}
                <div className="md:text-right shrink-0">
                  <p className="text-accent font-semibold bg-accent/10 px-4 py-1.5 rounded-full inline-block text-sm border border-accent/20">
                    {edu.duration}
                  </p>
                  <p className="text-text-secondary font-medium mt-3 text-sm">
                    {edu.score}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
