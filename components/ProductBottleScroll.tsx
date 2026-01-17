"use client";

import React, { useRef, useEffect } from "react";
import { useScroll, useMotionValueEvent, useTransform } from "framer-motion";
import { Product } from "@/data/products";

interface Props {
    product: Product;
}

export default function ProductBottleScroll({ product }: Props) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const { scrollYProgress } = useScroll();
    const images = useRef<HTMLImageElement[]>([]);
    const frameCount = 120; // Using 120 frames as per spec

    // Load images
    useEffect(() => {
        images.current = [];
        const loadImages = async () => {
            for (let i = 1; i <= frameCount; i++) {
                const img = new Image();
                // Assuming images are named 1.jpg to 120.jpg in the folder
                img.src = `${product.folderPath}/${i}.jpg`;
                images.current.push(img);
            }
        };
        loadImages();
    }, [product.folderPath]);

    // Draw frame logic
    const renderFrame = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = images.current[index];
        if (!img || !img.complete) return;

        // Responsive contain fit
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio = Math.min(hRatio, vRatio);
        const centerShift_x = (canvas.width - img.width * ratio) / 2;
        const centerShift_y = (canvas.height - img.height * ratio) / 2;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(
            img,
            0,
            0,
            img.width,
            img.height,
            centerShift_x,
            centerShift_y,
            img.width * ratio,
            img.height * ratio
        );
    };

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        const frameIndex = Math.min(
            frameCount - 1,
            Math.floor(latest * frameCount)
        );
        requestAnimationFrame(() => renderFrame(frameIndex));
    });

    // Handle resizing
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;
                // Re-render current frame on resize would be ideal, but for now simple init
            }
        };
        window.addEventListener("resize", handleResize);
        handleResize(); // Init
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <div className="sticky top-0 h-screen w-full flex items-center justify-center p-0 z-0 pointer-events-none">
            <canvas ref={canvasRef} className="w-full h-full max-w-[100vw]" />
        </div>
    );
}
