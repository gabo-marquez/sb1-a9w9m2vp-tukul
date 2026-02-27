import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

export default function AboutSection() {
  const [ref, inView] = useInView()

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="quienes-somos" className="section-padding bg-gradient-to-b from-white to-gray-50">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          <motion.div variants={itemVariants} className="overflow-hidden">
            <img
              src="https://images.pexels.com/photos/3862627/pexels-photo-3862627.jpeg?auto=compress&cs=tinysrgb&w=1000"
              alt="Quiénes Somos"
              className="rounded-xl shadow-lg object-cover w-full h-96"
            />
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-primary">
              Quiénes Somos
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Tukulsoft es una empresa líder en soluciones de hosting y servicios en la nube con más de 10 años de experiencia. Nos dedicamos a proporcionar infraestructura de clase mundial a empresas de todos los tamaños.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Nuestro equipo de expertos se compromete a garantizar la máxima disponibilidad, seguridad y velocidad de tus servicios. Creemos que la tecnología debe ser accesible, confiable y transformadora.
            </p>
            <div className="pt-4">
              <button className="btn-primary">
                Conoce Más
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
