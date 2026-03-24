import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="relative bg-primary border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <a href="#home" className="text-xl font-bold tracking-tight">
            <span className="gradient-text">&lt;</span>
            <span className="text-text-primary">Aditya</span>
            <span className="gradient-text"> /&gt;</span>
          </a>

          {/* Social */}
          <div className="flex items-center gap-5">
            <a
              href="https://github.com/adityarajahuja8/"
              className="text-text-muted hover:text-accent transition-colors text-xl"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/aditya-raj-ahuja/"
              className="text-text-muted hover:text-accent transition-colors text-xl"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
              href="mailto:adityarajahuja8@gmail.com"
              className="text-text-muted hover:text-accent transition-colors text-xl"
              aria-label="Email"
            >
              <FaEnvelope />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-text-muted text-sm flex items-center gap-1">
            © {new Date().getFullYear()} Aditya Raj Ahuja. Made with
            <FaHeart className="text-red-400 text-xs" /> &amp; Code
          </p>
        </div>
      </div>
    </footer>
  );
}
