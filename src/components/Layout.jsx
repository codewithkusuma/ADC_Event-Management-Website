import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const Layout = ({ children }) => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [cursorVariant, setCursorVariant] = useState("default");

    useEffect(() => {
        const mouseMove = (e) => {
            setMousePosition({
                x: e.clientX,
                y: e.clientY
            });
        }

        const handleMouseEnter = () => setCursorVariant("hover");
        const handleMouseLeave = () => setCursorVariant("default");

        window.addEventListener("mousemove", mouseMove);

        // Add event listeners to all interactive elements effectively by checking target
        const handleMouseOver = (e) => {
            if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON' || e.target.closest('a') || e.target.closest('button')) {
                setCursorVariant("hover");
            } else {
                setCursorVariant("default");
            }
        };

        // Using a more global approach for simplicity in this demo
        window.addEventListener("mouseover", handleMouseOver);

        return () => {
            window.removeEventListener("mousemove", mouseMove);
            window.removeEventListener("mouseover", handleMouseOver);
        };
    }, []);

    const variants = {
        default: {
            x: mousePosition.x - 10,
            y: mousePosition.y - 10,
            height: 20,
            width: 20,
            backgroundColor: "transparent",
            border: "2px solid #D4AF37",
        },
        hover: {
            height: 60,
            width: 60,
            x: mousePosition.x - 30,
            y: mousePosition.y - 30,
            backgroundColor: "rgba(212, 175, 55, 0.2)",
            borderColor: "#D4AF37",
        }
    }

    return (
        <div className="bg-background min-h-screen text-text relative overflow-x-hidden">
            <motion.div
                className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999] hidden md:block"
                variants={variants}
                animate={cursorVariant}
                transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.5 }}
            />
            {children}
        </div>
    );
};

export default Layout;
