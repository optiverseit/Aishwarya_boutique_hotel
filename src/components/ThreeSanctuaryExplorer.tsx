import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as THREE from 'three';
import { hotelImages } from '../assets/images';

interface FloorLevel {
  id: string;
  floorLabel: string;
  title: string;
  wingNote: string;
  highlights: string[];
  accentHex: number;
  targetRoute: string;
  ctaLabel: string;
}

const SANCTUARY_LEVELS: FloorLevel[] = [
  {
    id: 'rooftop',
    floorLabel: 'Level 06',
    title: 'Skyline Terrace & Sacred Horizon',
    wingNote: 'Twilight tea lounge overlooking Pashupatinath & Himalayan foothills',
    highlights: [
      'Evening Brass Lantern Lounge',
      'Sunrise Tea & Meditation Deck',
      'Panoramic Bagmati & Valley Glimpses',
    ],
    accentHex: 0xf2dfb0,
    targetRoute: '/dining/international-terrace-lounge',
    ctaLabel: 'Open Terrace Dining Page',
  },
  {
    id: 'royal',
    floorLabel: 'Level 05',
    title: 'Aishwarya Royal Corner Suites',
    wingNote: '6 Signature Corner Suites • Acoustic Double Glazing',
    highlights: [
      '540 sq ft King Parlor & Living Area',
      'Royal Maroon Velvet & Carved Teak Interiors',
      'Priority Direct Concierge Care',
    ],
    accentHex: 0xc89b45,
    targetRoute: '/rooms/aishwarya-royal-corner-suite',
    ctaLabel: 'Open Royal Suite Page',
  },
  {
    id: 'family',
    floorLabel: 'Level 04',
    title: 'Pashupati Family Sanctuary Wing',
    wingNote: '8 Quiet Courtyard Family Suites • Elevator Access',
    highlights: [
      '420 sq ft Dual Queen Layout',
      'Calm Wing Away from Main Street',
      'Sattvic Dining & Early Darshan Support',
    ],
    accentHex: 0xdfba6e,
    targetRoute: '/rooms/pashupati-family-sanctuary',
    ctaLabel: 'Open Family Suite Page',
  },
  {
    id: 'executive',
    floorLabel: 'Levels 02–03',
    title: 'Deluxe Queen & Executive Twin Floors',
    wingNote: '28 Boutique Guestrooms • Transit & Corporate Friendly',
    highlights: [
      '16 Deluxe Heritage Queens + 12 Executive Twins',
      'Ergonomic Workspaces & Blackout Drapes',
      '5-Min Drive to TIA Airport',
    ],
    accentHex: 0xd4af37,
    targetRoute: '/rooms/deluxe-heritage-queen',
    ctaLabel: 'Open Deluxe Room Page',
  },
  {
    id: 'lobby',
    floorLabel: 'Ground Level',
    title: 'Newari Brick-Arch Lobby & Kitchen',
    wingNote: '24/7 Reception • Multi-Cuisine Nepali, Indian & Global Dining',
    highlights: [
      'Handcrafted Terracotta Brick Arch Reception',
      'Aishwarya Multi-Cuisine Dining Room',
      '24-Hour Airport Transit & Concierge Desk',
    ],
    accentHex: 0xa41e24,
    targetRoute: '/dining/nepali-newari-heritage',
    ctaLabel: 'Explore Kitchen & Lobby Page',
  },
];

export const ThreeSanctuaryExplorer: React.FC = () => {
  const navigate = useNavigate();
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(1);
  const activeIndexRef = useRef<number>(1);
  const autoRotateRef = useRef<boolean>(true);
  const [webglReady, setWebglReady] = useState<boolean>(true);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let animId = 0;
    let renderer: THREE.WebGLRenderer | null = null;

    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        40,
        container.clientWidth / Math.max(container.clientHeight, 1),
        0.1,
        100
      );
      camera.position.set(6.5, 4.6, 8.2);
      camera.lookAt(0, 1.3, 0);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(container.clientWidth, container.clientHeight);
      renderer.setClearColor(0x000000, 0);
      container.appendChild(renderer.domElement);

      const ambient = new THREE.AmbientLight(0xfff1d6, 0.8);
      scene.add(ambient);

      const warmSpot = new THREE.DirectionalLight(0xf5d79b, 1.65);
      warmSpot.position.set(6, 10, 7);
      scene.add(warmSpot);

      const maroonRim = new THREE.PointLight(0xa41e24, 2, 20);
      maroonRim.position.set(-5, 3, -4);
      scene.add(maroonRim);

      const buildingGroup = new THREE.Group();
      scene.add(buildingGroup);

      const baseGeo = new THREE.BoxGeometry(4.4, 0.28, 3.2);
      const baseMat = new THREE.MeshStandardMaterial({
        color: 0x2e0b13,
        roughness: 0.7,
        metalness: 0.2,
      });
      const baseMesh = new THREE.Mesh(baseGeo, baseMat);
      baseMesh.position.y = -0.2;
      buildingGroup.add(baseMesh);

      const ringGeo = new THREE.RingGeometry(2.9, 2.96, 64);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xc89b45,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.5,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = Math.PI / 2;
      ringMesh.position.y = -0.05;
      buildingGroup.add(ringMesh);

      const levelHeights = [0.35, 0.72, 0.72, 1.15, 0.92];
      const levelYPositions = [3.65, 2.95, 2.15, 1.15, 0.15];
      const tierMeshes: THREE.Mesh[] = [];
      const tierWireframes: THREE.LineSegments[] = [];

      SANCTUARY_LEVELS.forEach((_lvl, idx) => {
        const w = idx === 0 ? 3.1 : idx === 4 ? 3.7 : 3.45;
        const d = idx === 0 ? 2.1 : idx === 4 ? 2.55 : 2.35;
        const h = levelHeights[idx];

        const geo = new THREE.BoxGeometry(w, h, d);
        const isGround = idx === 4;
        const mat = new THREE.MeshStandardMaterial({
          color: isGround ? 0x7a2a24 : idx === 0 ? 0x46111c : 0xf5ece0,
          roughness: 0.35,
          metalness: 0.18,
          transparent: true,
          opacity: 0.92,
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.y = levelYPositions[idx];
        buildingGroup.add(mesh);
        tierMeshes.push(mesh);

        const edges = new THREE.EdgesGeometry(geo);
        const lineMat = new THREE.LineBasicMaterial({
          color: 0xdfba6e,
          transparent: true,
          opacity: 0.45,
        });
        const wire = new THREE.LineSegments(edges, lineMat);
        mesh.add(wire);
        tierWireframes.push(wire);

        if (idx > 0 && idx < 4) {
          for (let side = -1; side <= 1; side += 2) {
            const winGeo = new THREE.BoxGeometry(w * 0.78, h * 0.42, 0.04);
            const winMat = new THREE.MeshBasicMaterial({
              color: 0xf7d894,
              transparent: true,
              opacity: 0.58,
            });
            const win = new THREE.Mesh(winGeo, winMat);
            win.position.set(0, 0, (d / 2 + 0.01) * side);
            mesh.add(win);
          }
        }
      });

      const archGeo = new THREE.BoxGeometry(1.1, 0.65, 0.25);
      const archMat = new THREE.MeshStandardMaterial({
        color: 0xc89b45,
        emissive: 0x6b4510,
        emissiveIntensity: 0.55,
      });
      const archPortal = new THREE.Mesh(archGeo, archMat);
      archPortal.position.set(0, 0.05, 1.32);
      buildingGroup.add(archPortal);

      let isDragging = false;
      let prevX = 0;
      let targetRotY = -0.55;
      const targetRotX = 0.08;

      const onPointerDown = (e: PointerEvent) => {
        isDragging = true;
        prevX = e.clientX;
        autoRotateRef.current = false;
      };
      const onPointerMove = (e: PointerEvent) => {
        if (!isDragging) return;
        const dx = e.clientX - prevX;
        prevX = e.clientX;
        targetRotY += dx * 0.01;
      };
      const onPointerUp = () => {
        isDragging = false;
      };

      const dom = renderer.domElement;
      dom.addEventListener('pointerdown', onPointerDown);
      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', onPointerUp);

      const onResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth;
        const h = Math.max(container.clientHeight, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', onResize);

      const clock = new THREE.Clock();
      const animate = () => {
        const t = clock.getElapsedTime();
        if (autoRotateRef.current) {
          targetRotY += 0.0042;
        }
        buildingGroup.rotation.y += (targetRotY - buildingGroup.rotation.y) * 0.08;
        buildingGroup.rotation.x += (targetRotX - buildingGroup.rotation.x) * 0.08;
        buildingGroup.position.y = Math.sin(t * 1.1) * 0.05 - 1.3;

        tierMeshes.forEach((mesh, idx) => {
          const isSelected = idx === activeIndexRef.current;
          const targetScale = isSelected ? 1.055 : 0.985;
          mesh.scale.x += (targetScale - mesh.scale.x) * 0.1;
          mesh.scale.z += (targetScale - mesh.scale.z) * 0.1;

          const mat = mesh.material as THREE.MeshStandardMaterial;
          mat.emissive.setHex(isSelected ? SANCTUARY_LEVELS[idx].accentHex : 0x000000);
          mat.emissiveIntensity += ((isSelected ? 0.32 : 0) - mat.emissiveIntensity) * 0.1;

          const wireMat = tierWireframes[idx].material as THREE.LineBasicMaterial;
          wireMat.opacity = isSelected ? 0.95 : 0.28;
        });

        renderer?.render(scene, camera);
        animId = requestAnimationFrame(animate);
      };
      animate();

      return () => {
        cancelAnimationFrame(animId);
        dom.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        window.removeEventListener('resize', onResize);
        if (renderer) {
          renderer.dispose();
          if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        }
      };
    } catch {
      setWebglReady(false);
      return undefined;
    }
  }, []);

  const currentLevel = SANCTUARY_LEVELS[activeIndex];

  return (
    <section
      id="architecture-3d"
      className="relative py-20 lg:py-24 px-5 sm:px-8 lg:px-10 overflow-hidden bg-gradient-to-b from-[#2A0910] via-[#3A0D16] to-[#24090F] text-[#FCF8F2]"
    >
      <div className="absolute inset-0 bg-architectural-grid opacity-55 pointer-events-none" />
      <div className="max-w-[1160px] mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-editorial font-bold text-[#FCF8F2]">
              Six Stories of{' '}
              <span className="gold-shimmer-text">Calm Architecture</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#EADBC8]/80 max-w-md">
            Rotate our Pingalasthan boutique tower in 3D and click any floor to open its dedicated suite or dining page.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 relative rounded-3xl glass-maroon p-4 sm:p-6 overflow-hidden">
            {webglReady ? (
              <div
                ref={mountRef}
                className="w-full h-[350px] sm:h-[420px] cursor-grab active:cursor-grabbing touch-pan-y"
                aria-label="Interactive 3D architectural model of Aishwarya Boutique Hotel"
              />
            ) : (
              <div className="w-full h-[350px] sm:h-[420px] rounded-2xl overflow-hidden">
                <img
                  src={hotelImages.heroExterior}
                  alt="Aishwarya Boutique Hotel exterior"
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="mt-4 flex flex-wrap gap-2 justify-center">
              {SANCTUARY_LEVELS.map((lvl, index) => (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                    activeIndex === index
                      ? 'gold-gradient-btn'
                      : 'bg-white/8 border border-[#DFBA6E]/30 text-[#EADBC8] hover:border-[#DFBA6E]'
                  }`}
                >
                  {lvl.floorLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl glass-maroon p-6 sm:p-8">
              <div className="mb-3">
                <span className="px-3 py-1 rounded-full bg-[#C89B45]/20 border border-[#DFBA6E]/45 text-[#F2DFB0] text-xs uppercase tracking-[0.18em]">
                  {currentLevel.floorLabel}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-editorial font-semibold text-[#FCF8F2] mb-2">
                {currentLevel.title}
              </h3>
              <p className="text-sm text-[#DFBA6E] mb-5">{currentLevel.wingNote}</p>

              <ul className="space-y-2.5 mb-7">
                {currentLevel.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-[#FCF8F2]/90 bg-black/25 rounded-xl p-3 border border-white/10"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#DFBA6E] mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate(currentLevel.targetRoute)}
                  className="gold-gradient-btn px-5 py-3 rounded-xl text-sm font-semibold cursor-pointer"
                >
                  {currentLevel.ctaLabel} →
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % SANCTUARY_LEVELS.length)
                  }
                  className="px-4 py-3 rounded-xl text-sm border border-[#DFBA6E]/40 text-[#FCF8F2] hover:bg-white/10 transition cursor-pointer"
                >
                  Next Level
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
