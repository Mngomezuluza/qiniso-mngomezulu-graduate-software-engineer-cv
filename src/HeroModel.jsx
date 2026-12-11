import { useEffect, useRef } from 'react';
import {
  AmbientLight,
  BufferGeometry,
  CapsuleGeometry,
  Color,
  DirectionalLight,
  Float32BufferAttribute,
  GridHelper,
  Group,
  Line,
  LineBasicMaterial,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PointLight,
  Scene,
  SphereGeometry,
  SRGBColorSpace,
  TorusGeometry,
  Vector3,
  WebGLRenderer
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const COBALT = 0x2b46e0;
const VIOLET = 0x7a4dff;
const AMBER = 0xffb13b;

// A stylised VR headset, modelled from basic shapes. It faces +z.
function buildHeadset() {
  const headset = new Group();

  const shell = new MeshPhysicalMaterial({ color: 0xf1f2f7, roughness: 0.32, clearcoat: 0.7, clearcoatRoughness: 0.25 });
  const dark = new MeshStandardMaterial({ color: 0x14172b, roughness: 0.55 });
  const lens = new MeshPhysicalMaterial({ color: 0x05060f, roughness: 0.08, clearcoat: 1 });

  const visor = new Mesh(new RoundedBoxGeometry(2.4, 1.25, 0.9, 8, 0.3), shell);
  headset.add(visor);

  const gasket = new Mesh(new RoundedBoxGeometry(2.05, 1.02, 0.5, 6, 0.24), dark);
  gasket.position.z = -0.42;
  headset.add(gasket);

  // Three camera pills across the front.
  [-0.52, 0, 0.52].forEach((x) => {
    const pill = new Mesh(new CapsuleGeometry(0.105, 0.2, 6, 16), lens);
    pill.position.set(x, 0.02, 0.43);
    pill.scale.z = 0.5;
    headset.add(pill);
  });

  // Rear strap: half a ring lying flat, running from one side of the visor to the other.
  const rear = new Mesh(new TorusGeometry(1.1, 0.07, 12, 64, Math.PI), shell);
  rear.rotation.x = -Math.PI / 2;
  rear.scale.z = 2.6;
  rear.position.z = -0.35;
  headset.add(rear);

  // Top strap: half a ring over the head, from the visor to the back of the rear strap.
  const top = new Mesh(new TorusGeometry(0.62, 0.05, 10, 48, Math.PI), dark);
  top.rotation.y = Math.PI / 2;
  top.scale.set(1, 0.5, 2.4);
  top.position.set(0, 0.5, -0.83);
  headset.add(top);

  return headset;
}

function shapeLine(points, color) {
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(points.flatMap(([x, y]) => [x, 0.01, y]), 3));
  return new Line(geometry, new LineBasicMaterial({ color }));
}

// The 2D drawing being cut: a rectangle, a circle and a triangle, as on the expo demo screen.
function buildDrawing() {
  const arc = (cx, cy, r, from, to, steps = 48) =>
    Array.from({ length: steps + 1 }, (_, i) => {
      const a = from + ((to - from) * i) / steps;
      return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
    });

  return [
    shapeLine([[-1.5, -0.8], [0.5, -0.8], [0.5, 0.6], [-1.5, 0.6], [-1.5, -0.8]], 0x9db0ff),
    shapeLine(arc(0.5, -0.1, 0.75, -Math.PI, Math.PI), 0xc3a8ff),
    shapeLine([[-1.5, 0.6], [-0.5, -0.8], [0.5, 0.6]], 0x9db0ff)
  ];
}

export default function HeroModel({ onUnavailable }) {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    let renderer;
    try {
      renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    } catch {
      onUnavailable?.();
      return undefined;
    }
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.domElement.setAttribute('aria-hidden', 'true');
    host.appendChild(renderer.domElement);

    const scene = new Scene();
    const camera = new PerspectiveCamera(32, 1, 0.1, 50);
    camera.position.set(0, 0.5, 8.6);
    camera.lookAt(0, -0.25, 0);

    scene.add(new AmbientLight(0x8f9bff, 0.55));
    const key = new DirectionalLight(0xffffff, 2.0);
    key.position.set(2.5, 4, 5);
    scene.add(key);
    const rimLeft = new PointLight(COBALT, 34, 12);
    rimLeft.position.set(-3.5, 0.5, 1.5);
    scene.add(rimLeft);
    const rimRight = new PointLight(VIOLET, 40, 12);
    rimRight.position.set(3.5, -0.5, -1.5);
    scene.add(rimRight);

    const rig = new Group();
    scene.add(rig);

    const headset = buildHeadset();
    headset.position.y = 0.75;
    rig.add(headset);

    // The cutting bed under the headset.
    const bed = new Group();
    bed.position.y = -1.45;
    rig.add(bed);

    const grid = new GridHelper(5, 10, COBALT, COBALT);
    grid.material.transparent = true;
    grid.material.opacity = 0.35;
    bed.add(grid);

    const shapes = buildDrawing();
    shapes.forEach((line) => bed.add(line));
    const counts = shapes.map((line) => line.geometry.attributes.position.count);
    const total = counts.reduce((sum, count) => sum + count, 0);

    const spark = new Mesh(new SphereGeometry(0.06, 16, 16), new MeshBasicMaterial({ color: AMBER }));
    bed.add(spark);
    const sparkLight = new PointLight(AMBER, 6, 3);
    spark.add(sparkLight);

    const beamGeometry = new BufferGeometry();
    beamGeometry.setAttribute('position', new Float32BufferAttribute([0, 0, 0, 0, 0, 0], 3));
    const beam = new Line(beamGeometry, new LineBasicMaterial({ color: new Color(AMBER), transparent: true, opacity: 0.75 }));
    bed.add(beam);
    const beamOrigin = new Vector3(0, 1.6, 0.2);

    // Draws the shapes up to `progress` (0 to 1) and puts the spark and beam at the cutting point.
    const cutTo = (progress) => {
      let remaining = Math.min(progress, 1) * total;
      let tip = null;
      shapes.forEach((line, index) => {
        const drawn = Math.max(0, Math.min(counts[index], remaining));
        line.geometry.setDrawRange(0, Math.ceil(drawn));
        if (drawn > 0 && drawn <= counts[index] && (remaining <= counts[index] || index === shapes.length - 1)) {
          const position = line.geometry.attributes.position;
          const at = Math.min(counts[index] - 1, Math.max(0, Math.ceil(drawn) - 1));
          tip = new Vector3(position.getX(at), position.getY(at), position.getZ(at));
        }
        remaining -= counts[index];
      });
      if (tip) {
        spark.position.copy(tip);
        const points = beam.geometry.attributes.position;
        points.setXYZ(0, beamOrigin.x, beamOrigin.y, beamOrigin.z);
        points.setXYZ(1, tip.x, tip.y, tip.z);
        points.needsUpdate = true;
      }
    };

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: 0, y: 0 };
    const eased = { x: 0, y: 0 };
    let scroll = 0;
    let frame = 0;
    let visible = true;
    const started = performance.now();

    const resize = () => {
      const { clientWidth: width, clientHeight: height } = host;
      if (!width || !height) return;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      // Pull the camera back in narrow frames so the whole model stays in view.
      camera.position.z = camera.aspect < 0.9 ? 8.6 / Math.max(camera.aspect, 0.55) * 0.9 : 8.6;
      camera.updateProjectionMatrix();
    };

    const render = () => {
      frame = 0;
      const time = still ? 0 : (performance.now() - started) / 1000;
      eased.x += (pointer.x - eased.x) * 0.06;
      eased.y += (pointer.y - eased.y) * 0.06;

      rig.rotation.y = -0.5 + eased.x * 0.55 + scroll * 1.1;
      rig.rotation.x = 0.16 + eased.y * 0.22 - scroll * 0.25;
      headset.position.y = 0.75 + Math.sin(time * 1.1) * 0.07;
      headset.rotation.z = Math.sin(time * 0.7) * 0.03;
      headset.rotation.x = 0.18 + Math.sin(time * 0.9) * 0.025;

      // One pass of the cut takes nine seconds, then holds briefly before starting again.
      cutTo(still ? 1 : Math.min(((time % 11) / 9), 1));
      spark.visible = beam.visible = !still;

      renderer.render(scene, camera);
      host.dataset.ready = 'true';
      if (!still && visible && !document.hidden) frame = requestAnimationFrame(render);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };

    const hero = host.closest('.hero') || host;
    const onPointer = (event) => {
      const rect = hero.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      wake();
    };
    const onLeave = () => {
      pointer.x = 0;
      pointer.y = 0;
    };
    const onScroll = () => {
      scroll = Math.min(window.scrollY / Math.max(hero.offsetHeight, 1), 1);
      wake();
    };
    const onResize = () => {
      resize();
      wake();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });
    observer.observe(host);
    const sizeObserver = new ResizeObserver(onResize);
    sizeObserver.observe(host);
    hero.addEventListener('pointermove', onPointer);
    hero.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', wake);
    resize();
    onScroll();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      sizeObserver.disconnect();
      hero.removeEventListener('pointermove', onPointer);
      hero.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', wake);
      scene.traverse((object) => {
        object.geometry?.dispose();
        object.material?.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [onUnavailable]);

  return (
    <div
      ref={hostRef}
      className="hero-model"
      role="img"
      aria-label="3D model of a VR headset above a laser cutting bed, where a laser traces a drawing. It represents the capstone project."
    />
  );
}
