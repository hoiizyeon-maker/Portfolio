import React from 'react';

export default function UIOverlay() {
    return (
        <div className="full-screen absolute-center" style={{ pointerEvents: 'none', zIndex: 10 }}>
            {/* Heavy Title Layer */}
            <div className="absolute-center" style={{ width: '100%', textAlign: 'center' }}>
                <h1
                    className="glitch-text"
                    data-text="SYSTEM_OVERRIDE"
                    style={{
                        fontSize: 'clamp(3rem, 10vw, 8rem)',
                        lineHeight: '0.9',
                        letterSpacing: '-0.05em',
                        color: 'transparent',
                        WebkitTextStroke: '2px rgba(255,255,255,0.8)',
                        position: 'relative',
                        display: 'inline-block'
                    }}
                >
                    SYSTEM_OVERRIDE
                </h1>
                <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'center', gap: '2rem' }}>
                    <h2 style={{ fontSize: '1.2rem', color: '#39FF14', background: 'rgba(0,0,0,0.8)', padding: '0.2rem 0.5rem' }}>
                        VFX / ARTIST
                    </h2>
                </div>
            </div>

            {/* Decorative Corners / HUD Elements */}
            <div style={{ position: 'absolute', top: '2rem', left: '2rem', fontFamily: 'monospace', fontSize: '0.8rem', color: '#00FFFF' }}>
                <span>SYS.STATUS: CRITICAL</span><br />
                <span>MEM: 64TB // OVERFLOW</span>
            </div>

            <div style={{ position: 'absolute', bottom: '2rem', right: '2rem', fontFamily: 'monospace', fontSize: '0.8rem', color: '#F700FF', textAlign: 'right' }}>
                <span>COORD: [NULL, NULL]</span><br />
                <span>INITIATE PROTOCOL -></span>
                {/* Interactive elements should have pointerEvents: 'auto' */}
                <button
                    style={{
                        pointerEvents: 'auto',
                        background: 'transparent',
                        border: '1px solid #39FF14',
                        color: '#39FF14',
                        padding: '10px 20px',
                        marginTop: '10px',
                        fontFamily: 'inherit',
                        cursor: 'none', // We will add custom cursor later
                        textTransform: 'uppercase'
                    }}
                    onMouseEnter={(e) => {
                        e.target.style.background = '#39FF14';
                        e.target.style.color = '#000000';
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.background = 'transparent';
                        e.target.style.color = '#39FF14';
                    }}
                >
                    ENTER THE VOID
                </button>
            </div>
        </div>
    );
}
