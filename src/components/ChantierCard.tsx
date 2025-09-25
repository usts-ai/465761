import React from 'react';
import { motion } from 'framer-motion';
import { Chantier } from '../data/mockData';

interface ChantierCardProps {
  chantier: Chantier;
  index: number;
}

const ChantierCard: React.FC<ChantierCardProps> = ({ chantier, index }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'En cours': return 'bg-blue-500';
      case 'Terminé': return 'bg-green-600';
      case 'En attente': return 'bg-yellow-500';
      case 'Validé': return 'bg-purple-600';
      default: return 'bg-gray-500';
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'En cours': return 'bg-blue-500/10 border-blue-500/30';
      case 'Terminé': return 'bg-green-600/10 border-green-600/30';
      case 'En attente': return 'bg-yellow-500/10 border-yellow-500/30';
      case 'Validé': return 'bg-purple-600/10 border-purple-600/30';
      default: return 'bg-gray-500/10 border-gray-500/30';
    }
  };

  return (
    <motion.div
      className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 shadow-2xl overflow-hidden hover:shadow-3xl transition-all duration-300 group"
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.1,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ 
        scale: 1.02,
        y: -8,
        transition: { duration: 0.2 }
      }}
    >
      {/* Image Header */}
      <div className="relative h-48 overflow-hidden">
        <motion.img
          src={chantier.dernierePhoto}
          alt={chantier.nom}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          whileHover={{ scale: 1.1 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {/* Status Badge */}
        <motion.div
          className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold text-white backdrop-blur-sm border ${getStatusBg(chantier.statut)}`}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.1 + 0.3 }}
          whileHover={{ scale: 1.1 }}
        >
          <span className={`inline-block w-2 h-2 rounded-full mr-2 ${getStatusColor(chantier.statut)}`} />
          {chantier.statut}
        </motion.div>

        {/* Progress Ring */}
        <div className="absolute bottom-4 left-4">
          <motion.div
            className="relative w-12 h-12"
            initial={{ opacity: 0, rotate: -90 }}
            animate={{ opacity: 1, rotate: 0 }}
            transition={{ delay: index * 0.1 + 0.5 }}
          >
            <svg className="w-12 h-12 transform -rotate-90">
              <circle
                cx="24"
                cy="24"
                r="18"
                stroke="#ffffff30"
                strokeWidth="3"
                fill="none"
              />
              <motion.circle
                cx="24"
                cy="24"
                r="18"
                stroke="#4A90E2"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 18}`}
                initial={{ strokeDashoffset: 2 * Math.PI * 18 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 18 * (1 - chantier.avancement / 100) }}
                transition={{ duration: 1, delay: index * 0.1 + 0.8 }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-white text-xs font-bold">{chantier.avancement}%</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        {/* Title & Client */}
        <div>
          <motion.h3
            className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors duration-300"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 + 0.2 }}
          >
            {chantier.nom}
          </motion.h3>
          <motion.p
            className="text-gray-300 text-sm flex items-center"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 + 0.3 }}
          >
            <svg className="w-4 h-4 mr-2 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            {chantier.client}
          </motion.p>
        </div>

        {/* Address */}
        <motion.p
          className="text-gray-400 text-sm flex items-center"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 + 0.4 }}
        >
          <svg className="w-4 h-4 mr-2 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {chantier.adresse}
        </motion.p>

        {/* Dates */}
        <motion.div
          className="flex justify-between text-sm text-gray-400"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 + 0.5 }}
        >
          <span>Début: {new Date(chantier.dateDebut).toLocaleDateString('fr-FR')}</span>
          <span>Fin: {new Date(chantier.dateFin).toLocaleDateString('fr-FR')}</span>
        </motion.div>

        {/* Budget */}
        <motion.div
          className="flex items-center justify-between"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 + 0.6 }}
        >
          <div className="text-2xl font-bold text-green-400">
            {chantier.budget.toLocaleString('fr-FR')}€
          </div>
          <div className="flex -space-x-2">
            {chantier.equipe.slice(0, 3).map((membre, idx) => (
              <motion.div
                key={idx}
                className="w-8 h-8 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center text-xs font-bold text-white border-2 border-white/20"
                whileHover={{ scale: 1.2, zIndex: 10 }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 + 0.7 + idx * 0.1 }}
              >
                {membre.split(' ').map(n => n[0]).join('')}
              </motion.div>
            ))}
            {chantier.equipe.length > 3 && (
              <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-xs font-bold text-white border-2 border-white/20">
                +{chantier.equipe.length - 3}
              </div>
            )}
          </div>
        </motion.div>

        {/* Last Comment */}
        <motion.div
          className="bg-white/5 rounded-lg p-3 border border-white/10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 + 0.7 }}
        >
          <p className="text-gray-300 text-xs leading-relaxed italic">
            "{chantier.dernierCommentaire}"
          </p>
        </motion.div>

        {/* Actions */}
        <motion.div
          className="flex space-x-2 pt-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 + 0.8 }}
        >
          <motion.button
            className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-2 px-4 rounded-lg text-sm font-medium transition-all duration-300"
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
          >
            Voir détails
          </motion.button>
          <motion.button
            className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-all duration-300"
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
            </svg>
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ChantierCard;
