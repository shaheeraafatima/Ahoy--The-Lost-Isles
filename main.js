import * as THREE from 'three';

// SCENE
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);

// CAMERA
const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.set(0, 10, 18);
camera.lookAt(0, 0, 0);

// RENDERER
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

document.getElementById('game-container')
    .appendChild(renderer.domElement);

// LIGHTING
const sunlight = new THREE.DirectionalLight(0xffffff, 2);
sunlight.position.set(10, 20, 10);
sunlight.castShadow = true;
scene.add(sunlight);

scene.add(new THREE.AmbientLight(0xffffff, 1));

// OCEAN
const ocean = new THREE.Mesh(
    new THREE.PlaneGeometry(200, 200),
    new THREE.MeshStandardMaterial({
        color: 0x168aad,
        roughness: 0.7
    })
);

ocean.rotation.x = -Math.PI / 2;
ocean.position.y = -0.5;
scene.add(ocean);

// ISLAND SAND
const sand = new THREE.Mesh(
    new THREE.CylinderGeometry(7, 8, 1.5, 8),
    new THREE.MeshStandardMaterial({ color: 0xd9a441 })
);

sand.position.y = 0;
sand.receiveShadow = true;
scene.add(sand);

// GRASS
const grass = new THREE.Mesh(
    new THREE.CylinderGeometry(6.5, 7, 0.3, 8),
    new THREE.MeshStandardMaterial({ color: 0x4f9d69 })
);

grass.position.y = 0.9;
grass.receiveShadow = true;
scene.add(grass);

// FUNCTION: CREATE PALM TREE
function createPalmTree(x, z, scale = 1) {
    const tree = new THREE.Group();

    const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.3, 3, 6),
        new THREE.MeshStandardMaterial({ color: 0x87552d })
    );

    trunk.position.y = 2.3;
    trunk.castShadow = true;
    tree.add(trunk);

    const leafMaterial = new THREE.MeshStandardMaterial({
        color: 0x268b45,
        flatShading: true
    });

    for (let i = 0; i < 6; i++) {
        const leaf = new THREE.Mesh(
            new THREE.ConeGeometry(0.5, 3, 4),
            leafMaterial
        );

        const angle = (i / 6) * Math.PI * 2;

        leaf.position.set(
            Math.cos(angle) * 1.1,
            3.7,
            Math.sin(angle) * 1.1
        );

        leaf.rotation.z = -Math.cos(angle) * 0.8;
        leaf.rotation.x = Math.sin(angle) * 0.8;

        leaf.castShadow = true;
        tree.add(leaf);
    }

    tree.position.set(x, 0.9, z);
    tree.scale.setScalar(scale);

    scene.add(tree);
}

// CREATE PALM TREES
createPalmTree(-3, -2, 1.1);
createPalmTree(3, -3, 0.9);
createPalmTree(-4, 2, 0.8);
createPalmTree(4, 2, 1);

// FUNCTION: CREATE ROCK
function createRock(x, z, scale) {
    const rock = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.8, 0),
        new THREE.MeshStandardMaterial({ color: 0x777777 })
    );

    rock.position.set(x, 1, z);
    rock.scale.setScalar(scale);
    rock.castShadow = true;

    scene.add(rock);
}

// CREATE ROCKS
createRock(-5, 0, 1);
createRock(5, -1, 0.8);
createRock(2, 4, 0.7);

// FUNCTION: CREATE TREASURE CHEST
function createChest(x, z) {
    const chest = new THREE.Group();

    const wood = new THREE.MeshStandardMaterial({
        color: 0x754321
    });

    const gold = new THREE.MeshStandardMaterial({
        color: 0xffc300,
        metalness: 0.5,
        roughness: 0.4
    });

    const base = new THREE.Mesh(
        new THREE.BoxGeometry(1.5, 0.8, 1),
        wood
    );

    base.position.y = 0.5;
    chest.add(base);

    const lid = new THREE.Mesh(
        new THREE.BoxGeometry(1.5, 0.2, 1),
        wood
    );

    lid.position.y = 1;
    chest.add(lid);

    const lock = new THREE.Mesh(
        new THREE.BoxGeometry(0.2, 0.3, 0.08),
        gold
    );

    lock.position.set(0, 0.7, 0.54);
    chest.add(lock);

    chest.position.set(x, 0.9, z);
    chest.castShadow = true;

    scene.add(chest);
}

createChest(0, 3);

// ANIMATION
function animate() {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
}

animate();

// RESIZE
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );
});
