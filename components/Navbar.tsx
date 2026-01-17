"use client";

import React, { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";

export default function Navbar() {
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrolled(latest > 50);
    });

    return (
        <motion.nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                ? "bg-white/10 backdrop-blur-md border-b border-white/20 py-3"
                : "bg-transparent py-5"
                }`}
        >
            <div className="container mx-auto px-6 flex justify-between items-center">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="relative h-12 w-32">
                        <img
                            src="/images/logo.png"
                            alt="Mana Drink Logo"
                            className="object-contain w-full h-full"
                        />
                    </div>
                </Link>
                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-800 dark:text-gray-200">
                    <Link href="#" className="hover:text-orange-500 transition-colors">Shop</Link>
                    <Link href="#" className="hover:text-orange-500 transition-colors">Our Story</Link>
                    <Link href="#" className="hover:text-orange-500 transition-colors">Contact</Link>
                </div>
                <button className="flex items-center gap-2 bg-black text-white px-5 py-2.5 rounded-full hover:bg-orange-500 transition-colors shadow-lg hover:shadow-orange-500/30">
                    <ShoppingBag size={18} />
                    <span>Order Now</span>
                </button>
            </div>
        </motion.nav>
    );
}
