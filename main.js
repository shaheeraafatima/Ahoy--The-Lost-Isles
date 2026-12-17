
import * as THREE from 'three';

// Create the scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);

// Camera
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.set(0, 8, 15);
camera.lookAt(0, 0, 0);

// Renderer
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

document.getElementById('game-container').appendChild(renderer.domElement);

// Lighting
const sunlight = new THREE.DirectionalLight(0xffffff, 2);
sunlight.position.set(10, 20, 10);
scene.add(sunlight);

scene.add(new THREE.AmbientLight(0xffffff, 1));

// Ocean
const oceanGeometry = new THREE.PlaneGeometry(200, 200);
const oceanMaterial = new THREE.MeshStandardMaterial({
    color: 0x168aad,
    roughness: 0.8
});

const ocean = new THREE.Mesh(oceanGeometry, oceanMaterial);
ocean.rotation.x = -Math.PI / 2;
ocean.position.y = -0.5;
scene.add(ocean);

// Island sand
const sand = new THREE.Mesh(
    new THREE.CylinderGeometry(7, 8, 1.5, 8),
    new THREE.MeshStandardMaterial({ color: 0xd9a441 })
);

sand.position.y = 0;
scene.add(sand);

// Island grass
const grass = new THREE.Mesh(
    new THREE.CylinderGeometry(6.5, 7, 0.3, 8),
    new THREE.MeshStandardMaterial({ color: 0x4f9d69 })
);

grass.position.y = 0.9;
scene.add(grass);

// Animation
function animate() {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
}

animate();

// Responsive screen
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
