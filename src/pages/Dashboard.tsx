import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import StatsCard from '../components/StatsCard';
import ChantierCard from '../components/ChantierCard';
import Chart from '../components/Chart';
import { statsData, chantiers, avancementData, repartitionStatuts } from '../data/mockData';

const Dashboard: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState('Tous');
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);

  const filters = ['Tous', 'En cours', 'Terminé', 'En attente', 'Validé'];

  const filteredChantiers = selectedFilter === 'Tous' 
    ? chantiers 
    : chantiers.filter(c => c.statut === selectedFilter);

  const notifications = [
    { id: 1, type: 'validation', message: 'Validation client requise pour Villa Moderne', time: '5 min' },
    { id: 2, type: 'update', message: 'Nouvelle photo ajoutée - Maison Écologique', time: '15 min' },
    { id: 3, type: 'alert', message: 'Retard détecté - Immeuble Historique', time: '1h' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 bg-blue-500 w-96 h-96 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 bg-green-500 w-80 h-80 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-purple-500 w-64 h-64 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Floating geometric shapes */}
      <motion.div
        className="absolute top-20 right-20 w-4 h-4 bg-blue-400/30 rounded-full"
        animate={{ 
          y: [0, -20, 0], 
          x: [0, 10, 0],
          scale: [1, 1.2, 1]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-32 left-16 w-6 h-6 bg-green-400/30 rotate-45"
        animate={{ 
          rotate: [45, 225, 45],
          scale: [1, 0.8, 1]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Header Section */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8">
            <div>
              <motion.h1
                className="text-4xl lg:text-5xl font-bold text-white mb-4"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                Tableau de Bord
                <motion.span
                  className="block text-2xl lg:text-3xl bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent mt-2"
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  Suivi de Chantiers
                </motion.span>
              </motion.h1>
              <motion.p
                className="text-gray-300 text-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                Gérez vos projets et collaborez avec vos clients en temps réel
              </motion.p>
            </div>

            {/* Quick Actions */}
            <motion.div
              className="flex space-x-4 mt-6 lg:mt-0"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 }}
            >
              <motion.button
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-3 rounded-xl font-semibold shadow-lg transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                + Nouveau Chantier
              </motion.button>
              
              <motion.button
                className="relative bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-4 py-3 rounded-xl transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsNotificationOpen(!isNotificationOpen)}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5-5-5h5V12a4 4 0 118 0v5z" />
                </svg>
                <span className="absolute -top-1 -right-1 bg-red-500 text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {notifications.length}
                </span>
              </motion.button>
            </motion.div>
          </div>

          {/* Notifications Panel */}
          <AnimatePresence>
            {isNotificationOpen && (
              <motion.div
                className="absolute right-4 top-32 bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-2xl z-50 w-80"
                initial={{ opacity: 0, y: -20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-white font-bold mb-4">Notifications récentes</h3>
                <div className="space-y-3">
                  {notifications.map((notif, index) => (
                    <motion.div
                      key={notif.id}
                      className="flex items-start space-x-3 p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ x: 5 }}
                    >
                      <div className={`w-2 h-2 rounded-full mt-2 ${
                        notif.type === 'validation' ? 'bg-yellow-500' :
                        notif.type === 'update' ? 'bg-blue-500' : 'bg-red-500'
                      }`} />
                      <div className="flex-1">
                        <p className="text-white text-sm">{notif.message}</p>
                        <p className="text-gray-400 text-xs mt-1">Il y a {notif.time}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <StatsCard
            title="Chantiers Actifs"
            value={statsData.chantiersActifs}
            icon={
              <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            }
            trend="up"
            trendValue="+12%"
            delay={0.1}
            gradient="from-blue-500 to-blue-700"
          />
          <StatsCard
            title="Chantiers Terminés"
            value={statsData.chantiersTermines}
            icon={
              <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
            trend="up"
            trendValue="+8%"
            delay={0.2}
            gradient="from-green-500 to-green-700"
          />
          <StatsCard
            title="Clients Satisfaits"
            value={statsData.clientsSatisfaits}
            icon={
              <svg className="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h8m-5 3a9 9 0 110-18 9 9 0 010 18z" />
              </svg>
            }
            trend="up"
            trendValue="+15%"
            delay={0.3}
            gradient="from-yellow-500 to-orange-500"
          />
          <StatsCard
            title="Budget Total"
            value={statsData.budgetTotal}
            icon={
              <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
              </svg>
            }
            trend="up"
            trendValue="+22%"
            delay={0.4}
            gradient="from-purple-500 to-pink-500"
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <Chart
            data={avancementData}
            type="bar"
            title="Évolution des Chantiers"
            color="bg-blue-500"
          />
          <Chart
            data={avancementData}
            type="line"
            title="Budget Mensuel"
            color="bg-green-500"
          />
        </div>

        {/* Status Distribution */}
        <motion.div
          className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-2xl mb-12"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <motion.h3
            className="text-xl font-bold text-white mb-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
          >
            Répartition par Statut
          </motion.h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {repartitionStatuts.map((statut, index) => (
              <motion.div
                key={statut.statut}
                className="text-center"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + index * 0.1 }}
              >
                <motion.div
                  className="relative w-20 h-20 mx-auto mb-4"
                  whileHover={{ scale: 1.1 }}
                >
                  <svg className="w-20 h-20 transform -rotate-90">
                    <circle
                      cx="40"
                      cy="40"
                      r="30"
                      stroke="#ffffff20"
                      strokeWidth="8"
                      fill="none"
                    />
                    <motion.circle
                      cx="40"
                      cy="40"
                      r="30"
                      stroke={statut.couleur}
                      strokeWidth="8"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 30}`}
                      initial={{ strokeDashoffset: 2 * Math.PI * 30 }}
                      animate={{ strokeDashoffset: 2 * Math.PI * 30 * (1 - statut.nombre / 20) }}
                      transition={{ duration: 1.5, delay: 1.2 + index * 0.1 }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white text-lg font-bold">{statut.nombre}</span>
                  </div>
                </motion.div>
                <p className="text-gray-300 text-sm font-medium">{statut.statut}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <div className="flex flex-wrap gap-3">
            {filters.map((filter, index) => (
              <motion.button
                key={filter}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedFilter === filter
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white'
                }`}
                onClick={() => setSelectedFilter(filter)}
                whileHover={{ scale: 1.05, y: -1 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2 + index * 0.1 }}
              >
                {filter}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Chantiers Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          layout
        >
          <AnimatePresence>
            {filteredChantiers.map((chantier, index) => (
              <ChantierCard
                key={chantier.id}
                chantier={chantier}
                index={index}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredChantiers.length === 0 && (
          <motion.div
            className="text-center py-16"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-24 h-24 bg-white/10 border border-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Aucun chantier trouvé</h3>
            <p className="text-gray-400 mb-6">Aucun chantier ne correspond au filtre sélectionné</p>
            <motion.button
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedFilter('Tous')}
            >
              Voir tous les chantiers
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
