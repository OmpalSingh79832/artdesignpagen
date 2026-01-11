import { useState } from 'react'

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        message: '',
    })

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log('Form submitted:', formData)
    }

    const contactInfo = [
        {
            title: 'Email',
            value: 'info@adpluslstudio.com',
            link: 'mailto:info@adpluslstudio.com',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
            ),
        },
        {
            title: 'Phone',
            value: '+1 (555) 123-4567',
            link: 'tel:+15551234567',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
            ),
        },
        {
            title: 'Address',
            value: '123 Design Avenue, Suite 100\nNew York, NY 10001',
            link: null,
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
            ),
        },
    ]

    return (
        <div className="min-h-screen pt-24">
            {/* Hero Section - Enhanced */}
            <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage: 'url(https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1920&q=80)',
                    }}
                ></div>

                <div className="absolute inset-0 bg-gradient-to-b from-dark-bg/70 via-dark-bg/50 to-dark-bg"></div>

                <div className="relative z-10 text-center px-6">
                    <h1 className="text-6xl md:text-8xl font-extralight text-white tracking-tighter mb-4">
                        Get In <span className="text-gold-accent">Touch</span>
                    </h1>
                    <p className="text-gray-300 text-xl mt-6 font-light">Let's discuss your next project</p>
                </div>
            </section>

            {/* Contact Form & Info - Premium Layout */}
            <section className="py-32 px-6 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-dark-bg via-gray-950 to-dark-bg"></div>
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
                        {/* Contact Form */}
                        <div className="lg:col-span-3">
                            <div className="relative bg-gradient-to-br from-gray-900/40 to-gray-950/40 backdrop-blur-sm border border-gray-800/50 rounded-3xl p-10 lg:p-12 hover:border-gold-accent/30 transition-all duration-500">
                                <div className="absolute inset-0 bg-gradient-to-br from-gold-accent/0 to-gold-accent/5 rounded-3xl opacity-50"></div>

                                <div className="relative z-10">
                                    <h2 className="text-4xl md:text-5xl font-extralight text-white mb-10 tracking-tight">
                                        Send Us a <span className="text-gold-accent">Message</span>
                                    </h2>
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <div>
                                            <label htmlFor="name" className="block text-gray-400 mb-3 text-sm uppercase tracking-wider font-light">
                                                Full Name
                                            </label>
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-6 py-4 bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gold-accent/50 focus:shadow-lg focus:shadow-gold-accent/10 transition-all duration-300"
                                                placeholder="John Doe"
                                            />
                                        </div>

                                        <div>
                                            <label htmlFor="email" className="block text-gray-400 mb-3 text-sm uppercase tracking-wider font-light">
                                                Email Address
                                            </label>
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-6 py-4 bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gold-accent/50 focus:shadow-lg focus:shadow-gold-accent/10 transition-all duration-300"
                                                placeholder="john@example.com"
                                            />
                                        </div>

                                        <div>
                                            <label htmlFor="company" className="block text-gray-400 mb-3 text-sm uppercase tracking-wider font-light">
                                                Company Name
                                            </label>
                                            <input
                                                type="text"
                                                id="company"
                                                name="company"
                                                value={formData.company}
                                                onChange={handleChange}
                                                className="w-full px-6 py-4 bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gold-accent/50 focus:shadow-lg focus:shadow-gold-accent/10 transition-all duration-300"
                                                placeholder="Your Company"
                                            />
                                        </div>

                                        <div>
                                            <label htmlFor="message" className="block text-gray-400 mb-3 text-sm uppercase tracking-wider font-light">
                                                Message
                                            </label>
                                            <textarea
                                                id="message"
                                                name="message"
                                                value={formData.message}
                                                onChange={handleChange}
                                                required
                                                rows={6}
                                                className="w-full px-6 py-4 bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gold-accent/50 focus:shadow-lg focus:shadow-gold-accent/10 transition-all duration-300 resize-none"
                                                placeholder="Tell us about your project..."
                                            />
                                        </div>

                                        <button
                                            type="submit"
                                            className="group w-full bg-gradient-to-r from-gold-accent to-yellow-500 text-dark-bg px-10 py-5 rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-gold-accent/30 transition-all duration-500 transform hover:scale-[1.02] flex items-center justify-center gap-2"
                                        >
                                            <span>Send Message</span>
                                            <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                            </svg>
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>

                        {/* Contact Information */}
                        <div className="lg:col-span-2 space-y-8">
                            <div>
                                <h2 className="text-4xl md:text-5xl font-extralight text-white mb-10 tracking-tight">
                                    Contact <span className="text-gold-accent">Info</span>
                                </h2>
                                <p className="text-gray-300 text-lg leading-relaxed mb-12 font-light">
                                    We're here to help bring your hospitality vision to life. Reach out to our team
                                    to discuss your FF&E needs.
                                </p>
                            </div>

                            <div className="space-y-6">
                                {contactInfo.map((info, index) => (
                                    <div
                                        key={index}
                                        className="group relative bg-gradient-to-br from-gray-900/40 to-gray-950/40 backdrop-blur-sm border border-gray-800/50 rounded-2xl p-6 hover:border-gold-accent/50 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-gold-accent/10"
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-br from-gold-accent/0 to-gold-accent/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                                        <div className="relative z-10">
                                            <div className="flex items-center gap-4 mb-3">
                                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold-accent/20 to-gold-accent/5 flex items-center justify-center text-gold-accent group-hover:scale-110 transition-transform duration-300">
                                                    {info.icon}
                                                </div>
                                                <h3 className="text-sm text-gray-500 uppercase tracking-wider font-light">
                                                    {info.title}
                                                </h3>
                                            </div>
                                            {info.link ? (
                                                <a
                                                    href={info.link}
                                                    className="text-white text-lg font-light hover:text-gold-accent transition-colors duration-300 block"
                                                >
                                                    {info.value}
                                                </a>
                                            ) : (
                                                <p className="text-white text-lg whitespace-pre-line font-light">
                                                    {info.value}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="relative bg-gradient-to-br from-gray-900/40 to-gray-950/40 backdrop-blur-sm border border-gray-800/50 rounded-2xl p-8 mt-8">
                                <div className="absolute inset-0 bg-gradient-to-br from-gold-accent/0 to-gold-accent/5 rounded-2xl opacity-50"></div>

                                <div className="relative z-10">
                                    <h3 className="text-white text-xl font-light mb-6 flex items-center gap-2">
                                        <div className="w-8 h-0.5 bg-gold-accent"></div>
                                        Business Hours
                                    </h3>
                                    <div className="space-y-3 text-gray-400 font-light">
                                        <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                                        <p>Saturday: 10:00 AM - 4:00 PM</p>
                                        <p>Sunday: Closed</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Section - Enhanced */}
            <section className="py-32 px-6 border-t border-gray-800/50 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-dark-bg to-gray-950"></div>
                <div className="max-w-7xl mx-auto relative z-10">
                    <h2 className="text-5xl md:text-6xl font-extralight text-white mb-16 text-center tracking-tight">
                        Visit Our <span className="text-gold-accent">Office</span>
                    </h2>
                    <div className="relative h-96 lg:h-[500px] bg-gradient-to-br from-gray-900/40 to-gray-950/40 backdrop-blur-sm border border-gray-800/50 rounded-3xl flex items-center justify-center overflow-hidden group hover:border-gold-accent/50 transition-all duration-500">
                        <div className="absolute inset-0 bg-gradient-to-br from-gold-accent/0 to-gold-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <p className="text-gray-500 text-lg font-light z-10">Map placeholder - Integrate with Google Maps or Mapbox</p>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Contact
