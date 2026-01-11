import { Link } from 'react-router-dom'

const Home = () => {
    return (
        <div className="min-h-screen">
            {/* Hero Section - Enhanced */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage: 'url(https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80)',
                    }}
                ></div>

                {/* Enhanced gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-dark-bg/80 via-dark-bg/50 to-dark-bg"></div>

                <div className="relative z-10 text-center px-6 max-w-6xl">
                    <h1 className="text-6xl md:text-8xl lg:text-9xl font-extralight text-white mb-8 tracking-tighter leading-none animate-fade-in">
                        Hospitality Procurement<br />
                        <span className="bg-gradient-to-r from-gold-accent to-yellow-200 bg-clip-text text-transparent font-light">FF&E</span>
                    </h1>
                    <p className="text-gray-300 text-xl md:text-2xl mb-12 max-w-3xl mx-auto font-light tracking-wide">
                        Transforming luxury spaces with exceptional design and procurement excellence
                    </p>
                </div>

                {/* Animated scroll indicator */}
                <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2">
                    <div className="flex flex-col items-center gap-2 animate-bounce">
                        <span className="text-gray-400 text-xs uppercase tracking-widest">Scroll</span>
                        <svg className="w-6 h-6 text-gold-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                </div>
            </section>

            {/* Introduction Section - Enhanced */}
            <section className="py-32 md:py-40 px-6 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-dark-bg via-gray-950 to-dark-bg"></div>
                <div className="max-w-5xl mx-auto text-center relative z-10">
                    <p className="text-white text-xl md:text-2xl leading-relaxed mb-16 font-light tracking-wide">
                        We specialize in providing premium FF&E (Furniture, Fixtures & Equipment) procurement services
                        for the hospitality industry. Our expertise spans across luxury hotels, resorts, and boutique
                        properties worldwide, delivering tailored solutions that blend aesthetic excellence with
                        functional design.
                    </p>
                    <Link
                        to="/contact"
                        className="group inline-flex items-center gap-3 bg-gradient-to-r from-gold-accent to-yellow-500 text-dark-bg px-12 py-5 rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-gold-accent/30 transition-all duration-500 transform hover:scale-105 hover:-translate-y-1"
                    >
                        <span>Let's furnish it</span>
                        <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </Link>
                </div>
            </section>

            {/* Services Overview - Premium Cards */}
            <section className="py-32 px-6 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-dark-bg to-gray-950"></div>
                <div className="max-w-7xl mx-auto relative z-10">
                    <h2 className="text-5xl md:text-6xl font-extralight text-white mb-20 text-center tracking-tight">
                        Our <span className="text-gold-accent">Expertise</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
                        {[
                            {
                                title: 'FF&E Procurement',
                                description: 'Complete procurement solutions for furniture, fixtures, and equipment tailored to luxury hospitality projects.',
                            },
                            {
                                title: 'Design Consultation',
                                description: 'Expert guidance on design aesthetics, material selection, and space planning for premium hospitality spaces.',
                            },
                            {
                                title: 'Project Management',
                                description: 'End-to-end project coordination ensuring timely delivery and seamless installation of all FF&E elements.',
                            },
                        ].map((service, index) => (
                            <div
                                key={index}
                                className="group relative bg-gradient-to-br from-gray-900/40 to-gray-950/40 backdrop-blur-sm border border-gray-800/50 rounded-2xl p-10 hover:border-gold-accent/50 transition-all duration-500 hover:shadow-2xl hover:shadow-gold-accent/10 hover:-translate-y-2"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-gold-accent/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                <div className="relative z-10">
                                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-gold-accent/20 to-gold-accent/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                        <span className="text-2xl text-gold-accent font-light">{index + 1}</span>
                                    </div>
                                    <h3 className="text-2xl md:text-3xl font-light text-white mb-5 group-hover:text-gold-accent transition-colors duration-300">
                                        {service.title}
                                    </h3>
                                    <p className="text-gray-400 leading-relaxed text-lg font-light">
                                        {service.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Projects - Elevated Design */}
            <section className="py-32 px-6 relative border-t border-gray-800/50">
                <div className="absolute inset-0 bg-gradient-to-b from-gray-950 to-dark-bg"></div>
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-20">
                        <h2 className="text-5xl md:text-6xl font-extralight text-white tracking-tight mb-6 md:mb-0">
                            Case <span className="text-gold-accent">Studies</span>
                        </h2>
                        <Link
                            to="/case-studies"
                            className="inline-flex items-center gap-2 text-gold-accent border border-gold-accent/50 px-8 py-3 rounded-full hover:bg-gold-accent hover:text-dark-bg transition-all duration-300 hover:shadow-lg hover:shadow-gold-accent/20 group"
                        >
                            <span className="font-medium">View All Projects</span>
                            <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {[
                            { name: 'Hilton Riyadh Hotel & Residences', location: 'Riyadh, Saudi Arabia', image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80' },
                            { name: 'Azure Tide Resort', location: 'Maldives', image: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&q=80' },
                            { name: 'The Grand Palazzo Hotel', location: 'Dubai, UAE', image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80' },
                            { name: 'Serenity Springs Resort', location: 'Bali, Indonesia', image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80' },
                        ].map((project, index) => (
                            <Link
                                key={index}
                                to="/case-studies"
                                className="group relative h-96 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-gold-accent/20 transition-all duration-500 hover:-translate-y-2"
                            >
                                <img
                                    src={project.image}
                                    alt={project.name}
                                    className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/60 to-transparent"></div>
                                <div className="absolute inset-0 bg-gradient-to-br from-gold-accent/0 to-gold-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                                <div className="absolute bottom-0 left-0 right-0 p-8">
                                    <div className="mb-3">
                                        <span className="inline-block text-xs uppercase tracking-widest text-gold-accent font-semibold bg-gold-accent/10 px-3 py-1 rounded-full backdrop-blur-sm border border-gold-accent/20">
                                            {project.location}
                                        </span>
                                    </div>
                                    <h3 className="text-2xl md:text-3xl font-light text-white group-hover:text-gold-accent transition-colors duration-300 mb-2">
                                        {project.name}
                                    </h3>
                                    <div className="flex items-center gap-2 text-gray-400 group-hover:text-white transition-colors duration-300">
                                        <span className="text-sm">View Project</span>
                                        <svg className="w-4 h-4 transform group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Home
