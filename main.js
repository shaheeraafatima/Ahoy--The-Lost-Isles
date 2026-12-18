import * as THREE from 'three';

// SCENE
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);

// CAMERA
const camera = new THREE.PerspectiveCamera(
    65, window.innerWidth / window.innerHeight, 0.1, 1000
);

// RENDERER
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
document.getElementById('game-container').appendChild(renderer.domElement);

// LIGHTING
const sunlight = new THREE.DirectionalLight(0xffffff, 2);
sunlight.position.set(10, 20, 10);
sunlight.castShadow = true;
scene.add(sunlight);
scene.add(new THREE.AmbientLight(0xffffff, 1));

// OCEAN
const ocean = new THREE.Mesh(
    new THREE.PlaneGeometry(200, 200),
    new THREE.MeshStandardMaterial({ color: 0x168aad })
);
ocean.rotation.x = -Math.PI / 2;
ocean.position.y = -0.5;
scene.add(ocean);

// ISLAND
const sand = new THREE.Mesh(
    new THREE.CylinderGeometry(7, 8, 1.5, 8),
    new THREE.MeshStandardMaterial({ color: 0xd9a441 })
);
sand.position.y = 0;
scene.add(sand);

const grass = new THREE.Mesh(
    new THREE.CylinderGeometry(6.5, 7, 0.3, 8),
    new THREE.MeshStandardMaterial({ color: 0x4f9d69 })
);
grass.position.y = 0.9;
scene.add(grass);

function createJungleIsland(x, z) {
    const island = new THREE.Group();

    // Sandy base
    const sand = new THREE.Mesh(
        new THREE.CylinderGeometry(7, 8, 1.5, 8),
        new THREE.MeshStandardMaterial({ color: 0xc99b55 })
    );
    sand.position.y = 0;
    island.add(sand);

    // Green grass
    const grass = new THREE.Mesh(
        new THREE.CylinderGeometry(6.5, 7, 0.3, 8),
        new THREE.MeshStandardMaterial({ color: 0x286b38 })
    );
    grass.position.y = 0.9;
    island.add(grass);

    island.position.set(x, 0, z);
    scene.add(island);

    return island;
}

const jungleIsland = createJungleIsland(40, 0);
//Jungle Trees

function createJungleTree(x, z, island) {
    const tree = new THREE.Group();

    const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.25, 0.4, 3, 6),
        new THREE.MeshStandardMaterial({ color: 0x57351f })
    );
    trunk.position.y = 2;
    tree.add(trunk);

    const leaves = new THREE.Mesh(
        new THREE.ConeGeometry(1.5, 3, 6),
        new THREE.MeshStandardMaterial({ color: 0x14532d })
    );
    leaves.position.y = 4;
    tree.add(leaves);

    tree.position.set(x, 1, z);
    island.add(tree);
}

createJungleTree(-2, -2, jungleIsland);
createJungleTree(2, -2, jungleIsland);
createJungleTree(-3, 2, jungleIsland);
createJungleTree(3, 2, jungleIsland);
createJungleTree(0, 0, jungleIsland);


// PALM TREES
function createPalmTree(x, z, scale = 1) {
    const tree = new THREE.Group();

    const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.3, 3, 6),
        new THREE.MeshStandardMaterial({ color: 0x87552d })
    );
    trunk.position.y = 2.3;
    tree.add(trunk);

    for (let i = 0; i < 6; i++) {
        const leaf = new THREE.Mesh(
            new THREE.ConeGeometry(0.5, 3, 4),
            new THREE.MeshStandardMaterial({ color: 0x268b45 })
        );

        const angle = i / 6 * Math.PI * 2;
        leaf.position.set(
            Math.cos(angle) * 1.1,
            3.7,
            Math.sin(angle) * 1.1
        );
        leaf.rotation.z = -Math.cos(angle) * 0.8;
        leaf.rotation.x = Math.sin(angle) * 0.8;
        tree.add(leaf);
    }

    tree.position.set(x, 0.9, z);
    tree.scale.setScalar(scale);
    scene.add(tree);
}

createPalmTree(-3, -2, 1.1);
createPalmTree(3, -3, 0.9);
createPalmTree(-4, 2, 0.8);
createPalmTree(4, 2, 1);

// ROCKS
function createRock(x, z, scale) {
    const rock = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.8, 0),
        new THREE.MeshStandardMaterial({ color: 0x777777 })
    );
    rock.position.set(x, 1, z);
    rock.scale.setScalar(scale);
    scene.add(rock);
}

createRock(-5, 0, 1);
createRock(5, -1, 0.8);
createRock(2, 4, 0.7);

// TREASURE CHEST

let chest;
let chestLid;
let chestOpened = false;
let coins = 0;
let collectibleCoins = [];
let shipBoarded = false;
let shipSailing = false;
function createChest(x, z) {
    chest = new THREE.Group();

    const wood = new THREE.MeshStandardMaterial({
        color: 0x754321
    });

    const gold = new THREE.MeshStandardMaterial({
        color: 0xffc300,
        metalness: 0.5
    });

    const base = new THREE.Mesh(
        new THREE.BoxGeometry(1.5, 0.8, 1),
        wood
    );

    base.position.y = 0.5;
    chest.add(base);

    chestLid = new THREE.Group();

    const lid = new THREE.Mesh(
        new THREE.BoxGeometry(1.5, 0.2, 1),
        wood
    );

    lid.position.y = 0;
    chestLid.add(lid);

    chestLid.position.set(0, 0.9, -0.5);
    chest.add(chestLid);

    const lock = new THREE.Mesh(
        new THREE.BoxGeometry(0.2, 0.3, 0.08),
        gold
    );

    lock.position.set(0, 0.7, 0.54);
    chest.add(lock);

    chest.position.set(x, 0.9, z);
    scene.add(chest);
}

function createShip() {
    const ship = new THREE.Group();

    // Ship materials
    const wood = new THREE.MeshStandardMaterial({
        color: 0x6b351c,
        roughness: 0.9
    });

    const darkWood = new THREE.MeshStandardMaterial({
        color: 0x3b2015
    });

    const sailMaterial = new THREE.MeshStandardMaterial({
        color: 0xf5e6c8,
        side: THREE.DoubleSide
    });

    // Main hull
    const hull = new THREE.Mesh(
        new THREE.BoxGeometry(2.5, 0.7, 5),
        wood
    );
    hull.position.y = 0.3;
    ship.add(hull);

    // Front pointed bow
    const bow = new THREE.Mesh(
        new THREE.ConeGeometry(1.25, 1.5, 4),
        wood
    );
    bow.rotation.x = Math.PI / 2;
    bow.position.set(0, 0.3, -2.7);
    ship.add(bow);

    // Deck
    const deck = new THREE.Mesh(
        new THREE.BoxGeometry(2.3, 0.15, 4.5),
        darkWood
    );
    deck.position.y = 0.7;
    ship.add(deck);

    // Mast
    const mast = new THREE.Mesh(
        new THREE.CylinderGeometry(0.09, 0.12, 4, 8),
        darkWood
    );
    mast.position.set(0, 2.7, 0);
    ship.add(mast);
    
// STEERING WHEEL
const wheelGroup = new THREE.Group();

const wheelMaterial = new THREE.MeshStandardMaterial({
    color: 0x4a2815
});

// Outer wheel
const wheelRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.4, 0.055, 8, 12),
    wheelMaterial
);
wheelGroup.add(wheelRing);

// Centre
const wheelCenter = new THREE.Mesh(
    new THREE.CylinderGeometry(0.09, 0.09, 0.12, 8),
    wheelMaterial
);
wheelCenter.rotation.x = Math.PI / 2;
wheelGroup.add(wheelCenter);

// Wheel spokes
for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;

    const spoke = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, 0.85, 0.06),
        wheelMaterial
    );

    spoke.rotation.z = angle;
    wheelGroup.add(spoke);
}

// Position at the rear of the ship
wheelGroup.position.set(0, 1.5, 1.7);
wheelGroup.rotation.x = Math.PI / 2;

ship.add(wheelGroup);

    // Sail
    const sail = new THREE.Mesh(
        new THREE.PlaneGeometry(2.2, 2.5),
        sailMaterial
    );
    sail.position.set(0, 2.8, 0);
    ship.add(sail);

    // Flag
    const flag = new THREE.Mesh(
        new THREE.BoxGeometry(0.8, 0.4, 0.05),
        new THREE.MeshStandardMaterial({ color: 0x202020 })
    );
    flag.position.set(0.4, 4.65, 0);
    ship.add(flag);

    // Position the ship near the beach
     ship.position.set(7.5, 0.2, -1);

    scene.add(ship);

    return ship;
}

const pirateShip = createShip();


createChest(0, 3);

function addChestTreasure() {
    const goldMaterial = new THREE.MeshStandardMaterial({
        color: 0xffd700,
        metalness: 0.5,
        roughness: 0.3,
        emissive: 0x664400
    });

    for (let i = 0; i < 12; i++) {
        const coin = new THREE.Mesh(
            new THREE.CylinderGeometry(0.13, 0.13, 0.07, 12),
            goldMaterial
        );

        // Position relative to the chest
        coin.position.set(
            (Math.random() - 0.5) * 0.8,
            0.72 + Math.random() * 0.12,
            (Math.random() - 0.5) * 0.55
        );

        // Coins lie flat
        coin.rotation.x = Math.PI / 2;

        chest.add(coin);
    }
}

function createCollectibleCoins() {
    const positions = [
        [-3, 2],
        [3, 1],
        [-2, -4],
        [4, -2],
        [1, -3]
    ];

    positions.forEach(([x, z]) => {
        const coin = new THREE.Mesh(
            new THREE.CylinderGeometry(0.25, 0.25, 0.08, 12),
            new THREE.MeshStandardMaterial({
                color: 0xffd700,
                metalness: 0.7,
                roughness: 0.3
            })
        );

        coin.position.set(x, 1.2, z);
        coin.rotation.x = Math.PI / 2;

        scene.add(coin);
        collectibleCoins.push(coin);
    });
}

createCollectibleCoins();
// ==================================
// PIRATE CHARACTER
// ==================================

const pirate = new THREE.Group();

const skin = new THREE.MeshStandardMaterial({ color: 0xd9a06c });
const shirt = new THREE.MeshStandardMaterial({ color: 0x9e3030 });
const pants = new THREE.MeshStandardMaterial({ color: 0x26364a });
const boots = new THREE.MeshStandardMaterial({ color: 0x49301e });
const black = new THREE.MeshStandardMaterial({ color: 0x252525 });

// BODY
const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.8, 1, 0.45), shirt
);
body.position.y = 1.5;
pirate.add(body);

// HEAD
const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.35, 8, 8), skin
);
head.position.y = 2.25;
pirate.add(head);

// PIRATE HAT
const hat = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 0.4, 0.18, 8), black
);
hat.position.y = 2.62;
pirate.add(hat);

// HAT TOP
const hatTop = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.28, 0.35, 8), black
);
hatTop.position.y = 2.85;
pirate.add(hatTop);

// LEGS
const legs = [];

for (let i = 0; i < 2; i++) {
    const leg = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, 0.75, 0.3), pants
    );
    leg.position.set(i === 0 ? -0.22 : 0.22, 0.63, 0);
    pirate.add(leg);
    legs.push(leg);

    const boot = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.2, 0.4), boots
    );
    boot.position.set(i === 0 ? -0.22 : 0.22, 0.2, 0.05);
    pirate.add(boot);
}

// ARMS

const arms = [];

for (let i = 0; i < 2; i++) {
    const arm = new THREE.Mesh(
        new THREE.BoxGeometry(0.25, 0.85, 0.3),
        shirt
    );

    arm.position.set(
        i === 0 ? -0.55 : 0.55,
        1.5,
        0
    );

    pirate.add(arm);
    arms.push(arm);
}

// PLACE PIRATE
pirate.position.set(0, 1.05, -2);
scene.add(pirate);

// ==================================
// PLAYER MOVEMENT
// ==================================

const keys = {};

window.addEventListener('keydown', (event) => {
    keys[event.key.toLowerCase()] = true;
});

window.addEventListener('keyup', (event) => {
    keys[event.key.toLowerCase()] = false;
});


window.addEventListener('keydown', (event) => {
    if (event.key.toLowerCase() === 'e' && !event.repeat) {

        if (chestOpened) return;

        const distance = pirate.position.distanceTo(
            chest.position
        );

        if (distance < 3) {
            chestOpened = true;

            // Open chest
            chestLid.rotation.x = -Math.PI / 2;

            // Add visible gold treasure
            addChestTreasure();

            // Reward
            coins += 100;

            document.getElementById('coin-counter').textContent =
                `🪙 Gold: ${coins}`;

            document.getElementById('interaction-message').textContent =
                'Treasure discovered! +100 Gold';
        }
    }
});



window.addEventListener('keydown', (event) => {
    if (event.key.toLowerCase() !== 'e' || event.repeat) return;

    // UNBOARD THE SHIP
if (shipBoarded) {

    // Check distance from the island centre
    const distanceFromIsland = Math.sqrt(
        pirateShip.position.x ** 2 +
        pirateShip.position.z ** 2
    );

    // Don't allow unboarding in deep ocean
    if (distanceFromIsland > 9) {
        document.getElementById('interaction-message').textContent =
            'Sail closer to the island to unboard!';
        return;
    }

    shipBoarded = false;

    // Move pirate towards the island
    const direction = new THREE.Vector3(
        -pirateShip.position.x,
        0,
        -pirateShip.position.z
    ).normalize();

    pirate.position.set(
        pirateShip.position.x + direction.x * 2,
        1.05,
        pirateShip.position.z + direction.z * 2
    );

    document.getElementById('interaction-message').textContent =
        'You left the ship!';

    return;
}


    // BOARD THE SHIP
    const distance = pirate.position.distanceTo(
        pirateShip.position
    );

    if (distance < 6) {
        shipBoarded = true;

       const deckOffset = new THREE.Vector3(0.65, 0, 0.8);

deckOffset.applyAxisAngle(
    new THREE.Vector3(0, 1, 0),
    pirateShip.rotation.y
);

pirate.position.set(
    pirateShip.position.x + deckOffset.x,
    0.9,
    pirateShip.position.z + deckOffset.z
);

pirate.rotation.y = pirateShip.rotation.y;

        document.getElementById('interaction-message').textContent =
            'You boarded the ship!';
    }
});


const clock = new THREE.Clock();

function updatePlayer(delta) {
    const speed = 5;
  
if (shipBoarded) {
    const shipSpeed = 4;
    const turnSpeed = 1.5;

    // Turn the ship
    if (keys['a']) {
        pirateShip.rotation.y += turnSpeed * delta;
    }

    if (keys['d']) {
        pirateShip.rotation.y -= turnSpeed * delta;
    }

    // Calculate the direction the ship is facing
    const forward = new THREE.Vector3(0, 0, -1);

    forward.applyAxisAngle(
        new THREE.Vector3(0, 1, 0),
        pirateShip.rotation.y
    );

    // Move forward or backward in the facing direction
    if (keys['w']) {
        pirateShip.position.addScaledVector(
            forward,
            shipSpeed * delta
        );
    }

    if (keys['s']) {
        pirateShip.position.addScaledVector(
            forward,
            -shipSpeed * delta
        );
    }

    // Keep pirate aboard
    pirate.position.set(
        pirateShip.position.x,
        0.9,
        pirateShip.position.z
    );

    return;
}

    let moveX = 0;
    let moveZ = 0;

    if (keys['w']) moveZ -= 1;
    if (keys['s']) moveZ += 1;
    if (keys['a']) moveX -= 1;
    if (keys['d']) moveX += 1;

    const movement = new THREE.Vector3(moveX, 0, moveZ);

    if (movement.length() > 0) {
        movement.normalize();

        pirate.position.addScaledVector(movement, speed * delta);

        pirate.rotation.y = Math.atan2(
            movement.x, movement.z
        );

        // Simple walking animation
        const walk = Math.sin(performance.now() * 0.01) * 0.4;
        legs[0].rotation.x = walk;
        legs[1].rotation.x = -walk;
    } else {
        legs[0].rotation.x = 0;
        legs[1].rotation.x = 0;
    }

    // Keep pirate on the island
    const distance = Math.sqrt(
        pirate.position.x ** 2 + pirate.position.z ** 2
    );

   if (!shipBoarded && distance > 5.5) {
    pirate.position.setLength(5.5);
}
    // Check collectible coin distances
collectibleCoins.forEach((coin, index) => {
    coin.rotation.y += delta * 2;

    const distance = pirate.position.distanceTo(coin.position);

    if (distance < 1.2) {
        scene.remove(coin);
        collectibleCoins.splice(index, 1);

        coins += 10;

        document.getElementById('coin-counter').textContent =
            `🪙 Gold: ${coins}`;
    }
});
}

// ==================================
// THIRD-PERSON CAMERA
// ==================================

const cameraOffset = new THREE.Vector3(0, 6, 9);

function updateCamera() {
    const targetPosition = pirate.position.clone().add(cameraOffset);

    camera.position.lerp(targetPosition, 0.08);
    camera.lookAt(
        pirate.position.x,
        pirate.position.y + 1,
        pirate.position.z
    );
}

// GAME LOOP
function animate() {
    requestAnimationFrame(animate);

    const delta = Math.min(clock.getDelta(), 0.05);

    updatePlayer(delta);
    updateCamera();

  if (shipBoarded) {
    document.getElementById('interaction-message').textContent =
        'You boarded the ship! Ready to sail!';
} else if (!chestOpened) {
    const distance = pirate.position.distanceTo(chest.position);

    document.getElementById('interaction-message').textContent =
        distance < 3 ? 'Press E to open treasure chest' : '';
}

   if (shipBoarded) {
    pirateShip.position.y = 0.2 + Math.sin(performance.now() * 0.002) * 0.12;
}
if (shipBoarded) {
    const sailingMotion = Math.sin(performance.now() * 0.003) * 0.12;

    arms[0].rotation.z = sailingMotion;
    arms[1].rotation.z = -sailingMotion;

    body.rotation.z = sailingMotion * 0.3;
} else {
    arms[0].rotation.z = 0;
    arms[1].rotation.z = 0;
    body.rotation.z = 0;
}
    renderer.render(scene, camera);
}

animate();

// RESIZE
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
