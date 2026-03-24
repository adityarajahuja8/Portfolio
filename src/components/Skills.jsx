import { motion } from 'framer-motion';
import {
  SiCplusplus, SiJavascript, SiC, SiPython, SiMongodb, SiFigma, SiCanva,
  SiHtml5, SiCss, SiReact, SiPandas, SiNumpy, SiScikitlearn,
  SiExpress, SiNodedotjs, SiTailwindcss, SiMysql, SiFirebase, SiGit, SiPostman
} from 'react-icons/si';
import { TbSql } from 'react-icons/tb';
import { FaBrain, FaChartBar, FaChartPie, FaJava } from 'react-icons/fa';
import { MdOutlineTableChart, MdComputer } from 'react-icons/md';

const allSkills = [
  // Full Stack & Web
  { name: 'ReactJS', icon: SiReact, color: 'text-[#61DAFB]' },
  { name: 'ExpressJS', icon: SiExpress, color: 'text-white' },
  { name: 'NodeJS', icon: SiNodedotjs, color: 'text-[#339933]' },
  { name: 'TailwindCSS', icon: SiTailwindcss, color: 'text-[#06B6D4]' },
  { name: 'HTML5', icon: SiHtml5, color: 'text-[#E34F26]' },
  { name: 'CSS3', icon: SiCss, color: 'text-[#1572B6]' },
  { name: 'JavaScript', icon: SiJavascript, color: 'text-[#F7DF1E]' },
  // Languages
  { name: 'C++', icon: SiCplusplus, color: 'text-[#00599C]' },
  { name: 'C', icon: SiC, color: 'text-[#A8B9CC]' },
  { name: 'Python', icon: SiPython, color: 'text-[#3776AB]' },
  { name: 'Java', icon: FaJava, color: 'text-[#007396]' },
  // Data Science & DB
  { name: 'Machine Learning', icon: FaBrain, color: 'text-pink-400' },
  { name: 'Pandas', icon: SiPandas, color: 'text-[#150458]' },
  { name: 'NumPy', icon: SiNumpy, color: 'text-[#013243]' },
  { name: 'Matplotlib', icon: FaChartBar, color: 'text-[#11557c]' },
  { name: 'Scikit-learn', icon: SiScikitlearn, color: 'text-[#F7931E]' },
  { name: 'Power BI', icon: FaChartPie, color: 'text-[#F2C811]' },
  { name: 'MongoDB', icon: SiMongodb, color: 'text-[#47A248]' },
  { name: 'MySQL', icon: SiMysql, color: 'text-[#4479A1]' },
  { name: 'SQL', icon: TbSql, color: 'text-[#cc2927]' },
  // Tools
  { name: 'Excel', icon: MdOutlineTableChart, color: 'text-[#217346]' },
  { name: 'Git', icon: SiGit, color: 'text-[#F05032]' },
  { name: 'Figma', icon: SiFigma, color: 'text-[#F24E1E]' },
  { name: 'Canva', icon: SiCanva, color: 'text-[#00C4CC]' },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 bg-section-gradient overflow-hidden">
      {/* Background glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-purple/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold section-title section-title-center inline-flex items-center justify-center gap-3">
            <MdComputer className="text-accent" /> Skills & <span className="gradient-text">Abilities</span>
          </h2>
          <p className="text-text-secondary mt-6 max-w-xl mx-auto">
            Technologies, languages, and tools I work with to bring ideas to life
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="p-8 sm:p-12 rounded-3xl" style={{ background: 'var(--theme-card-bg-start)', border: '1px solid var(--theme-glass-border)', boxShadow: '0 20px 50px rgba(0,0,0,0.3)' }}>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="flex flex-wrap justify-center gap-4 sm:gap-6"
          >
            {allSkills.map((skill) => (
              <motion.div
                key={skill.name}
                variants={itemVariants}
                whileHover={{ y: -5, scale: 1.05 }}
                className="group relative glass-card p-6 rounded-2xl cursor-default flex flex-col items-center justify-center w-[130px] h-[130px] sm:w-[150px] sm:h-[150px] overflow-hidden shadow-lg"
              >
                 <div className="project-card-accent" />
                 <div className="relative z-10 flex flex-col items-center gap-3">
                    <skill.icon className={`text-4xl sm:text-5xl ${skill.color} group-hover:scale-110 transition-transform duration-300`} />
                    <span className="text-sm font-medium text-text-primary text-center mt-1 group-hover:text-accent transition-colors duration-300">
                      {skill.name}
                    </span>
                 </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
