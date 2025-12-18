import React from 'react';
import { EffectComposer, Bloom, Glitch, Noise, Scanline, ChromaticAberration } from '@react-three/postprocessing';
import { GlitchMode, BlendFunction } from 'postprocessing';
import * as THREE from 'three';

export default function ThreeEffects() {
    return (
        <EffectComposer disableNormalPass>
            <Bloom
                luminanceThreshold={0.2}
                luminanceSmoothing={0.9}
                height={300}
                intensity={1.5}
            />
            <Glitch
                delay={[1.5, 3.5]} // min and max delay between glitches
                duration={[0.6, 1.0]} // min and max duration of a glitch
                strength={[0.3, 1.0]} // min and max strength
                mode={GlitchMode.SPORADIC} // sporadic, constant or manual
                active // turn on/off the effect (switches between "mode" prop and GlitchMode.DISABLED)
                ratio={0.85} // Threshold for strong glitches, 0 - no weak glitches, 1 - no strong glitches.
            />
            <Noise opacity={0.15} blendFunction={BlendFunction.OVERLAY} />
            <Scanline density={1.5} opacity={0.2} />
            <ChromaticAberration
                offset={[0.002, 0.002]} // RGB shift
                radialModulation={false}
                modulationOffset={0}
            />
        </EffectComposer>
    );
}
