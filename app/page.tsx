"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductBottleScroll from "@/components/ProductBottleScroll";
import ProductTextOverlays from "@/components/ProductTextOverlays";
import { products } from "@/data/products";

export default function Home() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const product = products[currentIndex];

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [currentIndex]);

    const nextFlavor = () => {
        setCurrentIndex((prev) => (prev + 1) % products.length);
    };

    const prevFlavor = () => {
        setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
    };

    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            <AnimatePresence mode="wait">
                <motion.div
                    key={product.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="relative"
                >
                    {/* Scrollytelling Section */}
                    <div className="relative h-[800vh]" style={{ background: product.gradient }}>
                        {/* Sticky Engine */}
                        <ProductBottleScroll product={product} />

                        {/* Text Layers */}
                        <ProductTextOverlays product={product} />

                        {/* Scroll Down Indicator */}
                        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-white/50 text-sm font-medium">
                            Scroll to Explore
                        </div>
                    </div>

                    {/* Value Props / Details Section */}
                    <div className="relative z-10 bg-white py-24 px-6 rounded-t-3xl -mt-20 shadow-2xl">
                        <div className="container mx-auto max-w-5xl">

                            {/* Product Header */}
                            <div className="text-center mb-20">
                                <h2 className="text-4xl md:text-6xl font-bold mb-4" style={{ color: product.themeColor }}>
                                    {product.detailsSection.title}
                                </h2>
                                <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                                    {product.detailsSection.description}
                                </p>

                                {/* Features Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
                                    {product.features.map((feature, i) => (
                                        <motion.div
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            transition={{ delay: i * 0.1 }}
                                            key={i}
                                            className="bg-gray-50 p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow"
                                        >
                                            <div className="w-10 h-10 rounded-full mb-4 flex items-center justify-center bg-white shadow-sm" style={{ color: product.themeColor }}>
                                                <Check size={20} />
                                            </div>
                                            <h3 className="font-semibold text-lg text-gray-900">{feature}</h3>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                            {/* Stats Section */}
                            <div className="bg-gray-900 rounded-3xl p-10 md:p-16 text-white mb-20 overflow-hidden relative">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16"></div>
                                <div className="grid grid-cols-3 gap-8 text-center relative z-10">
                                    {product.stats.map((stat, i) => (
                                        <div key={i} className="border-r border-gray-700 last:border-0">
                                            <div className="text-4xl md:text-6xl font-bold mb-2" style={{ color: product.themeColor }}>
                                                {stat.val}
                                            </div>
                                            <div className="text-sm md:text-base text-gray-400 uppercase tracking-widest">{stat.label}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Freshness Section */}
                            <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
                                <div>
                                    <h3 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">{product.freshnessSection.title}</h3>
                                    <p className="text-gray-600 text-lg leading-relaxed mb-6">
                                        {product.freshnessSection.description}
                                    </p>
                                    <ul className="space-y-3">
                                        {product.buyNowSection.processingParams.map((param, i) => (
                                            <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                                                <div className="w-2 h-2 rounded-full" style={{ background: product.themeColor }}></div>
                                                {param}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="h-80 rounded-2xl bg-gray-100 relative overflow-hidden flex items-center justify-center text-gray-400">
                                    {/* Placeholder for Freshness Image - using gradient since no image provided for this yet */}
                                    <div className="absolute inset-0 opacity-20" style={{ background: product.gradient }}></div>
                                    <span>Process Image / Video Placeholder</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Buy Now Sticky Bar / Section */}
                    <div className="sticky bottom-0 bg-white/90 backdrop-blur-xl border-t border-gray-200 py-6 px-6 z-40">
                        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900">{product.name}</h3>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-3xl font-bold" style={{ color: product.themeColor }}>{product.buyNowSection.price}</span>
                                    <span className="text-gray-500 text-sm">{product.buyNowSection.unit}</span>
                                </div>
                            </div>

                            <div className="flex gap-4 w-full md:w-auto">
                                <div className="hidden md:block text-xs text-gray-500 max-w-[200px]">
                                    {product.buyNowSection.deliveryPromise}
                                </div>
                                <button
                                    className="flex-1 md:flex-none py-4 px-10 rounded-full text-white font-bold text-lg shadow-xl hover:scale-105 transition-transform flex items-center justify-center gap-2"
                                    style={{ background: product.themeColor }}
                                >
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Next Flavor Call to Action */}
                    <div
                        className="cursor-pointer py-20 text-center text-white transition-colors hover:opacity-90"
                        style={{ background: products[(currentIndex + 1) % products.length].themeColor }}
                        onClick={nextFlavor}
                    >
                        <div className="text-xl md:text-2xl font-light mb-2">Up Next</div>
                        <div className="text-4xl md:text-6xl font-bold flex items-center justify-center gap-4">
                            {products[(currentIndex + 1) % products.length].name} <ArrowRight size={48} />
                        </div>
                    </div>

                </motion.div>
            </AnimatePresence>

            {/* Floating Navigation Arrows */}
            <button
                onClick={prevFlavor}
                className="fixed top-1/2 left-4 z-50 p-3 rounded-full bg-black/20 text-white backdrop-blur-md hover:bg-black/40 transition-colors transform -translate-y-1/2"
            >
                <ChevronLeft size={24} />
            </button>
            <button
                onClick={nextFlavor}
                className="fixed top-1/2 right-4 z-50 p-3 rounded-full bg-black/20 text-white backdrop-blur-md hover:bg-black/40 transition-colors transform -translate-y-1/2"
            >
                <ChevronRight size={24} />
            </button>

            <Footer />
        </main>
    );
}
