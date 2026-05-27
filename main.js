import * as THREE from 'https://unpkg.com/three@0.154.0/build/three.module.js';

// Escena
const scene = new THREE.Scene();

// Cámara
const camera = new THREE.PerspectiveCamera(
75,
window.innerWidth / window.innerHeight,
0.1,
1000
);

// Render
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Luz
const light = new THREE.DirectionalLight(0xffffff, 2);
light.position.set(5, 5, 5);
scene.add(light);

// Clase Icosaedro
class Icosaedro {

constructor(x, y, speedX, speedY){

const geometry = new THREE.IcosahedronGeometry(1);
const material = new THREE.MeshStandardMaterial({
color: Math.random() * 0xffffff,
flatShading: true // apariencia tipo dado
});

this.mesh = new THREE.Mesh(geometry, material);
this.mesh.position.set(x, y, 0);

this.speedX = speedX;
this.speedY = speedY;

this.radius = 1; // para colisión
this.originalColor = this.mesh.material.color.getHex();
this.flash = 0;

scene.add(this.mesh);

}

update(){

// movimiento
this.mesh.position.x += this.speedX;
this.mesh.position.y += this.speedY;

// rebote con paredes
if(this.mesh.position.x > 5 || this.mesh.position.x < -5){
this.speedX *= -1;
}

if(this.mesh.position.y > 3 || this.mesh.position.y < -3){
this.speedY *= -1;
}

// rotación tipo dado
this.mesh.rotation.x += 0.02;
this.mesh.rotation.y += 0.02;

// flash azul
if(this.flash > 0){
this.mesh.material.color.set(0x0000FF);
this.flash--;
}else{
this.mesh.material.color.set(this.originalColor);
}

}

checkCollision(other){

let dx = this.mesh.position.x - other.mesh.position.x;
let dy = this.mesh.position.y - other.mesh.position.y;

let distance = Math.sqrt(dx*dx + dy*dy);

if(distance < this.radius + other.radius){

// flash visual
this.flash = 10;
other.flash = 10;

// rebote (intercambio de velocidades)
let tempX = this.speedX;
let tempY = this.speedY;

this.speedX = other.speedX;
this.speedY = other.speedY;

other.speedX = tempX;
other.speedY = tempY;

}

}

}

// Crear objetos
const objetos = [];

objetos.push(new Icosaedro(-3, 0, 0.03, 0.02));
objetos.push(new Icosaedro(0, 1, -0.02, 0.025));
objetos.push(new Icosaedro(3, -1, 0.015, -0.02));

// Cámara
camera.position.z = 8;

// Animación
function animate(){

requestAnimationFrame(animate);

// actualizar
objetos.forEach(obj => obj.update());

// colisiones
for(let i=0;i<objetos.length;i++){
for(let j=i+1;j<objetos.length;j++){
objetos[i].checkCollision(objetos[j]);
}
}

renderer.render(scene, camera);

}
animate();
