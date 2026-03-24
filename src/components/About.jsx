import { motion } from 'framer-motion';
import { FaUser, FaChevronRight } from 'react-icons/fa';

export default function About() {
  return (
    <section id="about" className="relative py-24 bg-primary transition-colors duration-300">
      <div className="relative max-w-5xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold section-title section-title-center inline-flex items-center justify-center gap-3 text-text-primary">
            <FaUser className="text-text-primary" /> About <span className="text-accent-purple">Me</span>
          </h2>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-12 lg:gap-20 items-center justify-center">
          {/* Left Column: Minimalist Unique Offset Frame */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full max-w-sm shrink-0 flex justify-center perspective-1000"
          >
            <div className="relative w-64 h-80 sm:w-72 sm:h-96 group">
              {/* Minimalist Offset Wireframe */}
              <div className="absolute inset-0 rounded-2xl border border-text-muted/40 translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 group-hover:border-accent/40 transition-all duration-500 z-0" />

              {/* Main Image Container */}
              <div className="w-full h-full bg-slate-800 rounded-2xl overflow-hidden shadow-2xl relative z-10 border border-white/5 group-hover:border-white/10 transition-colors duration-500 flex flex-col items-center justify-center">
                {/* Image */}
                <img
                  src="/profile.png"
                  alt="Aditya Raj Ahuja"
                  className="w-full h-full object-cover absolute inset-0 z-20 opacity-0 transition-opacity duration-300"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                  onLoad={(e) => {
                    e.target.style.opacity = 1;
                  }}
                />

                {/* Fallback visual if profile.png is missing */}
                <FaUser className="text-6xl text-white/20 mb-4 z-10 relative" />
                <span className="text-white/40 text-sm font-medium tracking-wider z-10 relative">Your Photo Here</span>
                <span className="text-white/30 text-xs mt-2 px-6 text-center z-10 relative">Add 'profile.png' to the public folder</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex-1 w-full"
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-text-primary mb-1">
              I'm Aditya Raj Ahuja
            </h3>
            <p className="text-sm sm:text-base font-semibold text-accent-purple mb-6 uppercase tracking-wide">
              Data Science Student & Full Stack Developer
            </p>

            <div className="text-text-secondary text-sm sm:text-base leading-relaxed space-y-4 mb-8">
              <p>
                I’m a Data Science learner and Frontend Developer who loves turning raw data into meaningful insights and clean, interactive interfaces. Whether it's analyzing datasets or designing user experiences, I enjoy building solutions that are both functional and visually engaging.
              </p>
            </div>



            {/* Resume Button */}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#4C1D95] hover:bg-[#5B21B6] text-white text-sm font-semibold rounded-lg shadow-lg shadow-purple-900/30 transition-all duration-300 hover:gap-3 group"
            >
              Download Resume <FaChevronRight className="text-xs transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
