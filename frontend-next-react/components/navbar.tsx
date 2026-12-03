// root/components/navbar.tsx

// A component to render a navigation bar, has a toggle for mobile view and nav links.
// https://medium.com/@ryaddev/build-responsive-navbar-with-tailwind-css-and-react-icons-3b13a272dec4
'use client'

import Image from 'next/image'
import {Menu} from 'lucide-react';
import {useEffect, useState} from "react";

function useWindowSize() {
    const [size, setSize] = useState({width: 0, height: 0});

    useEffect(() => {
        const handleResize = () => {
            setSize({
                width: window.innerWidth,
                height: window.innerHeight
            });
        };

        handleResize();
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    
    }, []);

    return size;
}

/**
 * @returns
 * @docs
 */
export default function Navbar() {
    const {width, height} = useWindowSize();

    return (
        <nav className="relative bg-gray-100">

            <div className="mx-auto max-w-7xl px-4 lg:px-8">

                <div className="relative flex h-40 items-center justify-between">

                    <Image src="/logo-desktop.png"
                           width={width/4}
                           height={height/4}
                           alt="brand logo"
                    />
                    <Menu className="m-10"/>
                </div>
            </div>
        </nav>
    )
}