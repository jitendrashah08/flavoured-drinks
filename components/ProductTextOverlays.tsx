"use client";

import { useScroll, useTransform, motion } from "framer-motion";
import { Product } from "@/data/products";

interface Props {
    product: Product;
}

export default function ProductTextOverlays({ product }: Props) {
    const { scrollYProgress } = useScroll();

    // Opacity transforms for 4 sections
    // Section 1: 0.1 - 0.2
    // Section 2: 0.3 - 0.4
    // Section 3: 0.5 - 0.6
    // Section 4: 0.7 - 0.8

    const opacity1 = useTransform(scrollYProgress, [0.05, 0.15, 0.2, 0.25], [0, 1, 1, 0]);
    const y1 = useTransform(scrollYProgress, [0.05, 0.15, 0.2, 0.25], [50, 0, 0, -50]);

    const opacity2 = useTransform(scrollYProgress, [0.3, 0.4, 0.45, 0.5], [0, 1, 1, 0]);
    const y2 = useTransform(scrollYProgress, [0.3, 0.4, 0.45, 0.5], [50, 0, 0, -50]);

    const opacity3 = useTransform(scrollYProgress, [0.55, 0.65, 0.7, 0.75], [0, 1, 1, 0]);
    const y3 = useTransform(scrollYProgress, [0.55, 0.65, 0.7, 0.75], [50, 0, 0, -50]);

    const opacity4 = useTransform(scrollYProgress, [0.8, 0.85, 0.9, 0.95], [0, 1, 1, 0]);
    const y4 = useTransform(scrollYProgress, [0.8, 0.85, 0.9, 0.95], [50, 0, 0, -50]);


    return (
        <div className="absolute inset-0 pointer-events-none z-10 w-full h-full">
            {/* Section 1 */}
            <motion.div
                style={{ opacity: opacity1, y: y1 }}
                className="fixed top-1/2 left-[10%] transform -translate-y-1/2 max-w-md"
            >
                <h2 className="text-6xl md:text-8xl font-bold leading-tight" style={{ color: product.themeColor }}>
                    {product.section1.title}
                </h2>
                <p className="text-2xl mt-4 font-light text-gray-600">{product.section1.subtitle}</p>
            </motion.div>

            {/* Section 2 */}
            <motion.div
                style={{ opacity: opacity2, y: y2 }}
                className="fixed top-1/2 right-[10%] transform -translate-y-1/2 max-w-md text-right"
            >
                <h2 className="text-5xl md:text-7xl font-bold leading-tight text-gray-800">
                    {product.section2.title}
                </h2>
                <p className="text-xl mt-4 font-light text-gray-500">{product.section2.subtitle}</p>
            </motion.div>

            {/* Section 3 */}
            <motion.div
                style={{ opacity: opacity3, y: y3 }}
                className="fixed top-1/2 left-[15%] transform -translate-y-1/2 max-w-md"
            >
                <h2 className="text-5xl md:text-7xl font-bold leading-tight text-gray-800">
                    {product.section3.title}
                </h2>
                <p className="text-xl mt-4 font-light text-gray-500">{product.section3.subtitle}</p>
            </motion.div>

            {/* Section 4 */}
            <motion.div
                style={{ opacity: opacity4, y: y4 }}
                className="fixed top-1/2 text-center w-full transform -translate-y-1/2"
            >
                <h2 className="text-6xl md:text-9xl font-bold leading-tight" style={{ color: product.themeColor }}>
                    {product.section4.title}
                </h2>
            </motion.div>

        </div>
    );
}
