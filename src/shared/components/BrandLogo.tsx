"use client"

import React from 'react'
import { cn } from '@/shared/lib/utils'

interface BrandLogoProps {
    name: string
    className?: string
}

const BrandLogo = ({ name = "", className }: BrandLogoProps) => {
    const isCtfBrand = name.toUpperCase().endsWith("CTF");

    if (isCtfBrand) {
        const prefix = name.substring(0, name.length - 3);
        const suffix = name.substring(name.length - 3);

        return (
            <span className={cn("inline-flex items-center font-black tracking-wider select-none group font-cinzel", className)}>
                <span className="text-white transition-colors">
                    {prefix}
                </span>
                <span className="relative ml-0.5 inline-block transition-transform duration-300 group-hover:scale-105">
                    <span className="bg-gradient-to-r from-[#ffd282] via-[#e7a83e] to-[#d8a856] bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(216,168,86,0.5)] group-hover:drop-shadow-[0_0_16px_rgba(255,210,130,0.8)]">
                        {suffix}
                    </span>
                </span>
            </span>
        );
    }

    return (
        <span className={cn("bg-gradient-to-r from-[#ffd282] via-[#e7a83e] to-[#d8a856] bg-clip-text text-transparent font-black tracking-wider font-cinzel drop-shadow-[0_0_10px_rgba(216,168,86,0.5)]", className)}>
            {name}
        </span>
    );
};

BrandLogo.displayName = "BrandLogo";
export default BrandLogo;
