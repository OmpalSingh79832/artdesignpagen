const Services = () => {
    const services = [
        {
            title: 'FF&E Procurement',
            description: 'Comprehensive procurement services for furniture, fixtures, and equipment. We manage the entire process from sourcing to delivery, ensuring quality and timely execution.',
            features: [
                'Global vendor network',
                'Quality assurance',
                'Competitive pricing',
                'Logistics management',
            ],
            image: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=800&q=80',
        },
        {
            title: 'Interior Design Consultation',
            description: 'Expert design consultation services that blend aesthetics with functionality. Our designers work closely with you to create spaces that reflect your brand and vision.',
            features: [
                'Concept development',
                'Material selection',
                '3D visualization',
                'Brand integration',
            ],
            image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80',
        },
        {
            title: 'Project Management',
            description: 'End-to-end project coordination ensuring seamless execution. Our project managers oversee every detail from planning to installation.',
            features: [
                'Timeline management',
                'Budget control',
                'Quality oversight',
                'Installation supervision',
            ],
            image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
        },
        {
            title: 'Custom Manufacturing',
            description: 'Bespoke furniture and fixture manufacturing tailored to your specific requirements. We work with master craftsmen to bring your unique designs to life.',
            features: [
                'Custom design',
                'Premium materials',
                'Expert craftsmanship',
                'Prototyping services',
            ],
            image: 'https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=800&q=80',
        },
        {
            title: 'Installation & Logistics',
            description: 'Professional installation and logistics services ensuring safe delivery and proper setup of all FF&E elements.',
            features: [
                'Global shipping',
                'Warehousing solutions',
                'Professional installation',
                'Post-installation support',
            ],
            image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80',
        },
        {
            title: 'Maintenance & Support',
            description: 'Ongoing maintenance and support services to ensure your FF&E investments remain in pristine condition.',
            features: [
                'Regular inspections',
                'Repair services',
                'Replacement coordination',
                '24/7 support',
            ],
            image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80',
        },
    ]

    return (
        <div className="min-h-screen pt-24">
            {/* Hero Section - Enhanced */}
            <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage: 'url(https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1920&q=80)',
                    }}
                ></div>

                <div className="absolute inset-0 bg-gradient-to-b from-dark-bg/70 via-dark-bg/50 to-dark-bg"></div>

                <div className="relative z-10 text-center px-6">
                    <h1 className="text-6xl md:text-8xl font-extralight text-white tracking-tighter mb-4">
                        Our <span className="text-gold-accent">Services</span>
                    </h1>
                    <p className="text-gray-300 text-xl mt-6 font-light">Comprehensive solutions for luxury hospitality</p>
                </div>
            </section>

            {/* Services Grid - Premium Cards */}
            <section className="py-32 px-6 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-dark-bg via-gray-950 to-dark-bg"></div>
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                        {services.map((service, index) => (
                            <div
                                key={index}
                                className="group relative bg-gradient-to-br from-gray-900/40 to-gray-950/40 backdrop-blur-sm border border-gray-800/50 rounded-3xl overflow-hidden hover:border-gold-accent/50 transition-all duration-500 hover:shadow-2xl hover:shadow-gold-accent/10 hover:-translate-y-2"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-gold-accent/0 to-gold-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                                <div className="relative h-80 overflow-hidden">
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/40 to-transparent"></div>

                                    {/* Number badge */}
                                    <div className="absolute top-6 left-6 w-14 h-14 rounded-xl bg-gradient-to-br from-gold-accent/90 to-yellow-500/90 backdrop-blur-sm flex items-center justify-center shadow-lg">
                                        <span className="text-dark-bg text-xl font-semibold">{String(index + 1).padStart(2, '0')}</span>
                                    </div>
                                </div>

                                <div className="relative p-10">
                                    <h3 className="text-3xl md:text-4xl font-light text-white mb-5 group-hover:text-gold-accent transition-colors duration-300">
                                        {service.title}
                                    </h3>
                                    <p className="text-gray-400 leading-relaxed text-lg mb-8 font-light">
                                        {service.description}
                                    </p>

                                    <div className="space-y-3">
                                        {service.features.map((feature, i) => (
                                            <div key={i} className="flex items-center text-gray-300 group-hover:text-white transition-colors duration-300">
                                                <div className="w-1.5 h-1.5 rounded-full bg-gold-accent mr-4 group-hover:scale-150 transition-transform duration-300"></div>
                                                <span className="font-light">{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section - Premium Design */}
            <section className="py-32 px-6 border-t border-gray-800/50 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-dark-bg to-gray-950"></div>
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <h2 className="text-5xl md:text-6xl font-extralight text-white mb-8 tracking-tight">
                        Ready to Start Your <span className="text-gold-accent">Project</span>?
                    </h2>
                    <p className="text-gray-300 text-xl mb-16 leading-relaxed font-light max-w-3xl mx-auto">
                        Get in touch with our team to discuss your hospitality FF&E needs and
                        discover how we can bring your vision to life.
                    </p>
                    <a
                        href="/contact"
                        className="group inline-flex items-center gap-3 bg-gradient-to-r from-gold-accent to-yellow-500 text-dark-bg px-12 py-5 rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-gold-accent/30 transition-all duration-500 transform hover:scale-105 hover:-translate-y-1"
                    >
                        <span>Contact Us</span>
                        <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </a>
                </div>
            </section>
        </div>
    )
}

export default Services
