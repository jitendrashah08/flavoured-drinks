export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-12 border-t border-gray-800">
            <div className="container mx-auto px-6 grid md:grid-cols-4 gap-8">
                <div>
                    <div className="relative h-12 w-32 mb-4">
                        <img
                            src="/images/logo.png"
                            alt="Mana Drink Logo"
                            className="object-contain w-full h-full"
                        />
                    </div>
                    <p className="text-gray-400 text-sm">
                        Revolutionizing the way you drink. Simple, pure, and futuristic hydration.
                    </p>
                </div>

                <div>
                    <h4 className="font-semibold mb-4 text-gray-200">Shop</h4>
                    <ul className="space-y-2 text-gray-400 text-sm">
                        <li><a href="#" className="hover:text-white transition-colors">Juices</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Bundles</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Merch</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-semibold mb-4 text-gray-200">Support</h4>
                    <ul className="space-y-2 text-gray-400 text-sm">
                        <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Shipping</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-semibold mb-4 text-gray-200">Stay Fresh</h4>
                    <div className="flex gap-2">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="bg-gray-800 border-none rounded px-4 py-2 text-sm text-white focus:ring-1 focus:ring-orange-500 w-full"
                        />
                        <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded text-sm transition-colors">
                            Arrow
                        </button>
                    </div>
                </div>
            </div>
            <div className="container mx-auto px-6 mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-xs">
                © {new Date().getFullYear()} Mana Drink. All rights reserved.
            </div>
        </footer>
    )
}
