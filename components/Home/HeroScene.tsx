'use client';

import { Environment, OrbitControls } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { Suspense, useMemo, useState } from 'react';
import { IPhoneModel } from '../IphoneModel';
import HeroSceneErrorBoundary from './HeroSceneErrorBoundary';

const colorOptions = [
	{ key: 'natural-titanium', label: 'Natural', color: '#b8b8b8' },
	{ key: 'space-black', label: 'Space Black', color: '#2a2a2a' },
	{ key: 'gold-titanium', label: 'Gold', color: '#c4a974' },
	{ key: 'white-titanium', label: 'White', color: '#d4d4d4' },
] as const;

const HeroSceneFallback = () => (
	<div className='flex h-full min-h-[360px] w-full items-center justify-center'>
		<div className='rounded-[2rem] border border-white/20 bg-white/10 px-10 py-16 text-center backdrop-blur-md'>
			<div className='mx-auto h-40 w-24 rounded-[2rem] border border-white/30 bg-gradient-to-b from-white/40 to-white/10 shadow-2xl' />
			<p className='mt-6 text-sm font-medium text-foreground/70'>
				3D-модель временно недоступна
			</p>
		</div>
	</div>
);

const HeroScene = () => {
	const [color, setColor] = useState<(typeof colorOptions)[number]['key']>(
		'natural-titanium',
	);
	const [sceneKey, setSceneKey] = useState(0);
	const dpr = useMemo(() => [1, 1.5] as [number, number], []);

	const handleColorChange = (newColor: (typeof colorOptions)[number]['key']) => {
		setColor(newColor);
	};

	return (
		<div className='relative w-full h-full'>
			<div
				className='absolute inset-0'
				style={{ height: '150%', width: '200%', top: '-10%', left: '-50%' }}
			>
				<HeroSceneErrorBoundary fallback={<HeroSceneFallback />}>
					<Canvas
						key={sceneKey}
						camera={{
							position: [0, 0, 3],
							fov: 80,
							near: 0.1,
							far: 100,
						}}
						dpr={dpr}
						gl={{
							antialias: true,
							alpha: true,
							powerPreference: 'high-performance',
							preserveDrawingBuffer: false,
						}}
						onCreated={({ gl }) => {
							const canvas = gl.domElement;
							canvas.addEventListener(
								'webglcontextlost',
								event => {
									event.preventDefault();
									setSceneKey(prev => prev + 1);
								},
								{ once: true },
							);
						}}
						style={{ height: '100%', width: '100%' }}
					>
						<Suspense fallback={null}>
							<ambientLight intensity={0.4} />
							<spotLight position={[5, 5, 5]} intensity={2} />

							<Environment preset='city' />

							<OrbitControls
								enableZoom={false}
								enablePan={false}
								enableRotate={true}
								minPolarAngle={Math.PI / 12}
								maxPolarAngle={Math.PI - Math.PI / 12}
								autoRotate={true}
								autoRotateSpeed={2}
								target={[0, 0, 0]}
							/>

							<IPhoneModel color={color} />
						</Suspense>
					</Canvas>
				</HeroSceneErrorBoundary>
			</div>

			<div className='absolute z-10 bottom-4 left-0 right-0 flex flex-col items-center'>
				<div className='flex gap-4 bg-black/20 backdrop-blur-sm p-3 rounded-full'>
					{colorOptions.map(c => (
						<button
							key={c.key}
							onClick={() => handleColorChange(c.key)}
							title={c.label}
							className={`w-8 h-8 rounded-full border-2 transition-all duration-200 cursor-pointer shadow-lg ${
								color === c.key
									? 'border-white scale-110'
									: 'border-white/40 hover:scale-110'
							}`}
							style={{
								background: c.color,
								boxShadow:
									color === c.key
										? '0 0 12px rgba(255,255,255,0.6)'
										: '0 2px 8px rgba(0,0,0,0.2)',
							}}
						/>
					))}
				</div>
			</div>
		</div>
	);
};

export default HeroScene;
