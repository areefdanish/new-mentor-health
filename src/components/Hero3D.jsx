import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Hero3D() {
  const myCanvas = useRef(null);

  useEffect(() => {
    const canvas = myCanvas.current;
    if (!canvas) return;

    // 1. Setup renderer, scene and camera
    const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor('#050508');

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(-2.5, 1, 12.5);
    camera.lookAt(0, 0, 0);

    // 2. Simple Lights (for shiny metal look)
    const ambientLight = new THREE.AmbientLight('#3a4275', 2);
    scene.add(ambientLight);

    const whiteLight = new THREE.DirectionalLight('#ffffff', 3);
    whiteLight.position.set(0, 0, 5);
    scene.add(whiteLight);

    const blueLight1 = new THREE.PointLight('#0048ff', 80, 25);
    blueLight1.position.set(6, 2, 4);
    scene.add(blueLight1);

    const blueLight2 = new THREE.PointLight('#0048ff', 60, 25);
    blueLight2.position.set(-6, -3, -4);
    scene.add(blueLight2);

    const backGlowLight = new THREE.PointLight('#1a55ff', 40, 15);
    backGlowLight.position.set(2.5, 0, -6);
    scene.add(backGlowLight);

    // Main box that holds everything together
    const allObjects = new THREE.Group();
    allObjects.position.set(2.5, 0.1, 0);
    scene.add(allObjects);

    // 3. Center Silver Logo Shape
    const logoSvg = 'M 271.871094 791.601562 C 270.59375 790.300781 269.160156 789.296875 267.585938 788.550781 C 267.585938 788.59375 267.589844 788.636719 267.589844 788.675781 C 267.589844 790.324219 267.03125 791.84375 266.085938 793.046875 C 265.242188 794.125 265.335938 795.660156 266.285156 796.640625 C 267.859375 798.269531 268.675781 800.277344 268.675781 802.609375 C 268.675781 804.941406 267.859375 806.945312 266.285156 808.625 C 264.714844 810.253906 262.820312 811.066406 260.488281 811.066406 C 258.15625 811.066406 256.203125 810.253906 254.632812 808.625 C 253.058594 806.945312 252.300781 804.941406 252.300781 802.609375 C 252.300781 800.277344 253.058594 798.269531 254.632812 796.640625 L 254.65625 796.613281 C 255.613281 795.636719 255.707031 794.101562 254.867188 793.023438 C 253.9375 791.824219 253.382812 790.316406 253.382812 788.675781 C 253.382812 788.636719 253.386719 788.59375 253.386719 788.550781 C 251.816406 789.296875 250.378906 790.300781 249.097656 791.601562 C 246.117188 794.585938 244.65625 798.269531 244.65625 802.609375 C 244.65625 806.996094 246.117188 810.683594 249.097656 813.667969 C 252.082031 816.652344 255.878906 818.167969 260.488281 818.167969 C 265.09375 818.167969 268.886719 816.652344 271.871094 813.667969 C 274.851562 810.683594 276.320312 806.996094 276.320312 802.609375 C 276.320312 798.269531 274.851562 794.585938 271.871094 791.601562';
    const points = logoSvg.trim().split(/\s+/);
    const logoShape = new THREE.Shape();
    let index = 0;

    while (index < points.length) {
      const letter = points[index++];
      if (letter === 'M') {
        const x = (Number(points[index]) - 260.488) / 15.8;
        const y = (802.609 - Number(points[index + 1])) / 15.8;
        logoShape.moveTo(x, y);
        index += 2;
      } else if (letter === 'L') {
        const x = (Number(points[index]) - 260.488) / 15.8;
        const y = (802.609 - Number(points[index + 1])) / 15.8;
        logoShape.lineTo(x, y);
        index += 2;
      } else if (letter === 'C') {
        const x1 = (Number(points[index]) - 260.488) / 15.8;
        const y1 = (802.609 - Number(points[index + 1])) / 15.8;
        const x2 = (Number(points[index + 2]) - 260.488) / 15.8;
        const y2 = (802.609 - Number(points[index + 3])) / 15.8;
        const x3 = (Number(points[index + 4]) - 260.488) / 15.8;
        const y3 = (802.609 - Number(points[index + 5])) / 15.8;
        logoShape.bezierCurveTo(x1, y1, x2, y2, x3, y3);
        index += 6;
      }
    }

    const logoBox = new THREE.ExtrudeGeometry(logoShape, {
      depth: 0.3,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.04,
      bevelSegments: 4,
    });
    logoBox.translate(0, 0, -0.15);

    const silverMaterial = new THREE.MeshStandardMaterial({
      color: '#e6e8f2',
      metalness: 0.8,
      roughness: 0.25,
    });

    const centerGroup = new THREE.Group();
    const logoMesh = new THREE.Mesh(logoBox, silverMaterial);
    centerGroup.add(logoMesh);

    // 4. Blue Ball on top of logo
    const ballGeo = new THREE.SphereGeometry(0.35, 32, 32);
    const ballMaterial = new THREE.MeshStandardMaterial({
      color: '#2b65ff',
      emissive: '#0048ff',
      emissiveIntensity: 0.8,
      roughness: 0.3,
    });
    const blueBall = new THREE.Mesh(ballGeo, ballMaterial);
    blueBall.position.set(0, 0.98, 0);
    centerGroup.add(blueBall);

    // Light attached to blue ball
    const ballLight = new THREE.PointLight('#2a68ff', 15, 8);
    ballLight.position.set(0, 0.98, 0);
    centerGroup.add(ballLight);

    allObjects.add(centerGroup);

    // 5. Six Orbiting Rings with simple loops
    const rings = [];
    const ringTilts = [
      [1.18, 0.2],
      [-0.72, 0.55],
      [0.44, -1.02],
      [-1.35, -0.32],
      [0.9, 1.15],
      [-0.28, -1.42],
    ];

    const ringMaterial = new THREE.MeshStandardMaterial({
      color: '#2c324d',
      metalness: 0.85,
      roughness: 0.3,
    });

    const boltMaterial = new THREE.MeshStandardMaterial({
      color: '#cfd1de',
      metalness: 0.9,
      roughness: 0.2,
    });

    const blueStripMaterial = new THREE.MeshBasicMaterial({
      color: '#2a68ff',
    });

    for (let i = 0; i < 6; i++) {
      const radius = 1.62 + i * 0.3;
      const thickness = 0.065 + i * 0.005;

      const tiltHolder = new THREE.Group();
      const spinHolder = new THREE.Group();

      // Simple Torus Ring
      const torusGeo = new THREE.TorusGeometry(radius, thickness, 16, 100);
      const ringMesh = new THREE.Mesh(torusGeo, ringMaterial);
      spinHolder.add(ringMesh);

      // add small sharpen teeths
      const totalTeeth = 90 + i * 10;
      for (let t = 0; t < totalTeeth; t++) {
        const angle = (t / totalTeeth) * Math.PI * 2;
        const isBig = t % 6 === 0;
        const toothLength = isBig ? 0.08 : 0.04;

        const toothGeo = new THREE.BoxGeometry(toothLength, isBig ? 0.025 : 0.012, thickness * 1.4);
        const tooth = new THREE.Mesh(toothGeo, ringMaterial);

        tooth.position.x = Math.cos(angle) * (radius + thickness * 0.8 + toothLength / 2);
        tooth.position.y = Math.sin(angle) * (radius + thickness * 0.8 + toothLength / 2);
        tooth.rotation.z = angle;

        spinHolder.add(tooth);
      }

      // Add small bolts on the ring
      const totalBolts = 12 + i * 2;
      for (let b = 0; b < totalBolts; b++) {
        const angle = (b / totalBolts) * Math.PI * 2;
        const boltGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.02, 8);
        boltGeo.rotateX(Math.PI / 2);
        const bolt = new THREE.Mesh(boltGeo, boltMaterial);

        bolt.position.x = Math.cos(angle) * radius;
        bolt.position.y = Math.sin(angle) * radius;
        bolt.position.z = thickness + 0.005;

        spinHolder.add(bolt);
      }

      // Thin glowing blue arc on the ring
      const arcGeo = new THREE.TorusGeometry(radius, 0.008, 8, 60, Math.PI * 0.8);
      const blueArc = new THREE.Mesh(arcGeo, blueStripMaterial);
      blueArc.position.z = thickness + 0.004;
      spinHolder.add(blueArc);

      tiltHolder.add(spinHolder);
      allObjects.add(tiltHolder);

      rings.push({
        tiltHolder: tiltHolder,
        spinHolder: spinHolder,
        speed: (i % 2 === 0 ? 1 : -1) * (0.1 + (6 - i) * 0.03),
        startX: ringTilts[i][0],
        startY: ringTilts[i][1],
      });
    }

    // 6. Mouse movement tracking
    let mouseX = 0;
    let mouseY = 0;

    function handleMouseMove(event) {
      mouseX = (event.clientX / window.innerWidth) - 0.5;
      mouseY = (event.clientY / window.innerHeight) - 0.5;
    }
    window.addEventListener('mousemove', handleMouseMove);

    // 7. Window resize handling
    function handleResize() {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);

      if (window.innerWidth < 900) {
        allObjects.position.set(0, 1.5, 0);
        camera.position.set(0, 1, 16);
      } else {
        allObjects.position.set(2.5, 0.1, 0);
        camera.position.set(-2.5, 1, 12.5);
      }
      camera.lookAt(0, 0, 0);
    }
    handleResize();
    window.addEventListener('resize', handleResize);

    // 8. Animation Loop
    let time = 0;
    let animationFrameId;

    function animate() {
      time += 0.015;

      // Rotate each ring
      for (let i = 0; i < rings.length; i++) {
        const ring = rings[i];
        ring.spinHolder.rotation.z += ring.speed * 0.015;
        ring.tiltHolder.rotation.x = ring.startX + Math.sin(time * 0.3 + i) * 1.05;
        ring.tiltHolder.rotation.y = ring.startY + time * 0.08 * (i % 2 === 0 ? 1 : -1);
      }

      // Gently swing the center logo
      centerGroup.rotation.y = Math.sin(time * 0.6) * 0.55;
      centerGroup.rotation.x = Math.sin(time * 0.5) * 0.05;

      // Follow mouse slightly
      allObjects.rotation.y += (mouseX * 0.25 - allObjects.rotation.y) * 0.05;
      allObjects.rotation.x += (mouseY * 0.15 - allObjects.rotation.x) * 0.05;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    }

    animate();

    // 9. Cleanup when component unmounts
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div style={{position: 'absolute',top: '0', left: '0', overflow: 'hidden', background: '#050508' }}>
      <canvas ref={myCanvas} style={{ display: 'block', width: '100%', height: '100%' }} />
    </div>
  );
}
