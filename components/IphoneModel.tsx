'use client';

import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

type PhoneColor = keyof typeof COLORS;

const COLORS = {
	'natural-titanium': new THREE.Color('#b8b8b8'),
	'space-black': new THREE.Color('#4B4845'),
	'gold-titanium': new THREE.Color('#c4a974'),
	'white-titanium': new THREE.Color('#d4d4d4'),
};

const MATERIAL_COLORS = {
	'natural-titanium': {
		body: '#b8b8b8',
		frame: '#a0a0a0',
		buttons: '#969696',
		cameraBg: '#c8c8c8',
	},
	'space-black': {
		body: '#2a2a2a',
		frame: '#252525',
		buttons: '#151515',
		cameraBg: '#3a3a3a',
	},
	'gold-titanium': {
		body: '#c4a974',
		frame: '#b39964',
		buttons: '#9d8554',
		cameraBg: '#d4b984',
	},
	'white-titanium': {
		body: '#d4d4d4',
		frame: '#bfbfbf',
		buttons: '#ababab',
		cameraBg: '#e4e4e4',
	},
};

const isMeshPhysicalMaterial = (
	material: THREE.Material | THREE.Material[],
): material is THREE.MeshPhysicalMaterial => {
	return (
		!Array.isArray(material) &&
		material instanceof THREE.MeshPhysicalMaterial
	);
};

export const IPhoneModel = ({
	color = 'natural-titanium',
}: {
	color?: PhoneColor;
}) => {
	const { scene } = useGLTF('/models/iphone.glb');
	const ref = useRef<THREE.Group>(null);

	const targetColor = COLORS[color];
	const currentColor = useRef(new THREE.Color(targetColor));

	const bodyMeshes = useRef<THREE.Mesh[]>([]);
	const frameMeshes = useRef<THREE.Mesh[]>([]);
	const buttonMeshes = useRef<THREE.Mesh[]>([]);
	const cameraMeshes = useRef<THREE.Mesh[]>([]);

	const currentFrameColor = useRef(new THREE.Color());
	const currentButtonColor = useRef(new THREE.Color());
	const currentCameraColor = useRef(new THREE.Color());

	useEffect(() => {
		const meshes: THREE.Mesh[] = [];
		const frames: THREE.Mesh[] = [];
		const buttons: THREE.Mesh[] = [];
		const cameras: THREE.Mesh[] = [];

		scene.traverse(child => {
			if (!(child instanceof THREE.Mesh)) return;

			const name = child.name.toLowerCase();

			if (name.includes('screen')) {
				child.material = new THREE.MeshPhysicalMaterial({
					color: '#000000',
					emissive: '#111111',
					roughness: 0.05,
					clearcoat: 1,
					reflectivity: 1,
					metalness: 0,
				});
			} else if (name === 'object_4') {
				const mat = new THREE.MeshPhysicalMaterial({
					color: currentColor.current.clone(),
					metalness: 0.4,
					roughness: 0.6,
					clearcoat: 0,
					reflectivity: 0.3,
					emissive: new THREE.Color(0x000000),
				});
				child.material = mat;
				meshes.push(child);
			} else if (name === 'object_5') {
				const frameColor = MATERIAL_COLORS[color]?.frame || '#a0a0a0';
				currentFrameColor.current.set(frameColor);
				const mat = new THREE.MeshPhysicalMaterial({
					color: currentFrameColor.current.clone(),
					metalness: 0.7,
					roughness: 0.25,
					clearcoat: 0.5,
					reflectivity: 0.4,
				});
				child.material = mat;
				frames.push(child);
			} else if (name === 'object_11') {
				const cameraBgColor = MATERIAL_COLORS[color]?.cameraBg || '#c8c8c8';
				currentCameraColor.current.set(cameraBgColor);
				const mat = new THREE.MeshPhysicalMaterial({
					color: currentCameraColor.current.clone(),
					metalness: 0.5,
					roughness: 0.4,
					clearcoat: 0.3,
				});
				child.material = mat;
				cameras.push(child);
			} else if (
				name === 'object_14' ||
				name === 'object_16' ||
				name === 'object_18' ||
				name === 'object_20' ||
				name === 'object_22'
			) {
				const buttonColor = MATERIAL_COLORS[color]?.buttons || '#969696';
				currentButtonColor.current.set(buttonColor);
				const mat = new THREE.MeshPhysicalMaterial({
					color: currentButtonColor.current.clone(),
					metalness: 0.6,
					roughness: 0.35,
					clearcoat: 0.4,
				});
				child.material = mat;
				buttons.push(child);
			}
		});

		bodyMeshes.current = meshes;
		frameMeshes.current = frames;
		buttonMeshes.current = buttons;
		cameraMeshes.current = cameras;
	}, [scene, color]);

	useEffect(() => {
		const targetFrameColor = new THREE.Color(
			MATERIAL_COLORS[color]?.frame || '#a0a0a0',
		);
		const targetButtonColor = new THREE.Color(
			MATERIAL_COLORS[color]?.buttons || '#969696',
		);
		const targetCameraColor = new THREE.Color(
			MATERIAL_COLORS[color]?.cameraBg || '#c8c8c8',
		);

		currentFrameColor.current = targetFrameColor;
		currentButtonColor.current = targetButtonColor;
		currentCameraColor.current = targetCameraColor;

		frameMeshes.current.forEach(mesh => {
			if (isMeshPhysicalMaterial(mesh.material)) {
				mesh.material.color.copy(targetFrameColor);
			}
		});
		buttonMeshes.current.forEach(mesh => {
			if (isMeshPhysicalMaterial(mesh.material)) {
				mesh.material.color.copy(targetButtonColor);
			}
		});
		cameraMeshes.current.forEach(mesh => {
			if (isMeshPhysicalMaterial(mesh.material)) {
				mesh.material.color.copy(targetCameraColor);
			}
		});
	}, [color]);

	useFrame(state => {
		const t = state.clock.elapsedTime;

		if (ref.current) {
			ref.current.position.y = Math.sin(t * 0.8) * 0.2;
		}

		if (!currentColor.current.equals(targetColor)) {
			currentColor.current.lerp(targetColor, 0.08);

			bodyMeshes.current.forEach(mesh => {
				if (isMeshPhysicalMaterial(mesh.material)) {
					mesh.material.color.copy(currentColor.current);
				}
			});
		}
	});

	return (
		<primitive ref={ref} object={scene} scale={0.8} position={[0, -1, 0]} />
	);
};

useGLTF.preload('/models/iphone.glb');
