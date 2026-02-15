import { useEffect, useRef } from 'react'
import { ArrowRight, PlayCircle, ChevronRight } from 'lucide-react'
import gsap from 'gsap'

const Hero = () => {
    const heroRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".hero-content > *", {
                y: 40,
                opacity: 0,
                duration: 1,
                stagger: 0.2,
                ease: "power4.out"
            })
        }, heroRef)
        return () => ctx.revert()
    }, [])

    return (
        <section ref={heroRef} className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
            <div className="container mx-auto px-6 relative z-10 text-center hero-content">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-white/10 mb-8 mx-auto hover:bg-white/5 transition-colors cursor-pointer group">
                    <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
                    <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">Discover Lumina 2.0</span>
                    <ChevronRight className="w-4 h-4 text-indigo-400 group-hover:translate-x-1 transition-transform" />
                </div>

                <h1 className="text-5xl md:text-8xl font-extrabold mb-8 tracking-tighter leading-[1.1]">
                    Crafting Digital <br />
                    <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent italic">Masterpieces</span>
                </h1>

                <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
                    Empower your creative workflow with our next-gen platform.
                    Built for designers, developers, and visionaries who demand excellence.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
                    <button className="w-full sm:w-auto btn-primary px-8 py-4 rounded-2xl text-lg font-bold flex items-center justify-center gap-2 text-white">
                        Start Building Now
                        <ArrowRight className="w-5 h-5" />
                    </button>
                    <button className="w-full sm:w-auto glass px-8 py-4 rounded-2xl text-lg font-bold hover:bg-white/5 transition-all flex items-center justify-center gap-2">
                        <PlayCircle className="w-5 h-5" />
                        View Showreel
                    </button>
                </div>

                <div className="mt-10 relative max-w-5xl mx-auto group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-[2.5rem] blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
                    <div className="relative glass rounded-[2rem] p-3 border-white/5">
                        <img
                            src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200&h=600"
                            alt="Dashboard"
                            className="rounded-[1.5rem] w-full shadow-2xl"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero
