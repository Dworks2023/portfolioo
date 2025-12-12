import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import { useTheme } from '../../hooks/useTheme';
import cert1 from '../../assets/Intoduction to Analytics.png';
import cert2 from '../../assets/Intoduction to Develop Critical Thinking.png';
import cert3 from '../../assets/Essentials for Academic Success.png';
import cert4 from '../../assets/R for Data Science.png';

const certificates = [
  {
    id: 1,
    title: "Intoduction to Analytics",
    organization: "Northeastern University",
    date: "2025",
    imageUrl: cert1,
  },
  {
    id: 2,
    title: "Intoduction to Develop Critical Thinking",
    organization: "Linkedin",
    date: "June 2024",
    imageUrl: cert2,
  },
  {
    id: 3,
    title: "Essentials for Academic Success",
    organization: "Northeastern",
    date: "2025",
    imageUrl: cert3,
  },
  {
    id: 4,
    title: "R for Data Science",
    organization: "Linkedin",
    date: "July 2024",
    imageUrl: cert4,
  },
];

interface CertificateModalProps {
  imageUrl: string;
  onClose: () => void;
}

const CertificateModal: React.FC<CertificateModalProps> = ({ imageUrl, onClose }) => (
  <AnimatePresence>
    <motion.div
      className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="bg-white dark:bg-slate-800 p-4 rounded-lg max-w-3xl w-full relative shadow-xl"
        initial={{ scale: 0.7 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.7 }}
        onClick={(e) => e.stopPropagation()}
      >
        <img src={imageUrl} alt="Certificate" className="w-full h-auto rounded" />
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-slate-700 dark:text-white hover:text-red-500"
        >
          ✕
        </button>
      </motion.div>
    </motion.div>
  </AnimatePresence>
);

const CertificationsSection: React.FC = () => {
  const { theme } = useTheme();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="py-20 bg-slate-50 dark:bg-slate-900" id="certifications">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
            Certifications
          </h2>
          <p className="mt-4 text-lg text-slate-700 dark:text-slate-300">
            Credentials that showcase my expertise and dedication.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              onClick={() => setSelectedImage(cert.imageUrl)}
              className={`cursor-pointer rounded-lg overflow-hidden shadow-lg border ${
                theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
              } hover:shadow-xl transition-shadow duration-300`}
            >
              <img
                src={cert.imageUrl}
                alt={cert.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {cert.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {cert.organization} — {cert.date}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedImage && (
        <CertificateModal
          imageUrl={selectedImage}
          onClose={() => setSelectedImage(null)}
        />
      )}
    </div>
  );
};

export default CertificationsSection;
