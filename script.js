let scene, camera, renderer, player;
let bullets = [];
let health = 100;
let ammo = 30;
let kills = 0;

function startGame() {

  document.querySelector(".menu").style.display = "none";

  // Scene
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0B0F1A);

  // Camera
  camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  camera.position.set(0, 5, 10);

  // Renderer
  renderer = new THREE.WebGLRenderer({
    canvas: document.getElementById("gameCanvas")
  });
  renderer.setSize(window.innerWidth, window.innerHeight);

  // Light
  const light = new THREE.DirectionalLight(0xffffff, 1);
  light.position.set(10, 20, 10);
  scene.add(light);

  // Ground
  const groundGeometry = new THREE.PlaneGeometry(200, 200);
  const groundMaterial = new THREE.MeshStandardMaterial({ color: 0x222222 });
  const ground = new THREE.Mesh(groundGeometry, groundMaterial);
  ground.rotation.x = -Math.PI / 2;
  scene.add(ground);

  // Player
  const geometry = new THREE.BoxGeometry(1, 2, 1);
  const material = new THREE.MeshStandardMaterial({ color: 0x00F0FF });
  player = new THREE.Mesh(geometry, material);
  player.position.y = 1;
  scene.add(player);

  // Controls
  document.addEventListener("keydown", movePlayer);
  document.addEventListener("click", shoot);

  updateHUD();
  animate();
}

function movePlayer(event) {
  const speed = 0.5;

  if (event.key === "w") player.position.z -= speed;
  if (event.key === "s") player.position.z += speed;
  if (event.key === "a") player.position.x -= speed;
  if (event.key === "d") player.position.x += speed;

  // Reload
  if (event.key === "r") {
    ammo = 30;
    updateHUD();
  }
}

function shoot() {

  if (ammo <= 0) return;

  ammo--;
  updateHUD();

  const bulletGeometry = new THREE.SphereGeometry(0.2, 8, 8);
  const bulletMaterial = new THREE.MeshBasicMaterial({ color: 0xFF3C00 });
  const bullet = new THREE.Mesh(bulletGeometry, bulletMaterial);

  bullet.position.copy(player.position);
  scene.add(bullet);
  bullets.push(bullet);
}

function animate() {
  requestAnimationFrame(animate);

  bullets.forEach((bullet, index) => {
    bullet.position.z -= 1;

    // Remove bullet if too far
    if (bullet.position.z < -200) {
      scene.remove(bullet);
      bullets.splice(index, 1);
    }
  });

  renderer.render(scene, camera);
}

function updateHUD() {
  document.getElementById("health").innerText = "HP: " + health;
  document.getElementById("ammo").innerText = "Ammo: " + ammo;
  document.getElementById("kills").innerText = "Kills: " + kills;
}
