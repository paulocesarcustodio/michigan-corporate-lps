import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
const PIECE_SCALE = 0.7;
const PAWN = [
    [0, 0],
    [0.29, 0],
    [0.33, 0.035],
    [0.34, 0.095],
    [0.32, 0.15],
    [0.27, 0.2],
    [0.26, 0.25],
    [0.22, 0.29],
    [0.17, 0.36],
    [0.13, 0.48],
    [0.1, 0.64],
    [0.12, 0.72],
    [0.18, 0.77],
    [0.19, 0.81],
    [0.17, 0.85],
    [0.12, 0.88],
    [0.17, 0.93],
    [0.22, 1.0],
    [0.235, 1.08],
    [0.22, 1.16],
    [0.17, 1.23],
    [0.09, 1.28],
    [0, 1.3],
];
const QUEEN = [
    [0, 0],
    [0.38, 0],
    [0.44, 0.04],
    [0.45, 0.1],
    [0.43, 0.16],
    [0.35, 0.22],
    [0.34, 0.29],
    [0.27, 0.35],
    [0.21, 0.51],
    [0.17, 0.92],
    [0.18, 1.15],
    [0.23, 1.32],
    [0.3, 1.38],
    [0.31, 1.43],
    [0.28, 1.49],
    [0.21, 1.52],
    [0.23, 1.62],
    [0.32, 1.74],
    [0.35, 1.8],
    [0.34, 1.85],
    [0.27, 1.89],
    [0.17, 1.91],
    [0.08, 1.93],
    [0, 1.94],
];
function lathe(profile) {
    const height = profile[profile.length - 1][1];
    const points = [];
    for (let ring = 0; ring <= 128; ring++) {
        const y = (height * ring) / 128;
        let i = 1;
        while (i < profile.length - 1 && profile[i][1] < y)
            i++;
        const [r0, y0] = profile[i - 1];
        const [r1, y1] = profile[i];
        const progress = y1 === y0 ? 1 : (y - y0) / (y1 - y0);
        points.push(new THREE.Vector2(Math.max(0.0001, THREE.MathUtils.lerp(r0, r1, progress)), y));
    }
    return new THREE.LatheGeometry(points, 64);
}
const ease = (value) => {
    const t = THREE.MathUtils.clamp(value, 0, 1);
    return t * t * (3 - 2 * t);
};
/** The same scene runs in a worker, with a main-thread compatibility fallback. */
export function createLeadershipPromotionScene({ canvas, width, height, pixelRatio, reducedMotion, onPhase, }) {
    const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
    });
    renderer.setPixelRatio(Math.min(pixelRatio, 1.75));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 40);
    const cameraTarget = new THREE.Vector3(0, 0.5, 0);
    const cameraDirection = new THREE.Vector3(-0.8, 6.0, 8.5).normalize();
    const cameraRight = new THREE.Vector3()
        .crossVectors(camera.up, cameraDirection)
        .normalize();
    const cameraUp = new THREE.Vector3()
        .crossVectors(cameraDirection, cameraRight)
        .normalize();
    // Fit the pieces throughout the journey. The board can continue beyond the
    // lower edges of the frame, where its own material fades into the card.
    const framingPoints = [];
    for (const [x, z, radius, height] of [
        [0.345, 1.035, 0.34 * PIECE_SCALE, 1.3 * PIECE_SCALE],
        [0.345, -1.035, 0.45 * PIECE_SCALE, 2.245 * PIECE_SCALE],
        [-1.035, -0.345, 0.34 * PIECE_SCALE, 1.3 * PIECE_SCALE],
        [1.035, 0.345, 0.34 * PIECE_SCALE, 1.3 * PIECE_SCALE],
    ])
        for (const dx of [-radius, radius])
            for (const dz of [-radius, radius])
                for (const y of [0, height])
                    framingPoints.push(new THREE.Vector3(x + dx, y, z + dz));
    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const environment = pmrem.fromScene(room, 0.04);
    scene.environment = environment.texture;
    room.dispose();
    pmrem.dispose();
    scene.add(new THREE.HemisphereLight(0xe4edff, 0x151c2b, 1.1));
    const key = new THREE.DirectionalLight(0xfff2d6, 3.5);
    key.position.set(-3, 5, 4);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = -2;
    key.shadow.camera.right = 2;
    key.shadow.camera.top = 3;
    key.shadow.camera.bottom = -2;
    key.shadow.normalBias = 0.008;
    key.shadow.bias = -0.0002;
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xb6caff, 1.6);
    fill.position.set(3, 2, -3);
    scene.add(fill);
    const gold = new THREE.MeshStandardMaterial({
        color: 0xc8a661,
        metalness: 0.84,
        roughness: 0.27,
        envMapIntensity: 1.15,
        transparent: true,
    });
    const slate = new THREE.MeshStandardMaterial({
        color: 0x2c3f5d,
        metalness: 0.55,
        roughness: 0.4,
    });
    const boardViewport = new THREE.Vector2(1, 1);
    const tileMaterials = [
        new THREE.MeshStandardMaterial({
            color: 0x15243b,
            metalness: 0.22,
            roughness: 0.65,
        }),
        new THREE.MeshStandardMaterial({
            color: 0x26384e,
            metalness: 0.3,
            roughness: 0.54,
        }),
    ];
    for (const material of tileMaterials) {
        material.transparent = true;
        material.depthWrite = false;
        material.onBeforeCompile = (shader) => {
            shader.uniforms.uBoardViewport = { value: boardViewport };
            shader.vertexShader =
                'varying vec2 vBoardPosition;\n' +
                    shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
          vBoardPosition = (modelMatrix * vec4(transformed, 1.0)).xz;`);
            shader.fragmentShader =
                'varying vec2 vBoardPosition;\nuniform vec2 uBoardViewport;\n' +
                    shader.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
          float extension = max(max(-vBoardPosition.x, vBoardPosition.y) - 1.37, 0.0);
          float edgeFade = 1.0 - smoothstep(0.0, 1.8, extension);
          vec2 screenPosition = gl_FragCoord.xy / uBoardViewport;
          float bottomFade = smoothstep(0.0, 0.18, screenPosition.y);
          float sideFade = smoothstep(0.0, 0.1, screenPosition.x)
            * smoothstep(0.0, 0.1, 1.0 - screenPosition.x);
          diffuseColor.a *= edgeFade * bottomFade * sideFade;`);
        };
    }
    const tileGeometry = new THREE.BoxGeometry(0.67, 0.055, 0.67);
    const board = new THREE.Group();
    for (let row = 0; row < 7; row++) {
        for (let col = -3; col < 4; col++) {
            const tile = new THREE.Mesh(tileGeometry, tileMaterials[(row + col + 4) % 2]);
            tile.position.set((col - 1.5) * 0.69, -0.0275, (row - 1.5) * 0.69);
            tile.receiveShadow = true;
            board.add(tile);
        }
    }
    scene.add(board);
    const pawnGeometry = lathe(PAWN);
    const queenGeometry = lathe(QUEEN);
    pawnGeometry.morphAttributes.position = [
        queenGeometry.attributes.position.clone(),
    ];
    pawnGeometry.morphAttributes.normal = [
        queenGeometry.attributes.normal.clone(),
    ];
    const piece = new THREE.Group();
    piece.scale.setScalar(PIECE_SCALE);
    const body = new THREE.Mesh(pawnGeometry, gold);
    body.castShadow = true;
    body.receiveShadow = true;
    piece.add(body);
    const crown = new THREE.Group();
    const tipGeometry = new THREE.SphereGeometry(0.055, 16, 12);
    const toothGeometry = new THREE.CylinderGeometry(0.033, 0.065, 0.31, 12);
    const up = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i < 7; i++) {
        const angle = (i / 7) * Math.PI * 2;
        const start = new THREE.Vector3(Math.cos(angle) * 0.25, 0, Math.sin(angle) * 0.25);
        const end = new THREE.Vector3(Math.cos(angle) * 0.38, 0.27, Math.sin(angle) * 0.38);
        const tooth = new THREE.Mesh(toothGeometry, gold);
        tooth.position.copy(start).add(end).multiplyScalar(0.5);
        tooth.quaternion.setFromUnitVectors(up, end.clone().sub(start).normalize());
        tooth.castShadow = true;
        crown.add(tooth);
        const tip = new THREE.Mesh(tipGeometry, gold);
        tip.position.copy(end);
        tip.castShadow = true;
        crown.add(tip);
    }
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.075, 20, 14), gold);
    finial.position.y = 0.34;
    crown.add(finial);
    const finialStem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.075, 0.22, 20), gold);
    finialStem.position.y = 0.19;
    crown.add(finialStem);
    piece.add(crown);
    scene.add(piece);
    const peerGeometry = lathe(PAWN);
    for (const [x, z] of [
        [-1.035, -0.345],
        [1.035, 0.345],
    ]) {
        const peer = new THREE.Mesh(peerGeometry, slate);
        peer.scale.setScalar(PIECE_SCALE);
        peer.position.set(x, 0, z);
        peer.castShadow = true;
        scene.add(peer);
    }
    let elapsed = 0;
    let previous = 0;
    let frame = 0;
    let inView = false;
    let disposed = false;
    let prepared = false;
    let currentPhase = '';
    function renderPose(time) {
        const t = reducedMotion ? 6.5 : time % 10.5;
        // Advance one square at a time, with a brief pause on each rank.
        const advance = (ease((t - 1.15) / 0.6) +
            ease((t - 2.0) / 0.6) +
            ease((t - 2.85) / 0.6)) /
            3;
        // Promotion starts only after the pawn settles on the farthest rank.
        const promotion = advance === 1 ? ease((t - 3.7) / 1.95) : 0;
        const fadeIn = ease(t / 0.5);
        const fadeOut = 1 - ease((t - 9.45) / 0.7);
        const opacity = reducedMotion ? 1 : fadeIn * fadeOut;
        gold.opacity = opacity;
        piece.visible = opacity > 0.001;
        piece.position.set(0.345, 0, THREE.MathUtils.lerp(1.035, -1.035, advance));
        piece.rotation.y = -0.14 + promotion * 0.22 + Math.sin(t * 0.6) * 0.025;
        if (body.morphTargetInfluences)
            body.morphTargetInfluences[0] = promotion;
        const crownGrowth = ease((promotion - 0.28) / 0.72);
        crown.visible = crownGrowth > 0.001;
        crown.scale.setScalar(Math.max(0.001, crownGrowth));
        crown.position.y = THREE.MathUtils.lerp(1.16, 1.83, promotion);
        // The shared scale matches the other pawns. The morph itself grows the
        // body and crown into queen proportions, only after reaching the last rank.
        const phase = promotion > 0.98
            ? 'leader'
            : advance > 0.98
                ? 'promotion'
                : advance > 0
                    ? 'advance'
                    : 'potential';
        if (phase !== currentPhase) {
            currentPhase = phase;
            onPhase?.(phase);
        }
        renderer.render(scene, camera);
    }
    function resize(width, height) {
        if (!width || !height || disposed)
            return;
        renderer.setSize(width, height, false);
        renderer.getDrawingBufferSize(boardViewport);
        camera.aspect = width / height;
        const tangent = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
        let distance = 0;
        for (const point of framingPoints) {
            const offset = point.clone().sub(cameraTarget);
            const depth = offset.dot(cameraDirection);
            distance = Math.max(distance, depth +
                Math.abs(offset.dot(cameraRight)) / (tangent * camera.aspect * 0.95), depth + Math.abs(offset.dot(cameraUp)) / (tangent * 0.95));
        }
        camera.position
            .copy(cameraTarget)
            .addScaledVector(cameraDirection, distance);
        camera.lookAt(cameraTarget);
        camera.updateProjectionMatrix();
        if (prepared)
            renderPose(elapsed);
    }
    function tick(now) {
        frame = 0;
        if (disposed || !prepared || !inView || reducedMotion)
            return;
        if (previous)
            elapsed += (now - previous) / 1000;
        previous = now;
        renderPose(elapsed);
        frame = requestAnimationFrame(tick);
    }
    function setActive(active) {
        inView = active;
        cancelAnimationFrame(frame);
        frame = 0;
        previous = 0;
        if (!disposed && prepared && inView && !reducedMotion)
            frame = requestAnimationFrame(tick);
    }
    resize(width, height);
    // Compile the crown and morph materials before the animation reveals them.
    const ready = renderer.compileAsync(scene, camera).then(() => {
        if (disposed)
            return;
        prepared = true;
        renderPose(elapsed);
        setActive(inView);
    });
    function releaseResources() {
        const geometries = new Set();
        const materials = new Set();
        scene.traverse((object) => {
            if (object instanceof THREE.Mesh) {
                geometries.add(object.geometry);
                for (const material of Array.isArray(object.material)
                    ? object.material
                    : [object.material])
                    materials.add(material);
            }
        });
        geometries.add(queenGeometry);
        for (const geometry of geometries)
            geometry.dispose();
        for (const material of materials)
            material.dispose();
        environment.dispose();
        renderer.dispose();
        renderer.forceContextLoss();
    }
    function dispose() {
        if (disposed)
            return;
        disposed = true;
        cancelAnimationFrame(frame);
        // compileAsync can still be polling programs when the component unmounts.
        // Keep them alive until its promise settles, then release everything once.
        void ready.then(releaseResources, releaseResources);
    }
    return { ready, resize, setActive, dispose };
}
