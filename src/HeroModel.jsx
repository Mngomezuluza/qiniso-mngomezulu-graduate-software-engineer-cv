import { useEffect, useRef } from 'react';
import {
  AmbientLight,
  BufferGeometry,
  CapsuleGeometry,
  CatmullRomCurve3,
  CylinderGeometry,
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
  TubeGeometry,
  Vector3,
  WebGLRenderer
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const COBALT = 0x2b46e0;
const VIOLET = 0x7a4dff;
const AMBER = 0xffb13b;

// A Quest 3-style headset, modelled from basic shapes. It faces +z.
function buildHeadset() {
  const headset = new Group();

  const shell = new MeshPhysicalMaterial({ color: 0xeef0f5, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.4 });
  const fabric = new MeshStandardMaterial({ color: 0xd4d7e2, roughness: 0.95 });
  const foam = new MeshStandardMaterial({ color: 0x15182a, roughness: 0.8 });
  const glass = new MeshPhysicalMaterial({ color: 0x04050c, roughness: 0.06, clearcoat: 1 });
  const lensRing = new MeshStandardMaterial({ color: 0x39405e, roughness: 0.25, metalness: 0.85 });

  // Visor: a rounded slab, wrapped around the face, with a shallow nose notch underneath.
  // The geometry is finely subdivided so the bend and the notch stay smooth.
  const visorGeometry = new RoundedBoxGeometry(2.5, 1.32, 0.68, 14, 0.3);
  const wrap = 0.11;
  const positions = visorGeometry.attributes.position;
  const normals = visorGeometry.attributes.normal;
  const normal = new Vector3();
  for (let index = 0; index < positions.count; index += 1) {
    const x = positions.getX(index);
    const y = positions.getY(index);
    // Wrap: the further from the centre, the further back the surface sits.
    positions.setZ(index, positions.getZ(index) - wrap * x * x);
    normal.fromBufferAttribute(normals, index);
    normal.x += 2 * wrap * x * normal.z;
    // Nose notch: lift the underside near the centre.
    if (y < 0 && Math.abs(x) < 0.5) {
      const lift = 0.2 * Math.cos((x / 0.5) * (Math.PI / 2)) ** 2 * (-y / 0.66);
      positions.setY(index, y + lift);
    }
    normal.normalize();
    normals.setXYZ(index, normal.x, normal.y, normal.z);
  }
  headset.add(new Mesh(visorGeometry, shell));
  const front = 0.34;

  // Three vertical sensor pills on the front. The outer two hold a pair of cameras each,
  // the centre one a depth sensor. Each follows the curve of the visor.
  [-0.6, 0, 0.6].forEach((x) => {
    const cluster = new Group();
    cluster.position.set(x, 0.03, front - wrap * x * x);
    cluster.rotation.y = Math.atan(2 * wrap * x);
    headset.add(cluster);

    const pill = new Mesh(new CapsuleGeometry(0.095, 0.32, 8, 20), glass);
    pill.position.z = -0.03;
    pill.scale.z = 0.42;
    cluster.add(pill);

    const lensHeights = x === 0 ? [0] : [0.15, -0.13];
    lensHeights.forEach((y) => {
      const lens = new Mesh(new CylinderGeometry(0.052, 0.052, 0.03, 24), lensRing);
      lens.rotation.x = Math.PI / 2;
      lens.position.set(0, y, 0.004);
      cluster.add(lens);
      const pupil = new Mesh(new CylinderGeometry(0.028, 0.028, 0.034, 20), glass);
      pupil.rotation.x = Math.PI / 2;
      pupil.position.copy(lens.position);
      cluster.add(pupil);
    });
  });

  // Foam facial interface and the two eye lenses, seen when the headset turns.
  const face = new Mesh(new RoundedBoxGeometry(2.1, 1.06, 0.5, 6, 0.24), foam);
  face.position.z = -0.52;
  headset.add(face);
  [-0.48, 0.48].forEach((x) => {
    const eye = new Mesh(new CylinderGeometry(0.33, 0.33, 0.06, 40), glass);
    eye.rotation.x = Math.PI / 2;
    eye.position.set(x, 0.02, -0.76);
    headset.add(eye);
  });

  // Side arms with their round pivots.
  [-1, 1].forEach((side) => {
    const pivot = new Mesh(new CylinderGeometry(0.19, 0.19, 0.09, 32), shell);
    pivot.rotation.z = Math.PI / 2;
    pivot.position.set(side * 1.22, 0.04, -0.42);
    headset.add(pivot);
    const arm = new Mesh(new RoundedBoxGeometry(0.08, 0.22, 1.0, 4, 0.035), shell);
    arm.position.set(side * 1.21, 0.02, -0.9);
    arm.rotation.x = -0.07;
    headset.add(arm);
  });

  // Fabric rear strap: a flat half ring joining the two arms, dipping to cradle the back of the head.
  const rearRadius = 1.21;
  const rearGeometry = new TorusGeometry(rearRadius, 0.03, 10, 72, Math.PI);
  rearGeometry.rotateX(-Math.PI / 2);
  rearGeometry.scale(1, 4.6, 1);
  const rearPositions = rearGeometry.attributes.position;
  for (let index = 0; index < rearPositions.count; index += 1) {
    const depth = Math.max(0, -rearPositions.getZ(index) / rearRadius);
    rearPositions.setY(index, rearPositions.getY(index) - 0.26 * depth);
  }
  rearGeometry.computeVertexNormals();
  const rear = new Mesh(rearGeometry, fabric);
  rear.position.set(0, -0.02, -1.35);
  headset.add(rear);

  // Fabric top strap: a low, flat band from the back edge of the visor over the head to the rear strap.
  const topCurve = new CatmullRomCurve3([
    new Vector3(0, 0.5, -0.4),
    new Vector3(0, 0.66, -0.85),
    new Vector3(0, 0.7, -1.5),
    new Vector3(0, 0.46, -2.15),
    new Vector3(0, -0.2, -2.55)
  ]);
  const top = new Mesh(new TubeGeometry(topCurve, 48, 0.026, 8), fabric);
  top.scale.x = 5.5;
  headset.add(top);

  headset.scale.setScalar(0.9);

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
    rig.position.x = -0.3;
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

      rig.rotation.y = -0.58 + eased.x * 0.55 + scroll * 1.1;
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
