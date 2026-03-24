import { motion } from 'framer-motion';
import { FaCloud, FaCogs, FaNetworkWired, FaLaptopCode, FaCertificate, FaExternalLinkAlt } from 'react-icons/fa';

const certificates = [
  {
    title: 'Cloud Computing',
    issuer: 'IIT Kharagpur',
    icon: FaCloud,
    color: 'text-blue-400',
    link: 'https://archive.nptel.ac.in/content/noc/NOC25/SEM1/Ecertificates/106/noc25-cs11/Course/NPTEL25CS11S143730157304228335.pdf',
    image: '/certificates/cloud.png',
  },
  {
    title: 'Software Engineering: Implementation & Testing',
    issuer: 'Online Certification',
    icon: FaCogs,
    color: 'text-green-400',
    link: 'https://www.coursera.org/account/accomplishments/verify/RZ9NLGA72LFB?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course',
    image: '/certificates/software.png',
  },
  {
    title: 'Fundamentals of Network Communication',
    issuer: 'Online Certification',
    icon: FaNetworkWired,
    color: 'text-yellow-400',
    link: 'https://www.coursera.org/account/accomplishments/verify/861O08GUSFQC?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course',
    image: '/certificates/networks.png',
  },
];

const training = [
  {
    title: 'Full Stack Web Development',
    detail: 'MERN Stack',
    icon: FaLaptopCode,
    color: 'text-accent',
    link: 'https://www.cipherschools.com/certificate/preview?id=689f6684ab59d1f6d4952bc4',
    image: '/certificates/training_cipher.png',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function Certificates() {
  return (
    <section id="certificates" className="relative py-24 bg-section-gradient">
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent-purple/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold section-title section-title-center">
            Certificates & <span className="gradient-text">Training</span>
          </h2>
          <p className="text-text-secondary mt-6 max-w-xl mx-auto">
            Certifications and specialized training I've completed
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Training (Left side) */}
          <div>
            <h3 className="text-xl font-bold text-text-primary mb-6 flex items-center gap-2">
              <FaLaptopCode className="text-accent-purple" /> Training
            </h3>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1"
            >
              {training.map((t) => (
                <motion.a
                  key={t.title}
                  href={t.link || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={itemVariants}
                  className="glass-card glass-card-hover group flex flex-col overflow-hidden transition-all duration-300 relative cursor-pointer"
                >
                  <div className="absolute top-4 right-4 z-20 text-white/0 group-hover:text-accent opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
                    <FaExternalLinkAlt />
                  </div>
                  <div className="w-full h-40 bg-primary/40 relative overflow-hidden border-b border-white/5">
                    {t.image ? (
                      <img src={t.image} alt={t.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <t.icon className="text-5xl text-accent/20 transition-colors duration-500 group-hover:text-accent/50" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                  </div>
                  <div className="p-5 flex-grow relative z-10">
                    <div className={`text-2xl mb-3 ${t.color}`}>
                      <t.icon />
                    </div>
                    <p className="font-bold text-text-primary text-lg leading-snug group-hover:text-accent transition-colors pr-6">
                      {t.title}
                    </p>
                    <p className="text-sm font-medium text-accent mt-2">{t.detail}</p>
                  </div>
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Certificates (Right side) */}
          <div>
            <h3 className="text-xl font-bold text-text-primary mb-6 flex items-center gap-2">
              <FaCertificate className="text-accent" /> Certificates
            </h3>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1"
            >
              {certificates.map((cert) => (
                <motion.a
                  key={cert.title}
                  href={cert.link || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={itemVariants}
                  className="glass-card glass-card-hover group flex flex-col overflow-hidden transition-all duration-300 relative cursor-pointer"
                >
                  <div className="absolute top-4 right-4 z-20 text-white/0 group-hover:text-accent opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
                    <FaExternalLinkAlt />
                  </div>
                  <div className="w-full h-40 bg-primary/40 relative overflow-hidden border-b border-white/5">
                    {cert.image ? (
                      <img src={cert.image} alt={cert.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <cert.icon className="text-5xl text-accent/20 transition-colors duration-500 group-hover:text-accent/40" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                  </div>
                  <div className="p-5 flex-grow relative z-10">
                    <div className={`text-2xl mb-3 ${cert.color}`}>
                      <cert.icon />
                    </div>
                    <p className="font-bold text-text-primary text-lg leading-snug group-hover:text-accent transition-colors pr-6">
                      {cert.title}
                    </p>
                    <p className="text-sm text-text-muted mt-2">{cert.issuer}</p>
                  </div>
                </motion.a>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
