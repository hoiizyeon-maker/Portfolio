import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const springConfig = { damping: 25, stiffness: 700 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    const [clicked, setClicked] = useState(false);
    const [hovered, setHovered] = useState(false);

    useEffect(() => {
        const moveCursor = (e) => {
            cursorX.set(e.clientX - 10); // Offset to center
            cursorY.set(e.clientY - 10);
        };

        const mouseDown = () => setClicked(true);
        const mouseUp = () => setClicked(false);

        // Check for hoverable elements
        const mouseOver = (e) => {
            if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON' || e.target.closest('a') || e.target.closest('button')) {
                setHovered(true);
            } else {
                setHovered(false);
            }
        }

        window.addEventListener('mousemove', moveCursor);
        window.addEventListener('mousedown', mouseDown);
        window.addEventListener('mouseup', mouseUp);
        window.addEventListener('mouseover', mouseOver);

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            window.removeEventListener('mousedown', mouseDown);
            window.removeEventListener('mouseup', mouseUp);
            window.removeEventListener('mouseover', mouseOver);
        };
    }, []);

    return (
        <motion.div
            style={{
                translateX: cursorXSpring,
                translateY: cursorYSpring,
                position: 'fixed',
                left: 0,
                top: 0,
                width: '20px',
                height: '20px',
                border: '2px solid #39FF14',
                borderRadius: clicked ? '50%' : '0%', // Square to circle on click
                backgroundColor: hovered ? '#39FF14' : 'transparent',
                pointerEvents: 'none',
                zIndex: 9999,
                mixBlendMode: 'difference', // Gives that inversion/x-ray feel
            }}
            animate={{
                scale: clicked ? 0.8 : (hovered ? 2.5 : 1),
                rotate: clicked ? 45 : 0
            }}
        >
            {/* Crosshair lines */}
            {!hovered && <>
                <div style={{ position: 'absolute', top: '50%', left: '-50%', width: '200%', height: '1px', background: '#39FF14', opacity: 0.5 }} />
                <div style={{ position: 'absolute', left: '50%', top: '-50%', height: '200%', width: '1px', background: '#39FF14', opacity: 0.5 }} />
            </>}
        </motion.div>
    );
}
