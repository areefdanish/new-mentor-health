import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const railsData = [
  { id: 1, title: 'INSURANCE RAIL', link: '/rail-insurance' },
  { id: 2, title: 'WALLET BASED POOL', link: '/rail-wallet-pool' },
  { id: 3, title: 'REIMBURSEMENT RAIL', link: '/rail-reimbursement' },
  { id: 4, title: 'ZERO BUDGET ACCESS', link: '/rail-zero-budget' },
  { id: 5, title: 'HEALTH CREDIT', link: '/rail-health-credit' },
  { id: 6, title: 'WELLNESS AND PREVENTION', link: '/rail-wellness' },
];

const SixRailsSection = () => {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const rightListRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const rightList = rightListRef.current;
    if (!section || !stage || !canvas) return;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0, 3.2, 11.5);
    camera.lookAt(0, 0, 0);

    // Lights
    scene.add(new THREE.AmbientLight('#3a4275', 2.2));

    const whiteLight = new THREE.DirectionalLight('#ffffff', 3);
    whiteLight.position.set(2, 6, 5);
    scene.add(whiteLight);

    const blueLight1 = new THREE.PointLight('#0048ff', 90, 25);
    blueLight1.position.set(6, 2, 4);
    scene.add(blueLight1);

    const blueLight2 = new THREE.PointLight('#0048ff', 70, 25);
    blueLight2.position.set(-6, -3, -4);
    scene.add(blueLight2);

    const mainGroup = new THREE.Group();
    mainGroup.position.set(0.5, 0, 0);
    scene.add(mainGroup);

    // Center Silver Logo
    const logoPath =
      'M 271.871094 791.601562 C 270.59375 790.300781 269.160156 789.296875 267.585938 788.550781 C 267.585938 788.59375 267.589844 788.636719 267.589844 788.675781 C 267.589844 790.324219 267.03125 791.84375 266.085938 793.046875 C 265.242188 794.125 265.335938 795.660156 266.285156 796.640625 C 267.859375 798.269531 268.675781 800.277344 268.675781 802.609375 C 268.675781 804.941406 267.859375 806.945312 266.285156 808.625 C 264.714844 810.253906 262.820312 811.066406 260.488281 811.066406 C 258.15625 811.066406 256.203125 810.253906 254.632812 808.625 C 253.058594 806.945312 252.300781 804.941406 252.300781 802.609375 C 252.300781 800.277344 253.058594 798.269531 254.632812 796.640625 L 254.65625 796.613281 C 255.613281 795.636719 255.707031 794.101562 254.867188 793.023438 C 253.9375 791.824219 253.382812 790.316406 253.382812 788.675781 C 253.382812 788.636719 253.386719 788.59375 253.386719 788.550781 C 251.816406 789.296875 250.378906 790.300781 249.097656 791.601562 C 246.117188 794.585938 244.65625 798.269531 244.65625 802.609375 C 244.65625 806.996094 246.117188 810.683594 249.097656 813.667969 C 252.082031 816.652344 255.878906 818.167969 260.488281 818.167969 C 265.09375 818.167969 268.886719 816.652344 271.871094 813.667969 C 274.851562 810.683594 276.320312 806.996094 276.320312 802.609375 C 276.320312 798.269531 274.851562 794.585938 271.871094 791.601562';
    const points = logoPath.trim().split(/\s+/);
    const shape = new THREE.Shape();
    let idx = 0;

    while (idx < points.length) {
      const cmd = points[idx++];
      if (cmd === 'M') {
        shape.moveTo((Number(points[idx]) - 260.488) / 15.8, (802.609 - Number(points[idx + 1])) / 15.8);
        idx += 2;
      } else if (cmd === 'L') {
        shape.lineTo((Number(points[idx]) - 260.488) / 15.8, (802.609 - Number(points[idx + 1])) / 15.8);
        idx += 2;
      } else if (cmd === 'C') {
        shape.bezierCurveTo(
          (Number(points[idx]) - 260.488) / 15.8,
          (802.609 - Number(points[idx + 1])) / 15.8,
          (Number(points[idx + 2]) - 260.488) / 15.8,
          (802.609 - Number(points[idx + 3])) / 15.8,
          (Number(points[idx + 4]) - 260.488) / 15.8,
          (802.609 - Number(points[idx + 5])) / 15.8
        );
        idx += 6;
      }
    }

    const logoGeometry = new THREE.ExtrudeGeometry(shape, {
      depth: 0.3,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.04,
      bevelSegments: 4,
    });
    logoGeometry.translate(0, 0, -0.15);

    const silverColor = new THREE.MeshStandardMaterial({
      color: '#e6e8f2',
      metalness: 0.8,
      roughness: 0.25,
    });

    const logoGroup = new THREE.Group();
    logoGroup.add(new THREE.Mesh(logoGeometry, silverColor));

    const ballGeometry = new THREE.SphereGeometry(0.35, 32, 32);
    const ballColor = new THREE.MeshStandardMaterial({
      color: '#2b65ff',
      emissive: '#0048ff',
      emissiveIntensity: 0.8,
      roughness: 0.3,
    });
    const blueBall = new THREE.Mesh(ballGeometry, ballColor);
    blueBall.position.set(0, 0.98, 0);
    logoGroup.add(blueBall);

    const ballLight = new THREE.PointLight('#2a68ff', 15, 8);
    ballLight.position.set(0, 0.98, 0);
    logoGroup.add(ballLight);

    mainGroup.add(logoGroup);

    // Six Rings
    const ringsList = [];
    const startAngles = [
      [1.18, 0.2],
      [-0.72, 0.55],
      [0.44, -1.02],
      [-1.35, -0.32],
      [0.9, 1.15],
      [-0.28, -1.42],
    ];

    const stackHeights = [2.55, 1.72, 0.9, -0.9, -1.72, -2.55];
    const finalSmallSize = 1.92;

    const boltColor = new THREE.MeshStandardMaterial({
      color: '#cfd1de',
      metalness: 0.9,
      roughness: 0.2,
    });

    const blueLineColor = new THREE.MeshBasicMaterial({ color: '#2a68ff' });

    for (let i = 0; i < 6; i++) {
      const bigStartSize = 1.62 + i * 0.3;
      const thick = 0.065 + i * 0.004;

      const tiltBox = new THREE.Group();
      const spinBox = new THREE.Group();

      const ringColor = new THREE.MeshStandardMaterial({
        color: '#2c324d',
        emissive: '#0048ff',
        emissiveIntensity: 0,
        metalness: 0.85,
        roughness: 0.3,
      });

      const ringShape = new THREE.TorusGeometry(bigStartSize, thick, 16, 100);
      spinBox.add(new THREE.Mesh(ringShape, ringColor));

      const totalTeeth = 96 + i * 10;
      for (let t = 0; t < totalTeeth; t++) {
        const angle = (t / totalTeeth) * Math.PI * 2;
        const isBig = t % 6 === 0;
        const length = isBig ? 0.08 : 0.04;
        const toothShape = new THREE.BoxGeometry(length, isBig ? 0.025 : 0.012, thick * 1.4);
        const tooth = new THREE.Mesh(toothShape, ringColor);

        tooth.position.x = Math.cos(angle) * (bigStartSize + thick * 0.8 + length / 2);
        tooth.position.y = Math.sin(angle) * (bigStartSize + thick * 0.8 + length / 2);
        tooth.rotation.z = angle;
        spinBox.add(tooth);
      }

      const totalBolts = 14 + i * 2;
      for (let b = 0; b < totalBolts; b++) {
        const angle = (b / totalBolts) * Math.PI * 2;
        const boltShape = new THREE.CylinderGeometry(0.015, 0.015, 0.02, 8);
        boltShape.rotateX(Math.PI / 2);
        const bolt = new THREE.Mesh(boltShape, boltColor);

        bolt.position.x = Math.cos(angle) * bigStartSize;
        bolt.position.y = Math.sin(angle) * bigStartSize;
        bolt.position.z = thick + 0.005;
        spinBox.add(bolt);
      }

      const lineShape = new THREE.TorusGeometry(bigStartSize, 0.009, 8, 60, Math.PI * 0.85);
      const blueLine = new THREE.Mesh(lineShape, blueLineColor);
      blueLine.position.z = thick + 0.004;
      spinBox.add(blueLine);

      tiltBox.add(spinBox);
      mainGroup.add(tiltBox);

      ringsList.push({
        tiltBox,
        spinBox,
        colorMaterial: ringColor,
        speed: (i % 2 === 0 ? 1 : -1) * (0.1 + (6 - i) * 0.03),
        angleX: startAngles[i][0],
        angleY: startAngles[i][1],
        finalY: stackHeights[i],
        targetScale: finalSmallSize / bigStartSize,
      });
    }

    let openProgress = 0;
    let activeCardIndex = -1;
    const cardList = section.querySelectorAll('.rail-card');

    function onResize() {
      const isMobile = window.innerWidth < 900;
      const w = isMobile ? stage.clientWidth : window.innerWidth;
      const h = isMobile ? stage.clientHeight : window.innerHeight;

      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);

      if (isMobile) {
        // Mobile par rings ko stage ke upar wale hissay mein rakhein taake neeche pills saaf dikhein
        mainGroup.position.set(0, 1.35, 0);
      } else {
        mainGroup.position.set(0.5, -0.1, 0);
      }
    }
    onResize();
    window.addEventListener('resize', onResize);

    // Desktop par poora section pin hoga, Mobile par text ke baad sirf 3D stage pin hogi
    let scrollPin = null;
    const timer = setTimeout(() => {
      const isMobile = window.innerWidth < 900;

      scrollPin = ScrollTrigger.create({
        trigger: isMobile ? stage : section,
        start: 'top top',
        end: isMobile ? '+=2600' : '+=3400',
        pin: true,
        pinSpacing: true,
        scrub: 0.6,
        refreshPriority: -1,
        onUpdate: (self) => {
          const scrollPercent = self.progress;

          if (scrollPercent < 0.25) {
            openProgress = scrollPercent / 0.25;
            activeCardIndex = -1;
          } else {
            openProgress = 1;
            const stepPercent = (scrollPercent - 0.25) / 0.75;
            activeCardIndex = Math.floor(stepPercent * 6);
            if (activeCardIndex > 5) activeCardIndex = 5;
          }

          if (rightList) {
            let labelOpacity = (openProgress - 0.5) * 2;
            if (labelOpacity < 0) labelOpacity = 0;
            if (labelOpacity > 1) labelOpacity = 1;
            rightList.style.opacity = labelOpacity;
          }

          // Mobile par pills ek-ek karke (one by one) reveal hongi
          for (let c = 0; c < cardList.length; c++) {
            if (c === activeCardIndex) {
              cardList[c].classList.add('active');
            } else {
              cardList[c].classList.remove('active');
            }

            if (window.innerWidth < 900) {
              if (activeCardIndex >= c) {
                cardList[c].classList.add('mobile-revealed');
              } else {
                cardList[c].classList.remove('mobile-revealed');
              }
            }
          }
        },
      });
      ScrollTrigger.refresh();
    }, 150);

    let mouseX = 0;
    let mouseY = 0;
    function onMouseMove(e) {
      mouseX = e.clientX / window.innerWidth - 0.5;
      mouseY = e.clientY / window.innerHeight - 0.5;
    }
    window.addEventListener('mousemove', onMouseMove);

    let time = 0;
    let frameId;

    function animate() {
      time += 0.015;

      const isMobile = window.innerWidth < 900;
      const startZ = isMobile ? 16.5 : 11.2;
      const endZ = isMobile ? 21.5 : 14.5;
      const startY = isMobile ? 2.6 : 2.8;
      const endY = isMobile ? 3.8 : 4.3;

      camera.position.z = startZ + (endZ - startZ) * openProgress;
      camera.position.y = startY + (endY - startY) * openProgress;
      camera.lookAt(0, isMobile ? 0.35 : 0, 0);

      for (let i = 0; i < ringsList.length; i++) {
        const ring = ringsList[i];
        ring.spinBox.rotation.z += ring.speed * 0.01;

        const ringStart = i * 0.08;
        let myStep = (openProgress - ringStart) / 0.15;
        if (myStep < 0) myStep = 0;
        if (myStep > 1) myStep = 1;

        const normalX = ring.angleX + Math.sin(time * 0.3 + i) * 0.6;
        const normalY = ring.angleY + time * 0.08 * (i % 2 === 0 ? 1 : -1);

        const flatX = 1.57;
        const flatY = 0;

        ring.tiltBox.rotation.x = normalX + (flatX - normalX) * myStep;
        ring.tiltBox.rotation.y = normalY + (flatY - normalY) * myStep;
        ring.tiltBox.position.y = ring.finalY * myStep;

        const currentScale = 1 + (ring.targetScale - 1) * myStep;
        ring.tiltBox.scale.set(currentScale, currentScale, currentScale);

        if (activeCardIndex === i) {
          ring.colorMaterial.emissiveIntensity = 1.8;
          ring.colorMaterial.color.set('#3b82f6');
        } else {
          ring.colorMaterial.emissiveIntensity = 0;
          ring.colorMaterial.color.set('#2c324d');
        }
      }

      logoGroup.rotation.y = Math.sin(time * 0.6) * 0.35;
      mainGroup.rotation.y += (mouseX * 0.28 - mainGroup.rotation.y) * 0.06;
      mainGroup.rotation.x += (mouseY * 0.18 - mainGroup.rotation.x) * 0.06;

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frameId);
      if (scrollPin) scrollPin.kill();
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, []);

  return (
    <section className="rails-section" id="railsPin" ref={sectionRef}>
      {/* Desktop par poora section grid banega; Mobile par pehle text upar aayega, phir neeche stage pin hogi */}
      <div className="rails-left rails-text-block">
        <p className="small-text">THE SIX RAILS</p>
        <h2>
          One<br />
          Infrastructure. Six<br />
          Strategic Rails.
        </h2>
        <p className="rails-desc">
          Each rail solves a specific problem. Together, they give you complete control over healthcare.
        </p>
        <p className="rails-bold-text">
          Right now rails feel like features. We turn them into decision tools.
        </p>

        <div className="center-box">
          <span className="small-text">CENTRAL</span>
          <h3>AI Powered<br />Governance Engine</h3>
          <p>Controls every transaction, every rule, every outcome.</p>
        </div>
      </div>

      {/* Stage: Desktop par full screen layer, Mobile par text ke neeche pinned box */}
      <div className="rails-stage" ref={stageRef}>
        <canvas ref={canvasRef} className="rails-canvas" />

        <div className="rails-stage-inner">
          <div className="rails-middle"></div>

          <div className="rails-right" ref={rightListRef} style={{ opacity: 0 }}>
            {railsData.map((item) => (
              <a className="rail-card" key={item.id} href={item.link}>
                <div className="line"></div>
                <div className="card-box">
                  <p>{item.title}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SixRailsSection;
