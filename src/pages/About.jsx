const About = () => {
    return (
        <div className="min-h-screen pt-24">
            {/* Hero Section - Enhanced */}
            <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage: 'url(https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80)',
                    }}
                ></div>

                <div className="absolute inset-0 bg-gradient-to-b from-dark-bg/70 via-dark-bg/50 to-dark-bg"></div>

                <div className="relative z-10 text-center px-6">
                    <h1 className="text-6xl md:text-8xl font-extralight text-white tracking-tighter mb-4">
                        About <span className="text-gold-accent">Us</span>
                    </h1>
                    <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold-accent to-transparent mx-auto"></div>
                </div>
            </section>

            {/* Company Story - Premium Layout */}
            <section className="py-32 px-6 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-dark-bg via-gray-950 to-dark-bg"></div>
                <div className="max-w-5xl mx-auto relative z-10">
                    <h2 className="text-5xl md:text-6xl font-extralight text-white mb-12 tracking-tight">
                        Our <span className="text-gold-accent">Story</span>
                    </h2>
                    <div className="space-y-8 text-gray-300 text-lg md:text-xl leading-relaxed font-light">
                        <p className="first-letter:text-6xl first-letter:font-light first-letter:text-gold-accent first-letter:float-left first-letter:mr-3 first-letter:leading-none">
                            AD+L Studio is a premier FF&E procurement and design consultancy specializing in
                            luxury hospitality projects. Founded with a vision to transform spaces into
                            memorable experiences, we have been serving the global hospitality industry for
                            over a decade.
                        </p>
                        <p>
                            Our team of experienced designers, procurement specialists, and project managers
                            work collaboratively to deliver exceptional results that exceed our clients'
                            expectations. We believe in the power of thoughtful design and meticulous execution
                            to create spaces that inspire and delight.
                        </p>
                        <p>
                            With a portfolio spanning luxury hotels, boutique resorts, and high-end residences
                            across the globe, we have established ourselves as a trusted partner for developers
                            and hospitality groups seeking excellence in every detail.
                        </p>
                    </div>
                </div>
            </section>

            {/* Values - Glassmorphism Cards */}
            <section className="py-32 px-6 relative border-t border-gray-800/50">
                <div className="absolute inset-0 bg-gradient-to-b from-dark-bg to-gray-950"></div>
                <div className="max-w-7xl mx-auto relative z-10">
                    <h2 className="text-5xl md:text-6xl font-extralight text-white mb-20 text-center tracking-tight">
                        Our <span className="text-gold-accent">Values</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
                        {[
                            {
                                title: 'Excellence',
                                description: 'We pursue excellence in every project, from initial concept to final installation, ensuring the highest standards of quality and craftsmanship.',
                                icon: '01',
                            },
                            {
                                title: 'Innovation',
                                description: 'We embrace innovative solutions and cutting-edge design trends to create spaces that are both timeless and contemporary.',
                                icon: '02',
                            },
                            {
                                title: 'Partnership',
                                description: 'We build lasting relationships with our clients, vendors, and partners, founded on trust, transparency, and mutual success.',
                                icon: '03',
                            },
                        ].map((value, index) => (
                            <div
                                key={index}
                                className="group relative bg-gradient-to-br from-gray-900/50 to-gray-950/50 backdrop-blur-sm border border-gray-800/50 rounded-2xl p-10 hover:border-gold-accent/50 transition-all duration-500 hover:shadow-2xl hover:shadow-gold-accent/10 hover:-translate-y-3"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-gold-accent/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                                <div className="relative z-10 text-center">
                                    <div className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-gold-accent/20 to-gold-accent/5 border border-gold-accent/30 flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                                        <span className="text-3xl text-gold-accent font-extralight">{value.icon}</span>
                                    </div>
                                    <h3 className="text-3xl font-light text-white mb-6 group-hover:text-gold-accent transition-colors duration-300">
                                        {value.title}
                                    </h3>
                                    <p className="text-gray-400 leading-relaxed text-lg font-light">
                                        {value.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Expertise Stats - Premium Design */}
            <section className="py-32 px-6 relative border-t border-gray-800/50">
                <div className="absolute inset-0 bg-gradient-to-b from-gray-950 to-dark-bg"></div>
                <div className="max-w-5xl mx-auto text-center relative z-10">
                    <h2 className="text-5xl md:text-6xl font-extralight text-white mb-10 tracking-tight">
                        Our <span className="text-gold-accent">Expertise</span>
                    </h2>
                    <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-20 font-light max-w-4xl mx-auto">
                        Our multidisciplinary team combines decades of experience in interior design,
                        procurement, logistics, and project management. We work with the world's leading
                        manufacturers and artisans to source the finest materials and furnishings for your
                        hospitality project.
                    </p>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-20">
                        {[
                            { stat: '10+', label: 'Years Experience' },
                            { stat: '150+', label: 'Projects Completed' },
                            { stat: '25+', label: 'Countries' },
                            { stat: '98%', label: 'Client Satisfaction' }
                        ].map((item, index) => (
                            <div
                                key={index}
                                className="group relative bg-gradient-to-br from-gray-900/40 to-gray-950/40 backdrop-blur-sm border border-gray-800/50 rounded-2xl p-8 hover:border-gold-accent/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-gold-accent/10"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-gold-accent/0 to-gold-accent/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                                <div className="relative z-10">
                                    <div className="text-5xl md:text-6xl font-extralight bg-gradient-to-r from-gold-accent to-yellow-200 bg-clip-text text-transparent mb-4 group-hover:scale-110 transition-transform duration-300">
                                        {item.stat}
                                    </div>
                                    <div className="text-gray-400 text-sm uppercase tracking-widest font-light group-hover:text-white transition-colors duration-300">
                                        {item.label}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}

export default About
