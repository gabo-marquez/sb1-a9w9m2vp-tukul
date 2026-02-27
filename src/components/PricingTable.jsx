import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { Check } from 'lucide-react'

const plans = [
  {
    name: 'Básico',
    price: '$9.99',
    period: '/mes',
    description: 'Perfecto para comenzar',
    features: [
      '10 GB Almacenamiento',
      'Ancho de banda ilimitado',
      '1 Dominio',
      'SSL Gratis',
      'Soporte por Email',
    ],
    highlighted: false,
  },
  {
    name: 'Profesional',
    price: '$29.99',
    period: '/mes',
    description: 'Ideal para crecer',
    features: [
      '100 GB Almacenamiento',
      'Ancho de banda ilimitado',
      '5 Dominios',
      'SSL Gratis',
      'Soporte Prioritario',
      'Backups Diarios',
      'CDN Incluido',
    ],
    highlighted: true,
  },
  {
    name: 'Premium',
    price: '$99.99',
    period: '/mes',
    description: 'Para empresas grandes',
    features: [
      'Almacenamiento Ilimitado',
      'Ancho de banda ilimitado',
      'Dominios Ilimitados',
      'SSL Gratis',
      'Soporte 24/7',
      'Backups en Tiempo Real',
      'CDN Global',
      'IP Dedicada',
      'Migracion Gratuita',
    ],
    highlighted: false,
  },
]

export default function PricingTable() {
  const [ref, inView] = useInView()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="hosting" className="section-padding bg-gradient-to-b from-gray-50 to-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Planes de Hosting
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Encuentra el plan perfecto para tu negocio. Todos incluyen soporte técnico y garantía de satisfacción.
          </p>
        </div>

        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className={`relative rounded-2xl overflow-hidden transition-all duration-300 ${
                plan.highlighted
                  ? 'ring-2 ring-accent shadow-2xl md:scale-105'
                  : 'shadow-lg hover:shadow-xl'
              } bg-white`}
            >
              {plan.highlighted && (
                <div className="absolute top-0 left-0 right-0 bg-accent text-white py-2 text-center text-sm font-semibold">
                  MÁS POPULAR
                </div>
              )}

              <div className={`p-8 ${plan.highlighted ? 'pt-16' : ''}`}>
                <h3 className="text-2xl font-bold text-primary mb-2">
                  {plan.name}
                </h3>
                <p className="text-gray-600 mb-6">{plan.description}</p>

                <div className="mb-6">
                  <span className="text-5xl font-bold text-accent">
                    {plan.price}
                  </span>
                  <span className="text-gray-600">{plan.period}</span>
                </div>

                <button
                  className={`w-full py-3 rounded-xl font-semibold transition-all mb-8 ${
                    plan.highlighted
                      ? 'bg-accent text-white hover:bg-orange-500'
                      : 'border-2 border-accent text-accent hover:bg-orange-50'
                  }`}
                >
                  Contratar Ahora
                </button>

                <div className="space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3">
                      <Check className="text-accent flex-shrink-0" size={20} />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
