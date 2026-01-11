import { Link } from 'react-router-dom'

const Footer = () => {
    const currentYear = new Date().getFullYear()

    const footerLinks = {
        company: [
            { label: 'About Us', path: '/about' },
            { label: 'Services', path: '/services' },
            { label: 'Case Studies', path: '/case-studies' },
        ],
        resources: [
            { label: 'Learning', path: '/learning' },
            { label: 'Contact', path: '/contact' },
        ],
    }

    const socialLinks = [
        { name: 'Pinterest', url: 'https://pinterest.com', icon: 'P' },
        { name: 'LinkedIn', url: 'https://linkedin.com', icon: 'in' },
        { name: 'YouTube', url: 'https://youtube.com', icon: 'Y' },
        { name: 'Facebook', url: 'https://facebook.com', icon: 'f' },
        { name: 'Instagram', url: 'https://instagram.com', icon: 'I' },
    ]

    return (
        <footer className="bg-dark-bg border-t border-gray-800 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="md:col-span-1">
                        <h3 className="text-white text-lg font-semibold mb-4">AD+L Studio</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Premium FF&E procurement and hospitality design solutions.
                        </p>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h4 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">Company</h4>
                        <ul className="space-y-3">
                            {footerLinks.company.map((link) => (
                                <li key={link.path}>
                                    <Link
                                        to={link.path}
                                        className="text-gray-400 text-sm hover:text-gold-accent transition-colors duration-300"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h4 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">Resources</h4>
                        <ul className="space-y-3">
                            {footerLinks.resources.map((link) => (
                                <li key={link.path}>
                                    <Link
                                        to={link.path}
                                        className="text-gray-400 text-sm hover:text-gold-accent transition-colors duration-300"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social Media */}
                    <div>
                        <h4 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">Follow Us</h4>
                        <div className="flex gap-4">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:text-gold-accent hover:border-gold-accent transition-all duration-300"
                                    aria-label={social.name}
                                >
                                    <span className="text-xs font-semibold">{social.icon}</span>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">
                        © {currentYear} AD+L Studio. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <a href="#" className="text-gray-500 text-sm hover:text-gold-accent transition-colors duration-300">
                            Privacy Policy
                        </a>
                        <a href="#" className="text-gray-500 text-sm hover:text-gold-accent transition-colors duration-300">
                            Terms of Service
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
