import {
  WebGLRenderer,
  Scene,
  OrthographicCamera,
  Vector3,
  BufferGeometry,
  Float32BufferAttribute,
  Mesh,
  MeshStandardMaterial,
  HemisphereLight,
  DirectionalLight,
  Group,
  CatmullRomCurve3,
  CylinderGeometry,
  SphereGeometry,
} from "three";

// A corrugated closed tube swept along a knot. Darken the valleys and
// the inside of each bend according to the distance to adjacent strands.
function coil(kind) {
  const points = [];
  for (let i = 0; i < 256; i++) {
    const t = (i * Math.PI) / 128;
    points.push(
      kind
        ? new Vector3(
            2.4 * Math.cos(t),
            1.35 * Math.sin(2 * t),
            1.12 * Math.sin(t),
          )
        : new Vector3(
            Math.sin(t) + 2 * Math.sin(2 * t),
            Math.cos(t) - 2 * Math.cos(2 * t),
            -1.05 * Math.sin(3 * t),
          ),
    );
  }
  const path = new CatmullRomCurve3(points, true),
    ribs = kind ? 138 : 210,
    count = ribs * 8,
    sides = 36;
  const frames = path.computeFrenetFrames(count, true);
  const ring = Array.from({ length: 96 }, (_, i) => path.getPointAt(i / 96));
  const vertices = [],
    colors = [],
    indices = [];
  const radius = kind ? 0.84 : 0.79;
  for (let i = 0; i <= count; i++) {
    const center = path.getPointAt(i / count),
      n = frames.normals[i],
      b = frames.binormals[i];
    const profile = [0, 0.21, 0.78, 0.96, 1, 0.96, 0.78, 0.21][i % 8];
    const r = radius - 0.061 * (1 - profile);
    const nearby = ring.filter(
      (p) =>
        p.distanceToSquared(center) < 9 && p.distanceToSquared(center) > 1.65,
    );
    for (let j = 0; j < sides; j++) {
      const a = (j * 2 * Math.PI) / sides;
      const p = center
        .clone()
        .addScaledVector(n, r * Math.cos(a))
        .addScaledVector(b, r * Math.sin(a));
      const shadow = nearby.reduce(
        (v, q) => v + 1 / (0.32 + p.distanceToSquared(q) ** 2),
        0,
      );
      const light = (0.52 + 0.48 * profile) * Math.exp(-0.125 * shadow);
      vertices.push(p.x, p.y, p.z);
      colors.push(light, light ** 1.5, light ** 1.8);
      if (i < count) {
        const k = i * sides + j,
          l = i * sides + ((j + 1) % sides);
        indices.push(k, l, k + sides, l, l + sides, k + sides);
      }
    }
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(vertices, 3));
  g.setAttribute("color", new Float32BufferAttribute(colors, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  const mesh = new Mesh(
    g,
    new MeshStandardMaterial({
      color: 0xff5109,
      roughness: 0.53,
      vertexColors: true,
    }),
  );
  mesh.rotation.z = kind ? 0.18 : -0.45;
  mesh.scale.setScalar(kind ? 1.06 : 1);
  return mesh;
}

function hypercube() {
  const group = new Group(),
    points = [],
    edges = [];
  const rod = new CylinderGeometry(0.052, 0.052, 1, 16),
    joint = new SphereGeometry(0.134, 24, 16);
  const orange = new MeshStandardMaterial({ color: 0xff5006 }),
    metal = new MeshStandardMaterial({ color: 0x363533 });
  for (let i = 0; i < 16; i++) {
    const vertex = new Mesh(joint, metal);
    group.add(vertex);
    points.push(vertex.position);
    for (let d = 1; d <= 8; d *= 2)
      if (i & d) {
        const edge = new Mesh(rod, orange);
        group.add(edge);
        edges.push([i, i - d, edge]);
      }
  }
  const up = new Vector3(0, 1, 0),
    v = new Vector3();
  group.userData.update = (t) => {
    const a = t * 0.72 + 0.52,
      c = Math.cos(a),
      s = Math.sin(a);
    points.forEach((p, i) => {
      const [x, y, z, w] = [1, 2, 4, 8].map((d) => (i & d ? 1 : -1));
      p.set(x * c - w * s, y * c + z * s, z * c - y * s).multiplyScalar(
        4.1 / (3.2 - w * c - x * s),
      );
    });
    edges.forEach(([a, b, edge]) => {
      v.subVectors(points[a], points[b]);
      edge.position.lerpVectors(points[a], points[b], 0.5);
      edge.scale.y = v.length();
      edge.quaternion.setFromUnitVectors(up, v.normalize());
    });
  };
  group.rotation.set(0.31, 0.4, 0.1);
  return group;
}

export function sculpt(canvas) {
  const renderer = new WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    preserveDrawingBuffer: true,
  });
  const scene = new Scene(),
    camera = new OrthographicCamera(-5, 5, 4, -4, 0.1, 50);
  camera.position.z = 15;
  const group = new Group();
  scene.add(group, new HemisphereLight(0xfff9ee, 0xffdac3, 1.17));
  function light(x, y, z, power) {
    const source = new DirectionalLight(0xffffff, power);
    source.position.set(x, y, z);
    scene.add(source);
  }
  light(-4, 6, 3, 2.25);
  light(2, 3, -4, 2.1);
  light(3, 0, 2, 0.42);
  let frame,
    model,
    paused = true,
    visible = false,
    time = 0,
    last = 0,
    x = 0,
    y = 0,
    drag = null,
    rx = 0,
    ry = 0,
    start = 0;
  function schedule() {
    if (!frame && visible) frame = requestAnimationFrame(draw);
  }
  function draw(now) {
    frame = null;
    const dt = Math.min((now - last) * 0.001, 0.05);
    last = now;
    if (!paused) time += dt;
    const k = 1 - Math.exp(-dt * 10);
    rx += (x - rx) * k;
    ry += (y - ry) * k;
    group.rotation.set(
      -0.39 + rx + 0.18 * Math.sin(time * 0.63),
      -0.23 + ry + 0.32 * Math.sin(time * 0.54),
      0.075 * Math.sin(time * 0.71),
    );
    model?.userData.update?.(time + ry);
    const f = paused ? 1 : Math.min(1, (now - start) / 560);
    group.scale.setScalar(1 - 0.22 * (1 - f) ** 3);
    group.rotation.z += 0.28 * (1 - f) ** 3;
    renderer.render(scene, camera);
    if (!canvas.dataset.ready) canvas.dataset.ready = "yes";
    if (!paused || Math.abs(rx - x) + Math.abs(ry - y) > 0.002) schedule();
  }
  const size = new ResizeObserver(() => {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(1.65, devicePixelRatio));
    renderer.setSize(w, h, false);
    camera.right = (3.85 * w) / h;
    camera.left = -camera.right;
    camera.top = 3.85;
    camera.bottom = -3.85;
    camera.updateProjectionMatrix();
    schedule();
  });
  size.observe(canvas);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  });
  observer.observe(canvas);
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    drag = [e.clientX, e.clientY, x, y];
  };
  canvas.onpointermove = (e) => {
    if (drag) {
      x = drag[2] + (e.clientY - drag[1]) * 0.012;
      y = drag[3] + (e.clientX - drag[0]) * 0.012;
    } else if (!paused && e.pointerType === "mouse") {
      x = (e.offsetY / canvas.clientHeight - 0.5) * 0.6;
      y = (e.offsetX / canvas.clientWidth - 0.5) * 0.9;
    }
    schedule();
  };
  canvas.onlostpointercapture = () => (drag = null);
  canvas.onpointerleave = () => {
    if (!drag && !paused) {
      x = y = 0;
      schedule();
    }
  };
  function clear() {
    model?.traverse((obj) => {
      obj.geometry?.dispose();
      obj.material?.dispose();
    });
    group.clear();
  }
  return {
    select(index) {
      clear();
      model = index === 2 ? hypercube() : coil(index);
      group.add(model);
      start = performance.now();
      x = y = 0;
      schedule();
    },
    pause(value) {
      paused = value;
      schedule();
    },
    dispose() {
      cancelAnimationFrame(frame);
      size.disconnect();
      observer.disconnect();
      clear();
      renderer.dispose();
      canvas.onpointerdown =
        canvas.onpointermove =
        canvas.onlostpointercapture =
        canvas.onpointerleave =
          null;
    },
  };
}
