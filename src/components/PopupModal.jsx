import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaInfoCircle } from 'react-icons/fa';

export default function PopupModal({ isOpen, onClose, title, link }) {
  const getEmbedLink = (url) => {
    if (!url) return '';
    if (url.includes('drive.google.com') && url.includes('/view')) {
      return url.replace(/\/view(\?usp=sharing)?/, '/preview');
    }
    return url;
  };

  const embedLink = getEmbedLink(link);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="bg-[#1a1a2e] border border-white/10 rounded-2xl w-full max-w-5xl h-[85vh] sm:h-[90vh] shadow-2xl relative flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex justify-between items-center p-4 border-b border-white/10 bg-primary/50">
              <h3 className="text-lg font-bold text-text-primary">
                {title || 'Document Preview'}
              </h3>
              <button
                onClick={onClose}
                className="text-text-muted hover:text-white transition-colors p-2 bg-white/5 rounded-full hover:bg-white/10"
              >
                <FaTimes size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-grow w-full h-full bg-black/40 p-2 relative">
              {embedLink ? (
                <iframe
                  src={embedLink}
                  className="w-full h-full rounded-xl border-none"
                  title={title || 'Document'}
                  allow="autoplay"
                />
              ) : (
                <div className="flex items-center justify-center w-full h-full text-text-muted">
                  No document link provided.
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
