const Learning = () => {
    const resources = [
        {
            title: 'FF&E Procurement Best Practices',
            category: 'Guide',
            description: 'A comprehensive guide to furniture, fixtures, and equipment procurement for hospitality projects, covering budgeting, vendor selection, and quality control.',
            image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=80',
            duration: '15 min read',
        },
        {
            title: 'Sustainable Materials in Hospitality Design',
            category: 'Article',
            description: 'Explore eco-friendly materials and sustainable practices for creating environmentally responsible luxury spaces.',
            image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&q=80',
            duration: '10 min read',
        },
        {
            title: 'Trends in Luxury Hotel Design 2024',
            category: 'Trend Report',
            description: 'Stay ahead with the latest design trends shaping the luxury hospitality industry, from biophilic design to smart room integration.',
            image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
            duration: '20 min read',
        },
        {
            title: 'Project Management for FF&E Installation',
            category: 'Case Study',
            description: 'Learn from real-world examples of successful FF&E project management, including timeline optimization and risk mitigation strategies.',
            image: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=800&q=80',
            duration: '12 min read',
        },
        {
            title: 'Custom Furniture Design Process',
            category: 'Workshop',
            description: 'Behind the scenes of our custom furniture design process, from concept sketches to final installation.',
            image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
            duration: '18 min read',
        },
        {
            title: 'Budgeting for Hospitality FF&E',
            category: 'Guide',
            description: 'Essential strategies for effective budget planning and cost management in hospitality FF&E projects.',
            image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80',
            duration: '14 min read',
        },
    ]

    return (
        <div className="min-h-screen pt-24">
            {/* Hero Section - Enhanced */}
            <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage: 'url(https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1920&q=80)',
                    }}
                ></div>

                <div className="absolute inset-0 bg-gradient-to-b from-dark-bg/70 via-dark-bg/50 to-dark-bg"></div>

                <div className="relative z-10 text-center px-6">
                    <h1 className="text-6xl md:text-8xl font-extralight text-white tracking-tighter mb-4">
                        Learning <span className="text-gold-accent">Center</span>
                    </h1>
                    <p className="text-gray-300 text-xl mt-6 font-light max-w-3xl mx-auto">
                        Insights, guides, and resources for hospitality excellence
                    </p>
                </div>
            </section>

            {/* Resources Grid - Premium Cards */}
            <section className="py-32 px-6 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-dark-bg via-gray-950 to-dark-bg"></div>
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {resources.map((resource, index) => (
                            <div
                                key={index}
                                className="group cursor-pointer relative bg-gradient-to-br from-gray-900/40 to-gray-950/40 backdrop-blur-sm border border-gray-800/50 rounded-3xl overflow-hidden hover:border-gold-accent/50 transition-all duration-500 hover:shadow-2xl hover:shadow-gold-accent/10 hover:-translate-y-3"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-gold-accent/0 to-gold-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                                <div className="relative h-72 overflow-hidden">
                                    <img
                                        src={resource.image}
                                        alt={resource.title}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/60 to-transparent"></div>

                                    {/* Category Badge */}
                                    <div className="absolute top-6 left-6">
                                        <span className="inline-block bg-gradient-to-r from-gold-accent/90 to-yellow-500/90 backdrop-blur-sm text-dark-bg px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider shadow-lg">
                                            {resource.category}
                                        </span>
                                    </div>

                                    {/* Duration Badge */}
                                    <div className="absolute bottom-6 left-6 flex items-center gap-2 bg-dark-bg/60 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-700/50">
                                        <svg className="w-4 h-4 text-gold-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        <span className="text-white text-sm font-light">{resource.duration}</span>
                                    </div>
                                </div>

                                <div className="relative p-8">
                                    <h3 className="text-2xl md:text-3xl font-light text-white mb-4 group-hover:text-gold-accent transition-colors duration-300 leading-tight">
                                        {resource.title}
                                    </h3>
                                    <p className="text-gray-400 leading-relaxed font-light group-hover:text-gray-300 transition-colors duration-300">
                                        {resource.description}
                                    </p>

                                    <div className="mt-6 flex items-center gap-2 text-gold-accent opacity-0 group-hover:opacity-100 transform translate-x-0 group-hover:translate-x-2 transition-all duration-300">
                                        <span className="text-sm font-medium">Read More</span>
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter Section - Premium Design */}
            <section className="py-32 px-6 border-t border-gray-800/50 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-dark-bg to-gray-950"></div>
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <h2 className="text-5xl md:text-6xl font-extralight text-white mb-8 tracking-tight">
                        Stay <span className="text-gold-accent">Updated</span>
                    </h2>
                    <p className="text-gray-300 text-xl mb-16 leading-relaxed font-light max-w-3xl mx-auto">
                        Subscribe to our newsletter for the latest insights, trends, and best practices
                        in hospitality design and FF&E procurement.
                    </p>

                    <form className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
                        <input
                            type="email"
                            placeholder="Enter your email address"
                            className="flex-1 px-8 py-5 bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-full text-white placeholder-gray-500 focus:outline-none focus:border-gold-accent/50 focus:shadow-lg focus:shadow-gold-accent/10 transition-all duration-300"
                            required
                        />
                        <button
                            type="submit"
                            className="group px-10 py-5 bg-gradient-to-r from-gold-accent to-yellow-500 text-dark-bg rounded-full font-semibold hover:shadow-2xl hover:shadow-gold-accent/30 transition-all duration-500 transform hover:scale-105 whitespace-nowrap flex items-center justify-center gap-2"
                        >
                            <span>Subscribe</span>
                            <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                        </button>
                    </form>
                </div>
            </section>

            {/* Knowledge Base - Enhanced Grid */}
            <section className="py-32 px-6 border-t border-gray-800/50 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-gray-950 to-dark-bg"></div>
                <div className="max-w-7xl mx-auto relative z-10">
                    <h2 className="text-5xl md:text-6xl font-extralight text-white mb-20 text-center tracking-tight">
                        Knowledge <span className="text-gold-accent">Areas</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {['Design Trends', 'Procurement', 'Sustainability', 'Project Management'].map((area, index) => (
                            <div
                                key={index}
                                className="group text-center cursor-pointer relative bg-gradient-to-br from-gray-900/40 to-gray-950/40 backdrop-blur-sm border border-gray-800/50 rounded-2xl p-10 hover:border-gold-accent/50 transition-all duration-500 hover:shadow-xl hover:shadow-gold-accent/10 hover:-translate-y-2"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-gold-accent/0 to-gold-accent/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                                <div className="relative z-10">
                                    <div className="w-24 h-24 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-gold-accent/20 to-gold-accent/5 border border-gold-accent/30 flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                                        <span className="text-3xl text-gold-accent font-extralight">{String(index + 1).padStart(2, '0')}</span>
                                    </div>
                                    <h3 className="text-2xl text-white group-hover:text-gold-accent transition-colors duration-300 font-light">
                                        {area}
                                    </h3>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Learning
