import React, { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsOpen(false)
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg' : 'bg-white'
      }`}
    >
      <div className="container-custom">
        <nav className="flex items-center justify-between h-16 md:h-20">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">T</span>
            </div>
            <span className="text-xl md:text-2xl font-bold text-primary hidden sm:inline">Tukulsoft</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('inicio')} className="text-primary hover:text-accent transition-colors">
              Inicio
            </button>
            <button onClick={() => scrollToSection('quienes-somos')} className="text-primary hover:text-accent transition-colors">
              Quiénes Somos
            </button>
            <button onClick={() => scrollToSection('hosting')} className="text-primary hover:text-accent transition-colors">
              Hosting
            </button>
            <button onClick={() => scrollToSection('contacto')} className="text-primary hover:text-accent transition-colors">
              Contacto
            </button>
          </div>

          <div className="hidden md:block">
            <button
              onClick={() => scrollToSection('contacto')}
              className="btn-primary"
            >
              Contacto
            </button>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-primary"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {isOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 py-4">
            <div className="flex flex-col space-y-4">
              <button onClick={() => scrollToSection('inicio')} className="text-left text-primary hover:text-accent transition-colors">
                Inicio
              </button>
              <button onClick={() => scrollToSection('quienes-somos')} className="text-left text-primary hover:text-accent transition-colors">
                Quiénes Somos
              </button>
              <button onClick={() => scrollToSection('hosting')} className="text-left text-primary hover:text-accent transition-colors">
                Hosting
              </button>
              <button onClick={() => scrollToSection('contacto')} className="text-left text-primary hover:text-accent transition-colors">
                Contacto
              </button>
              <button
                onClick={() => scrollToSection('contacto')}
                className="btn-primary w-full mt-4"
              >
                Contacto
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
