import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const location = useLocation()

    const navLinks = [
        { path: '/', label: 'Home' },
        { path: '/about', label: 'About Us' },
        { path: '/services', label: 'Services' },
        { path: '/case-studies', label: 'Case Studies' },
        { path: '/learning', label: 'Learning' },
        { path: '/contact', label: 'Contact' },
    ]

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen)
    }

    return (
        <>
            <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-bg bg-opacity-95 backdrop-blur-sm">
                <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                    <Link to="/" className="text-white text-sm font-light tracking-wider hover:text-gold-accent transition-colors duration-300">
                        ART DESIGN + LEARNING STUDIO
                    </Link>

                    <button
                        onClick={toggleMenu}
                        className="flex flex-col gap-1.5 w-8 h-6 justify-center items-end group"
                        aria-label="Toggle menu"
                    >
                        <span className={`h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'w-8 rotate-45 translate-y-2' : 'w-8'} group-hover:bg-gold-accent`}></span>
                        <span className={`h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'opacity-0' : 'w-6'} group-hover:bg-gold-accent`}></span>
                        <span className={`h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'w-8 -rotate-45 -translate-y-2' : 'w-8'} group-hover:bg-gold-accent`}></span>
                    </button>
                </div>
            </nav>

            {/* Full-screen menu overlay */}
            <div className={`fixed inset-0 bg-dark-bg z-40 transition-all duration-500 ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
                <div className="flex flex-col items-center justify-center h-full gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            onClick={() => setIsMenuOpen(false)}
                            className={`text-4xl md:text-5xl font-light tracking-wide transition-all duration-300 ${location.pathname === link.path ? 'text-gold-accent' : 'text-white hover:text-gold-accent'
                                }`}
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>
            </div>
        </>
    )
}

export default Navbar
