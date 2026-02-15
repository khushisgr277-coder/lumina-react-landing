import { Sparkles, Twitter, Github, Linkedin, Heart } from 'lucide-react'

const Footer = () => {
    return (
        <footer id="footer" className="pt-32 pb-10 border-t border-white/5 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-12 mb-20">
                    <div className="col-span-2">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
                                <Sparkles className="text-white w-6 h-6" />
                            </div>
                            <span className="text-2xl font-bold tracking-tight font-display text-white">Lumina</span>
                        </div>
                        <p className="text-gray-400 max-w-md text-lg leading-relaxed">
                            Designing the future of digital experiences. Join our community of
                            creators and build something amazing today.
                        </p>
                        <div className="flex gap-4 mt-8">
                            <a href="#" className="w-12 h-12 glass rounded-xl flex items-center justify-center hover:bg-white/10 transition-colors group">
                                <Twitter className="w-5 h-5 text-gray-400 group-hover:text-white" />
                            </a>
                            <a href="#" className="w-12 h-12 glass rounded-xl flex items-center justify-center hover:bg-white/10 transition-colors group">
                                <Github className="w-5 h-5 text-gray-400 group-hover:text-white" />
                            </a>
                            <a href="#" className="w-12 h-12 glass rounded-xl flex items-center justify-center hover:bg-white/10 transition-colors group">
                                <Linkedin className="w-5 h-5 text-gray-400 group-hover:text-white" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-6 font-display text-white">Product</h4>
                        <ul className="space-y-4 text-gray-500 font-medium">
                            <li><a href="#" className="hover:text-indigo-400 transition-colors">Components</a></li>
                            <li><a href="#" className="hover:text-indigo-400 transition-colors">Templates</a></li>
                            <li><a href="#" className="hover:text-indigo-400 transition-colors">Pricing</a></li>
                            <li><a href="#" className="hover:text-indigo-400 transition-colors">Releases</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-6 font-display text-white">Company</h4>
                        <ul className="space-y-4 text-gray-500 font-medium">
                            <li><a href="#" className="hover:text-indigo-400 transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-indigo-400 transition-colors">Careers</a></li>
                            <li><a href="#" className="hover:text-indigo-400 transition-colors">Blog</a></li>
                            <li><a href="#" className="hover:text-indigo-400 transition-colors">Privacy</a></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-gray-500 text-sm">© 2026 Lumina Design Systems Inc. All rights reserved.</p>
                    <div className="flex items-center gap-2 px-4 py-2 bg-indigo-500/5 rounded-full border border-indigo-500/10">
                        <span className="text-gray-500 text-sm">Crafted with</span>
                        <Heart size={14} className="text-red-500 fill-red-500" />
                        <span className="text-gray-300 font-bold text-sm">by the Lumina Team</span>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
