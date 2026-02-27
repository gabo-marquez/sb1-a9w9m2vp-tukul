import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { Zap, Shield, Users } from 'lucide-react'

export default function ImpactSection() {
  const [ref, inView] = useInView()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 },
    },
  }

  const stats = [
    { icon: Users, label: '10,000+', description: 'Clientes Satisfechos' },
    { icon: Zap, label: '99.9%', description: 'Uptime Garantizado' },
    { icon: Shield, label: '24/7', description: 'Soporte Premium' },
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Nuestro Impacto
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Números que hablan de nuestro compromiso con la excelencia
          </p>
        </div>

        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-gradient-to-br from-primary to-blue-600 rounded-xl p-8 text-white text-center hover:shadow-xl transition-shadow"
            >
              <stat.icon className="w-16 h-16 mx-auto mb-4 text-accent" />
              <h3 className="text-5xl font-bold mb-2">{stat.label}</h3>
              <p className="text-lg opacity-90">{stat.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-16 bg-gradient-to-r from-accent/10 to-blue-100 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8"
        >
          <div className="md:w-1/3">
            <div className="w-40 h-40 md:w-48 md:h-48 mx-auto rounded-full overflow-hidden shadow-lg">
              <img
                src="https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Valores"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="md:w-2/3">
            <h3 className="text-3xl font-bold text-primary mb-4">
              Valores que nos Guían
            </h3>
            <p className="text-gray-700 text-lg leading-relaxed mb-4">
              Confianza, innovación y excelencia son los pilares de nuestro negocio. Cada día trabajamos para superar las expectativas de nuestros clientes y mantener los estándares más altos de calidad en la industria.
            </p>
            <button className="btn-secondary">
              Explorar Nuestros Valores
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
