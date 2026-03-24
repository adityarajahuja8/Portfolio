import { motion } from 'framer-motion';
import { FaStar, FaTrophy } from 'react-icons/fa';
import { SiHackerrank } from 'react-icons/si';

export default function Achievements() {
  return (
    <section className="relative py-24">
      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold section-title section-title-center">
            <span className="gradient-text">Achievements</span>
          </h2>
        </motion.div>

        {/* Achievement Card */}
        <div className="flex justify-center w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-2xl"
          >
            <div className="glass-card p-10 text-center relative overflow-hidden group hover:border-accent/30 transition-all duration-300">
              {/* Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-accent-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10 flex flex-col items-center">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-block"
                >
                  <SiHackerrank className="text-6xl text-green-400 mb-5" />
                </motion.div>

                <div className="flex items-center justify-center gap-2 mb-4">
                  {[...Array(4)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400 text-2xl" />
                  ))}
                  <FaStar className="text-text-muted text-2xl" />
                </div>

                <h3 className="text-2xl font-bold text-text-primary mb-3">
                  4-Star HackerRank
                </h3>
                <p className="text-text-secondary text-base max-w-lg mx-auto">
                  Demonstrated strong problem-solving skills through competitive programming challenges and consistent algorithmic practice.
                </p>
              </div>

              {/* Trophy deco */}
              <FaTrophy className="absolute -bottom-6 -right-6 text-9xl text-accent/5 group-hover:text-accent/10 transition-colors duration-500" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
