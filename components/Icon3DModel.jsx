"use client";
import { useEffect, useRef } from "react";

/**
 * A Font Awesome icon rendered as a solid, lit 3D model with three.js.
 * The glyph outline is extruded with bevelled edges. By default it sways gently
 * from side to side so its face stays readable; `motion="spin"` turns it all the
 * way round instead. It sits still at an angle when the visitor prefers reduced
 * motion. three.js is loaded on demand, so it stays out of the initial bundle.
 */
export default function Icon3DModel({
	icon,
	color = "#60a5fa",
	rimColor = color,
	metalness = 0.35,
	roughness = 0.3,
	emissive = 0.2,
	size = 40,
	motion = "sway",
	swayAngle = 0.5,
	phase = 0,
	spinSeconds = 4,
	reduceMotion = false,
	minWidth = 768,
}) {
	const hostRef = useRef(null);
	// Live three.js objects, so colour changes (e.g. a theme switch) don't rebuild the scene.
	const sceneRef = useRef(null);
	const colorsRef = useRef({ color, rimColor, metalness, roughness, emissive });
	colorsRef.current = { color, rimColor, metalness, roughness, emissive };

	useEffect(() => {
		const host = hostRef.current;
		// Callers hidden on small screens pass minWidth so no WebGL context is spent there.
		if (!host || !window.matchMedia(`(min-width: ${minWidth}px)`).matches)
			return;

		let disposed = false;
		let frame = 0;
		let cleanup = () => {};

		(async () => {
			const THREE = await import("three");
			const { SVGLoader } = await import(
				"three/examples/jsm/loaders/SVGLoader.js"
			);
			if (disposed) return;

			const [width, height, , , pathData] = icon.icon;
			const d = Array.isArray(pathData) ? pathData.join(" ") : pathData;
			const svg = new SVGLoader().parse(
				`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}"><path d="${d}"/></svg>`
			);
			const shapes = svg.paths.flatMap((p) => SVGLoader.createShapes(p));

			const geometry = new THREE.ExtrudeGeometry(shapes, {
				depth: 70,
				bevelEnabled: true,
				bevelThickness: 16,
				bevelSize: 10,
				bevelSegments: 4,
				curveSegments: 10,
			});
			geometry.center();

			const initial = colorsRef.current;
			const material = new THREE.MeshStandardMaterial({
				color: initial.color,
				metalness: initial.metalness,
				roughness: initial.roughness,
				emissive: initial.color,
				emissiveIntensity: initial.emissive,
			});
			const mesh = new THREE.Mesh(geometry, material);
			const scale = 1.75 / Math.max(width, height);
			// SVG's y axis points down; flip it so the icon is upright.
			mesh.scale.set(scale, -scale, scale);

			const pivot = new THREE.Group();
			pivot.add(mesh);
			pivot.rotation.x = -0.12;
			if (reduceMotion) pivot.rotation.y = -0.3;

			const scene = new THREE.Scene();
			scene.add(pivot);
			scene.add(new THREE.AmbientLight(0xffffff, 0.9));
			const key = new THREE.DirectionalLight(0xffffff, 2.4);
			key.position.set(2, 3, 4);
			scene.add(key);
			const rim = new THREE.DirectionalLight(initial.rimColor, 1.8);
			rim.position.set(-3, -1, -2);
			scene.add(rim);

			const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 20);
			camera.position.set(0, 0, 3.2);

			const renderer = new THREE.WebGLRenderer({
				antialias: true,
				alpha: true,
			});
			renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
			renderer.setSize(size, size);
			renderer.outputColorSpace = THREE.SRGBColorSpace;
			renderer.domElement.style.display = "block";
			host.appendChild(renderer.domElement);

			const clock = new THREE.Clock();
			const draw = () => {
				if (!reduceMotion) {
					const t = clock.getElapsedTime();
					pivot.rotation.y =
						motion === "spin"
							? (t * Math.PI * 2) / spinSeconds + phase
							: Math.sin((t * Math.PI * 2) / spinSeconds + phase) *
							  swayAngle;
					frame = requestAnimationFrame(draw);
				}
				renderer.render(scene, camera);
			};
			draw();
			sceneRef.current = { material, rim, render: () => renderer.render(scene, camera) };

			cleanup = () => {
				sceneRef.current = null;
				cancelAnimationFrame(frame);
				geometry.dispose();
				material.dispose();
				renderer.dispose();
				renderer.domElement.remove();
			};
		})();

		return () => {
			disposed = true;
			cleanup();
		};
	}, [icon, size, spinSeconds, reduceMotion, minWidth, motion, swayAngle, phase]);

	useEffect(() => {
		const live = sceneRef.current;
		if (!live) return;
		live.material.color.set(color);
		live.material.metalness = metalness;
		live.material.roughness = roughness;
		live.material.emissive.set(color);
		live.material.emissiveIntensity = emissive;
		live.rim.color.set(rimColor);
		live.render();
	}, [color, rimColor, metalness, roughness, emissive]);

	return (
		<span
			ref={hostRef}
			aria-hidden="true"
			className="relative z-10 flex items-center justify-center"
			style={{ width: size, height: size }}
		/>
	);
}
