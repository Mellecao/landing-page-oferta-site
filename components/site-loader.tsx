"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

interface LoaderLogoCanvasProps {
  complete: boolean;
  onReady: () => void;
  onSpinComplete: () => void;
}

function LoaderLogoCanvas({
  complete,
  onReady,
  onSpinComplete,
}: LoaderLogoCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const spinFinishedRef = useRef(false);
  const completeRef = useRef(complete);
  const onReadyRef = useRef(onReady);
  const onSpinCompleteRef = useRef(onSpinComplete);

  useEffect(() => {
    completeRef.current = complete;
  }, [complete]);

  useEffect(() => {
    onReadyRef.current = onReady;
  }, [onReady]);

  useEffect(() => {
    onSpinCompleteRef.current = onSpinComplete;
  }, [onSpinComplete]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.PerspectiveCamera | null = null;
    let animationFrame = 0;
    let model: THREE.Object3D | null = null;
    let fallbackSymbol: HTMLDivElement | null = null;

    const finishSpin = () => {
      if (!spinFinishedRef.current) {
        spinFinishedRef.current = true;
        onSpinCompleteRef.current();
      }
    };

    try {
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(32, 1, 0.1, 1000);
      camera.position.set(0, 0, window.innerWidth >= 1024 ? 5.8 : 4.8);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(container.clientWidth, container.clientHeight);
      renderer.setClearColor(0x000000, 0);
      container.appendChild(renderer.domElement);

      scene.add(new THREE.AmbientLight(0xffffff, 1.3));
      const keyLight = new THREE.DirectionalLight(0x39fe15, 1.2);
      keyLight.position.set(2, 2, 3);
      scene.add(keyLight);
      const fillLight = new THREE.DirectionalLight(0xffffff, 0.8);
      fillLight.position.set(-2, -1, 2.4);
      scene.add(fillLight);

      const loader = new GLTFLoader();
      loader.load(
        "/models/logo_3d.glb",
        (gltf) => {
          model = gltf.scene;
          const box = new THREE.Box3().setFromObject(model);
          const center = box.getCenter(new THREE.Vector3());
          const size = box.getSize(new THREE.Vector3());
          model.position.sub(center);
          model.rotation.x = -0.16;
          model.rotation.y = Math.PI * 2;

          const biggestSide = Math.max(size.x, size.y, size.z);
          const scale =
            window.innerWidth < 768
              ? 1.95 / biggestSide
              : window.innerWidth >= 1024
                ? 2.25 / biggestSide
                : 2.7 / biggestSide;
          model.scale.setScalar(scale);
          scene?.add(model);

          gsap.fromTo(
            model.rotation,
            { y: Math.PI * 2 },
            {
              y: 0,
              duration: 1.85,
              ease: "power4.out",
              onComplete: finishSpin,
            },
          );

          gsap.fromTo(
            model.position,
            { y: 0.35 },
            {
              y: 0,
              duration: 1.45,
              ease: "power3.out",
            },
          );

          onReadyRef.current();
        },
        undefined,
        () => {
          fallbackSymbol = document.createElement("div");
          fallbackSymbol.innerHTML =
            '<img src="/brand/logo-symbol.svg" alt="BlackElephant" style="width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 0 36px rgba(57,254,21,0.34));" />';
          fallbackSymbol.style.width = "100%";
          fallbackSymbol.style.height = "100%";
          fallbackSymbol.style.animation = "be-loader-spin 1.8s cubic-bezier(.22,1,.36,1) forwards";
          container.appendChild(fallbackSymbol);
          onReadyRef.current();
          window.setTimeout(finishSpin, 1800);
        },
      );

      const resize = () => {
        if (!renderer || !camera) return;
        renderer.setSize(container.clientWidth, container.clientHeight);
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.position.z = window.innerWidth >= 1024 ? 5.8 : 4.8;
        camera.updateProjectionMatrix();
      };

      const animate = () => {
        animationFrame = window.requestAnimationFrame(animate);
        if (model && !completeRef.current) {
          model.rotation.z = Math.sin(performance.now() * 0.0011) * 0.03;
        }
        renderer?.render(scene!, camera!);
      };

      animate();
      window.addEventListener("resize", resize);

      return () => {
        window.cancelAnimationFrame(animationFrame);
        window.removeEventListener("resize", resize);
        renderer?.dispose();
        if (renderer?.domElement && container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
        if (fallbackSymbol && container.contains(fallbackSymbol)) {
          container.removeChild(fallbackSymbol);
        }
      };
    } catch {
      fallbackSymbol = document.createElement("div");
      fallbackSymbol.innerHTML =
        '<img src="/brand/logo-symbol.svg" alt="BlackElephant" style="width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 0 36px rgba(57,254,21,0.34));" />';
      fallbackSymbol.style.width = "100%";
      fallbackSymbol.style.height = "100%";
      fallbackSymbol.style.animation = "be-loader-spin 1.8s cubic-bezier(.22,1,.36,1) forwards";
      container.appendChild(fallbackSymbol);
      onReadyRef.current();
      window.setTimeout(finishSpin, 1800);
      return () => {
        if (fallbackSymbol && container.contains(fallbackSymbol)) {
          container.removeChild(fallbackSymbol);
        }
      };
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-[240px] w-[320px] sm:h-[300px] sm:w-[440px] lg:h-[420px] lg:w-[760px] xl:h-[440px] xl:w-[860px]"
    />
  );
}

interface SiteLoaderProps {
  progress: number;
  complete: boolean;
  onModelReady: () => void;
  onHidden: () => void;
}

export default function SiteLoader({
  progress,
  complete,
  onModelReady,
  onHidden,
}: SiteLoaderProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const onHiddenRef = useRef(onHidden);
  const [spinComplete, setSpinComplete] = useState(false);

  useEffect(() => {
    onHiddenRef.current = onHidden;
  }, [onHidden]);

  useEffect(() => {
    if (!complete || !spinComplete || !overlayRef.current) return;

    const overlay = overlayRef.current;
    const timeline = gsap.timeline({
      onComplete: () => onHiddenRef.current(),
    });

    timeline.to(overlay, {
      opacity: 0,
      duration: 0.55,
      ease: "power2.out",
    });

    return () => {
      timeline.kill();
    };
  }, [complete, spinComplete]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[60] flex min-h-screen items-center justify-center overflow-hidden bg-[#050505]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(57,254,21,0.09),transparent_28%),linear-gradient(180deg,#040404_0%,#080808_100%)]" />
      <div className="absolute inset-0 dot-grid opacity-60" />

      <div className="relative z-10 flex w-full max-w-5xl flex-col items-center px-6">
        <LoaderLogoCanvas
          complete={complete}
          onReady={onModelReady}
          onSpinComplete={() => setSpinComplete(true)}
        />

        <div className="-mt-2 text-center">
          <p className="font-display text-xs uppercase tracking-[0.58em] text-white/42">
            BlackElephant
          </p>
          <p className="mt-3 max-w-md font-mono text-xs leading-6 text-white/58 sm:text-sm">
            Carregando estrutura visual, partículas, modelo 3D e a primeira renderização da página.
          </p>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-20 px-4 pb-8 sm:px-8">
        <div className="mx-auto w-full max-w-5xl">
          <div className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-white/46">
            <span>Loading</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full border border-white/8 bg-white/[0.03]">
            <div
              className="h-full rounded-full bg-[linear-gradient(90deg,rgba(57,254,21,0.45),#39fe15_65%,rgba(245,246,241,0.9))] shadow-[0_0_30px_rgba(57,254,21,0.22)] transition-[width] duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
