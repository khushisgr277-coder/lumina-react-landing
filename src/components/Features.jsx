import { Zap, Layers, ShieldCheck, Command, Users, Globe } from 'lucide-react'

const features = [
    {
        icon: Zap,
        title: "Hyper Speed",
        desc: "Experience lightning-fast performance with ours optimized core architecture."
    },
    {
        icon: Layers,
        title: "Infinite Layers",
        desc: "Create complex designs with ease using our deeply nested grouping system."
    },
    {
        icon: ShieldCheck,
        title: "Enterprise Security",
        desc: "Bank-grade encryption ensures your intellectual property stays yours."
    },
    {
        icon: Command,
        title: "Smart CLI",
        desc: "Automate your entire workflow with our powerful command-line interface."
    },
    {
        icon: Users,
        title: "Collaborative",
        desc: "Real-time multiplayer editing for teams of all sizes around the globe."
    },
    {
        icon: Globe,
        title: "Edge Ready",
        desc: "Deploy your assets to over 300 locations worldwide in seconds."
    }
]

const Features = () => {
    return (
        <section id="features" className="py-32 relative">
            <div className="container mx-auto px-6">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">Supercharged Features</h2>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        Everything you need to scale your creative output without sacrificing quality or control.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((f, i) => (
                        <div key={i} className="glass p-8 rounded-3xl hover:bg-white/5 border-white/5 hover:border-white/20 transition-all duration-300 group">
                            <div className="w-14 h-14 bg-indigo-500/10 rounded-2xl flex items-center justify-center mb-6 border border-indigo-500/20 group-hover:scale-110 transition-transform">
                                <f.icon className="text-indigo-400 w-7 h-7" />
                            </div>
                            <h3 className="text-2xl font-bold mb-4 font-display">{f.title}</h3>
                            <p className="text-gray-400 leading-relaxed">
                                {f.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Features
