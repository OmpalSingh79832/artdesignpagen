const CaseStudies = () => {
    const projects = [
        {
            name: 'Hilton Riyadh Hotel & Residences',
            location: 'Riyadh, Saudi Arabia',
            category: 'Luxury Hotel',
            description: 'A prestigious 450-room luxury hotel featuring custom-designed furniture and bespoke fixtures throughout the property. We managed the complete FF&E procurement for all guest rooms, suites, public areas, and dining venues.',
            image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200&q=80',
            scope: ['450 guest rooms', '25 suites', '3 restaurants', 'Spa & wellness center'],
        },
        {
            name: 'Azure Tide Resort',
            location: 'Maldives',
            category: 'Beach Resort',
            description: 'An exclusive overwater resort with 120 villas, each featuring custom-crafted furnishings that blend contemporary luxury with tropical aesthetics.',
            image: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=1200&q=80',
            scope: ['120 overwater villas', 'Beach club', 'Underwater restaurant', 'Infinity pool areas'],
        },
        {
            name: 'The Grand Palazzo Hotel',
            location: 'Dubai, UAE',
            description: 'A landmark 5-star hotel combining classical elegance with modern sophistication. Our team curated an opulent collection of furnishings and fixtures for this 600-room masterpiece.',
            category: 'Urban Luxury',
            image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80',
            scope: ['600 rooms & suites', 'Grand ballroom', '5 dining venues', 'Executive lounge'],
        },
        {
            name: 'Serenity Springs Resort',
            location: 'Bali, Indonesia',
            category: 'Wellness Resort',
            description: 'A holistic wellness retreat where every element was carefully selected to promote tranquility and rejuvenation. Natural materials and sustainable design principles guided our procurement.',
            image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1200&q=80',
            scope: ['80 wellness villas', 'Meditation pavilions', 'Organic restaurant', 'Healing center'],
        },
        {
            name: 'Metropolitan Luxury Suites',
            location: 'Singapore',
            category: 'Serviced Apartments',
            description: 'Contemporary serviced apartments designed for extended stays, featuring versatile furniture solutions that combine comfort with functionality.',
            image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200&q=80',
            scope: ['200 apartments', 'Resident lounge', 'Fitness center', 'Rooftop terrace'],
        },
        {
            name: 'Coastal Haven Boutique Hotel',
            location: 'Santorini, Greece',
            category: 'Boutique Hotel',
            description: 'A charming boutique property overlooking the Aegean Sea, where we sourced artisanal furniture and local crafts to create an authentic Mediterranean experience.',
            image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80',
            scope: ['45 suites', 'Infinity pool', 'Wine bar', 'Sunset terrace'],
        },
    ]

    return (
        <div className="min-h-screen pt-24">
            {/* Hero Section - Enhanced */}
            <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage: 'url(https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80)',
                    }}
                ></div>

                <div className="absolute inset-0 bg-gradient-to-b from-dark-bg/70 via-dark-bg/50 to-dark-bg"></div>

                <div className="relative z-10 text-center px-6">
                    <h1 className="text-6xl md:text-8xl font-extralight text-white tracking-tighter mb-4">
                        Case <span className="text-gold-accent">Studies</span>
                    </h1>
                    <p className="text-gray-300 text-xl mt-6 font-light">Excellence across continents</p>
                </div>
            </section>

            {/* Projects Showcase - Premium Layout */}
            <section className="py-32 px-6 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-dark-bg via-gray-950 to-dark-bg"></div>
                <div className="max-w-7xl mx-auto space-y-32 relative z-10">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className={`group flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-16 items-center`}
                        >
                            {/* Image Container */}
                            <div className="lg:w-1/2">
                                <div className="relative h-[400px] lg:h-[600px] rounded-3xl overflow-hidden shadow-2xl shadow-black/40 group-hover:shadow-gold-accent/20 transition-all duration-700">
                                    <img
                                        src={project.image}
                                        alt={project.name}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 via-transparent to-transparent"></div>
                                    <div className="absolute inset-0 bg-gradient-to-br from-gold-accent/0 to-gold-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                                    {/* Category Badge */}
                                    <div className="absolute top-8 left-8">
                                        <span className="inline-block bg-gradient-to-r from-gold-accent to-yellow-500 text-dark-bg px-5 py-2 rounded-full text-sm font-semibold uppercase tracking-wider shadow-lg">
                                            {project.category}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Content Container */}
                            <div className="lg:w-1/2">
                                <div className="relative bg-gradient-to-br from-gray-900/40 to-gray-950/40 backdrop-blur-sm border border-gray-800/50 rounded-3xl p-10 lg:p-12 group-hover:border-gold-accent/50 transition-all duration-500 hover:shadow-xl hover:shadow-gold-accent/10">
                                    <div className="absolute inset-0 bg-gradient-to-br from-gold-accent/0 to-gold-accent/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                                    <div className="relative z-10">
                                        <h2 className="text-4xl md:text-5xl font-light text-white mb-4 group-hover:text-gold-accent transition-colors duration-300">
                                            {project.name}
                                        </h2>
                                        <div className="flex items-center gap-2 mb-8">
                                            <svg className="w-5 h-5 text-gold-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                            <p className="text-gold-accent text-lg font-light">{project.location}</p>
                                        </div>

                                        <p className="text-gray-300 leading-relaxed mb-10 text-lg font-light">
                                            {project.description}
                                        </p>

                                        <div className="border-t border-gray-800/50 pt-8">
                                            <h3 className="text-white text-sm uppercase tracking-widest mb-6 font-semibold flex items-center gap-2">
                                                <div className="w-8 h-0.5 bg-gold-accent"></div>
                                                Project Scope
                                            </h3>
                                            <div className="grid grid-cols-2 gap-4">
                                                {project.scope.map((item, i) => (
                                                    <div key={i} className="flex items-center text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                                                        <div className="w-2 h-2 rounded-full bg-gold-accent mr-3 group-hover:scale-125 transition-transform duration-300"></div>
                                                        <span className="font-light">{item}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-32 px-6 border-t border-gray-800/50 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-dark-bg to-gray-950"></div>
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <h2 className="text-5xl md:text-6xl font-extralight text-white mb-8 tracking-tight">
                        Let's Create Your <span className="text-gold-accent">Success Story</span>
                    </h2>
                    <p className="text-gray-300 text-xl mb-16 leading-relaxed font-light max-w-3xl mx-auto">
                        Join our portfolio of prestigious hospitality projects around the world.
                    </p>
                    <a
                        href="/contact"
                        className="group inline-flex items-center gap-3 bg-gradient-to-r from-gold-accent to-yellow-500 text-dark-bg px-12 py-5 rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-gold-accent/30 transition-all duration-500 transform hover:scale-105 hover:-translate-y-1"
                    >
                        <span>Start Your Project</span>
                        <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </a>
                </div>
            </section>
        </div>
    )
}

export default CaseStudies
