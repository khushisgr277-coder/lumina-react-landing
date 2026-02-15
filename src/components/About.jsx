import { CheckCircle2 } from 'lucide-react'

const About = () => {
    return (
        <section id="about" className="py-32 bg-white/5 backdrop-blur-sm border-y border-white/5">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-20">
                    <div className="lg:w-1/2 relative">
                        <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500/20 to-purple-500/20 blur-2xl rounded-full"></div>
                        <img
                            src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800&h=800"
                            alt="Team collaboration"
                            className="relative rounded-3xl shadow-2xl border border-white/10"
                        />
                        {/* Stats Badge */}
                        <div className="absolute -bottom-10 -right-10 glass p-8 rounded-3xl hidden md:block">
                            <div className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-1">250k+</div>
                            <div className="text-gray-400 font-medium">Active Creators</div>
                        </div>
                    </div>

                    <div className="lg:w-1/2">
                        <h2 className="text-4xl md:text-6xl font-extrabold mb-8 tracking-tight">
                            We're redefining the <span className="text-indigo-500">design landscape.</span>
                        </h2>
                        <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                            Lumina started with a simple question: What if design tools were as intelligent as the designers using them?
                            Today, we help millions of visionaries turn their ideas into reality.
                        </p>

                        <ul className="space-y-4 mb-10">
                            {[
                                "Autonomous design suggestions powered by AI",
                                "Real-time multiplayer global collaboration",
                                "One-click deployment to global edge network",
                                "Enterprise-grade asset management system"
                            ].map((text, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <CheckCircle2 className="text-indigo-500 w-6 h-6 mt-1 flex-shrink-0" />
                                    <span className="text-lg text-gray-300 font-medium">{text}</span>
                                </li>
                            ))}
                        </ul>

                        <button className="glass px-8 py-4 rounded-2xl text-lg font-bold hover:bg-white/10 transition-all">
                            Learn Our Story
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
