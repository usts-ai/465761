import React from 'react';
import { motion } from 'framer-motion';

interface ChartProps {
  data: Array<{ mois: string; chantiers: number; budget: number }>;
  type: 'bar' | 'line';
  title: string;
  color: string;
}

const Chart: React.FC<ChartProps> = ({ data, type, title, color }) => {
  const maxValue = Math.max(...data.map(d => type === 'bar' ? d.chantiers : d.budget));
  const minValue = Math.min(...data.map(d => type === 'bar' ? d.chantiers : d.budget));

  return (
    <motion.div
      className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-2xl"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
    >
      <motion.h3
        className="text-xl font-bold text-white mb-6 flex items-center"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className={`w-3 h-3 ${color} rounded-full mr-3`} />
        {title}
      </motion.h3>

      {type === 'bar' ? (
        <div className="space-y-4">
          {data.map((item, index) => (
            <motion.div
              key={item.mois}
              className="flex items-center space-x-4"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 + index * 0.1 }}
            >
              <div className="w-12 text-sm text-gray-300 font-medium">
                {item.mois}
              </div>
              <div className="flex-1">
                <div className="bg-white/10 rounded-full h-3 overflow-hidden">
                  <motion.div
                    className={`h-full ${color} rounded-full relative`}
                    initial={{ width: 0 }}
                    animate={{ width: `${(item.chantiers / maxValue) * 100}%` }}
                    transition={{ duration: 1, delay: 0.8 + index * 0.1 }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent to-white/20 rounded-full"
                      animate={{ x: ['-100%', '100%'] }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    />
                  </motion.div>
                </div>
              </div>
              <motion.div
                className="w-8 text-sm text-white font-bold"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + index * 0.1 }}
              >
                {item.chantiers}
              </motion.div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="relative h-48">
          <svg className="w-full h-full" viewBox="0 0 400 200">
            {/* Grid lines */}
            {[0, 1, 2, 3, 4].map((i) => (
              <motion.line
                key={i}
                x1="40"
                y1={40 + i * 32}
                x2="360"
                y2={40 + i * 32}
                stroke="#ffffff20"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              />
            ))}

            {/* Chart line */}
            <motion.path
              d={`M ${data.map((item, index) => 
                `${60 + (index * 280) / (data.length - 1)},${
                  168 - ((item.budget - minValue) / (maxValue - minValue)) * 128
                }`
              ).join(' L ')}`}
              fill="none"
              stroke={color === 'bg-blue-500' ? '#3b82f6' : '#10b981'}
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: 1 }}
            />

            {/* Data points */}
            {data.map((item, index) => (
              <motion.g key={index}>
                <motion.circle
                  cx={60 + (index * 280) / (data.length - 1)}
                  cy={168 - ((item.budget - minValue) / (maxValue - minValue)) * 128}
                  r="6"
                  fill={color === 'bg-blue-500' ? '#3b82f6' : '#10b981'}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1.2 + index * 0.1 }}
                />
                <motion.circle
                  cx={60 + (index * 280) / (data.length - 1)}
                  cy={168 - ((item.budget - minValue) / (maxValue - minValue)) * 128}
                  r="3"
                  fill="white"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1.3 + index * 0.1 }}
                />
                <motion.text
                  x={60 + (index * 280) / (data.length - 1)}
                  y={190}
                  textAnchor="middle"
                  fill="#ffffff80"
                  fontSize="12"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.4 + index * 0.1 }}
                >
                  {item.mois}
                </motion.text>
              </motion.g>
            ))}
          </svg>

          {/* Tooltip on hover simulation */}
          <motion.div
            className="absolute top-4 right-4 bg-black/80 backdrop-blur-sm text-white px-3 py-2 rounded-lg text-sm"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 2 }}
          >
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 ${color} rounded-full`} />
              <span>Budget: {(maxValue / 1000000).toFixed(1)}M€</span>
            </div>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
};

export default Chart;
