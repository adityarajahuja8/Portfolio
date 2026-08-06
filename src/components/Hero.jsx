import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaRocket, FaFileAlt, FaEnvelope } from 'react-icons/fa';
import heroVideo from '../assets/hero-video.mp4';
import PopupModal from './PopupModal';

const roles = [
  'Data Science Student',
  'Full Stack Developer',
  'Problem Solver',
  'Tech Enthusiast',
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isResumePopupOpen, setIsResumePopupOpen] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout;

    if (!isDeleting && displayed === current) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayed === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      const speed = isDeleting ? 40 : 80;
      timeout = setTimeout(() => {
        setDisplayed(
          isDeleting
            ? current.substring(0, displayed.length - 1)
            : current.substring(0, displayed.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, roleIndex]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-hero-gradient overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 dots-pattern opacity-30" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-purple/5 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1.5s' }} />

      {/* Floating decorative elements */}
      <motion.div
        className="absolute top-32 right-1/3 w-3 h-3 bg-accent rounded-full opacity-40"
        animate={{ y: [-10, 10, -10], x: [-5, 5, -5] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-40 left-1/4 w-2 h-2 bg-accent-purple rounded-full opacity-30"
        animate={{ y: [10, -15, 10] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-1/2 left-16 w-4 h-4 border border-accent/20 rounded rotate-45 opacity-30"
        animate={{ rotate: [45, 90, 45], y: [-5, 5, -5] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 pt-32 pb-24 w-full">
        <div className="grid lg:grid-cols-5 gap-16 items-center">
          {/* Left — Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-3 space-y-6"
          >
            <motion.p variants={itemVariants} className="text-accent font-mono text-sm tracking-wider uppercase">
              Welcome to my portfolio
            </motion.p>

            <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
              Hi, I'm{' '}
              <span className="gradient-text">Aditya</span>{' '}
              <span className="inline-block animate-float" style={{ animationDuration: '2s' }}>👋</span>
            </motion.h1>

            <motion.div variants={itemVariants} className="flex items-center gap-2 text-lg sm:text-xl text-text-secondary">
              <span className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
              <span>{displayed}</span>
              <span className="w-0.5 h-6 bg-accent animate-pulse" />
            </motion.div>

            {/* Code tagline */}
            <motion.div variants={itemVariants} className="code-block p-5 max-w-md">
              <div className="flex gap-2 mb-3">
                <span className="w-3 h-3 rounded-full bg-red-500/70" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <span className="w-3 h-3 rounded-full bg-green-500/70" />
              </div>
              <pre className="text-sm leading-relaxed">
                <span className="text-accent-purple">while</span>
                <span className="text-text-secondary">(!</span>
                <span className="text-green-400">success</span>
                <span className="text-text-secondary">)</span>
                <span className="text-text-secondary">{' {'}</span>
                {'\n'}
                <span className="text-text-muted">  </span>
                <span className="text-accent">learn</span>
                <span className="text-text-secondary">();</span>
                {'\n'}
                <span className="text-text-muted">  </span>
                <span className="text-accent">build</span>
                <span className="text-text-secondary">();</span>
                {'\n'}
                <span className="text-text-muted">  </span>
                <span className="text-accent">repeat</span>
                <span className="text-text-secondary">();</span>
                {'\n'}
                <span className="text-text-secondary">{'}'}</span>
              </pre>
            </motion.div>

            {/* Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-2">
              <a href="#projects" className="btn-primary">
                <FaRocket /> View Projects
              </a>
              <button onClick={() => setIsResumePopupOpen(true)} className="btn-secondary cursor-pointer">
                <FaFileAlt /> Resume
              </button>
              <a href="#contact" className="btn-secondary">
                <FaEnvelope /> Contact Me
              </a>
            </motion.div>
          </motion.div>

          {/* Right — Video */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
            className="lg:col-span-2 relative flex justify-center items-center w-full"
          >
            {/* Glow behind video */}
            <div className="absolute inset-0 bg-accent/10 rounded-3xl blur-3xl scale-90" />
            <div className="absolute inset-0 bg-accent-purple/8 rounded-3xl blur-2xl scale-95" />

            <div className="relative w-full max-w-sm sm:max-w-md mx-auto">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full aspect-[8.5/16] max-h-[80vh] object-cover object-[center_top] rounded-2xl relative z-10  shadow-[0_0_40px_rgba(var(--theme-accent),0.2)] border-2 border-accent/30 relative z-10"
                src={heroVideo}
              />

              {/* Floating badge */}
              <motion.div
                className="absolute -top-4 -right-2 bg-accent text-primary text-xs font-bold px-4 py-2 rounded-full shadow-lg shadow-accent/30 z-20"
                animate={{ y: [-3, 3, -3] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                ⚡ Open to work
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <PopupModal
        isOpen={isResumePopupOpen}
        onClose={() => setIsResumePopupOpen(false)}
        title="Resume Document"
        link="https://drive.google.com/file/d/1286BC5mgyipGvO6E_JcS8qdjodJti0VK/view"
      />

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-text-muted rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-1.5 bg-accent rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
