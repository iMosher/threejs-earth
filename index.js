import * as THREE from "three";
import { OrbitControls } from 'jsm/controls/OrbitControls.js';

//Scene setup
const width = window.innerWidth;
const height = window.innerHeight;
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(width, height);
document.body.appendChild(renderer.domElement); //canvas
const fov = 75; //degrees
const aspectRatio = width / height;
const nearPlane = 0.1; //min render distance
const farPlane = 100; //max render distance
const camera = new THREE.PerspectiveCamera(
  fov,
  aspectRatio,
  nearPlane,
  farPlane
);
camera.position.z = 2;
const scene = new THREE.Scene();

const loader = new THREE.TextureLoader();

//adding controls
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.03;
controls.enableZoom = true;

//Earth Group
const earthGroup = new THREE.Group();
earthGroup.rotation.z = -23.4 * Math.PI / 180;
const earthGeometry = new THREE.IcosahedronGeometry(1, 12);
const earthMaterial = new THREE.MeshStandardMaterial({ 
  map: loader.load("./assets/textures/8081_earthmap10k.jpg"),
 });
const earthMesh = new THREE.Mesh(earthGeometry, earthMaterial);
earthGroup.add(earthMesh);

scene.add(earthGroup);



//lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 1);
scene.add(ambientLight);


function animate(t =0) {
  requestAnimationFrame(animate);
  earthGroup.rotation.y =t * 0.0001;
  renderer.render(scene, camera);
  controls.update();
}
animate();