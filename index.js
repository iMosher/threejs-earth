import * as THREE from "three";
import { OrbitControls } from 'jsm/controls/OrbitControls.js';

//Scene setup
const width = window.innerWidth;
const height = window.innerHeight;
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(width, height);
document.body.appendChild(renderer.domElement);
const fov = 75; //degrees
const aspectRatio = width / height;
const nearPlane = 0.1; //distance from the camera to the near plane anything closer will not be rendered
const farPlane = 100; //distance from the camera to the far plane
const camera = new THREE.PerspectiveCamera(
  fov,
  aspectRatio,
  nearPlane,
  farPlane
);
camera.position.z = 2;
const scene = new THREE.Scene();


//adding controls
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.03;
controls.enableZoom = true;

const earthGroup = new THREE.Group();
earthGroup.rotation.z = -23.4 * Math.PI / 180;

//geometry
const earthGeometry = new THREE.IcosahedronGeometry(1, 12

);
const loader = new THREE.TextureLoader();
//material
const earthMaterial = new THREE.MeshStandardMaterial({ 
  map: loader.load("./assets/textures/8081_earthmap10k.jpg"),
 });

const earthMesh = new THREE.Mesh(earthGeometry, earthMaterial);
earthGroup.add(earthMesh);
scene.add(earthGroup);



//lighting setup
//const hemiLight = new THREE.HemisphereLight(0x0099ff, 0xaa5500, 1);
const ambientLight = new THREE.AmbientLight(0xffffff, 1);
scene.add(ambientLight);


function animate(t =0) {
  requestAnimationFrame(animate);
  earthGroup.rotation.y =t * 0.0001;
  renderer.render(scene, camera);
  controls.update();
}
animate();