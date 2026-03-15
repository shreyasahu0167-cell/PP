const scene = new THREE.Scene();

scene.background = new THREE.Color("#05051a");

const camera = new THREE.PerspectiveCamera(
75,
window.innerWidth/window.innerHeight,
0.1,
1000
);

camera.position.set(0,2,6);

const renderer = new THREE.WebGLRenderer({
canvas:document.querySelector("#scene"),
antialias:true
});

renderer.setSize(window.innerWidth,window.innerHeight);

document.body.appendChild(renderer.domElement);



/* LIGHT */

const light = new THREE.PointLight(0xb48cff,2,100);

light.position.set(0,5,5);

scene.add(light);



/* FLOOR */

const floor = new THREE.Mesh(

new THREE.PlaneGeometry(50,50),

new THREE.MeshStandardMaterial({
color:"#0a0a2a"
})

);

floor.rotation.x = -Math.PI/2;

scene.add(floor);



/* CORE ZONE */

const core = new THREE.Mesh(

new THREE.TorusGeometry(1,0.3,16,100),

new THREE.MeshStandardMaterial({
color:"#b48cff",
emissive:"#7c4dff"
})

);

core.position.set(0,2,0);

scene.add(core);



/* PROJECT ZONE TERRAIN */

const terrain = new THREE.Mesh(

new THREE.PlaneGeometry(10,10,32,32),

new THREE.MeshStandardMaterial({
color:"#1c1c4d",
wireframe:true
})

);

terrain.position.set(-15,0,0);

terrain.rotation.x = -Math.PI/2;

scene.add(terrain);



/* DESIGN GALLERY WALL */

const gallery = new THREE.Mesh(

new THREE.BoxGeometry(6,4,0.2),

new THREE.MeshStandardMaterial({
color:"#2a2a6f"
})

);

gallery.position.set(15,2,0);

scene.add(gallery);



/* WEB PREVIEW SCREENS */

const screen = new THREE.Mesh(

new THREE.BoxGeometry(4,2.5,0.1),

new THREE.MeshStandardMaterial({
color:"#000000",
emissive:"#111"
})

);

screen.position.set(0,2,-15);

scene.add(screen);



/* ACHIEVEMENT HALL */

const plaque = new THREE.Mesh(

new THREE.BoxGeometry(2,1,0.2),

new THREE.MeshStandardMaterial({
color:"#b48cff",
transparent:true,
opacity:0.7
})

);

plaque.position.set(0,2,15);

scene.add(plaque);



/* CAMERA TRANSITIONS */

function goCore(){

gsap.to(camera.position,{x:0,y:2,z:6,duration:2})

}

function goMap(){

gsap.to(camera.position,{x:-15,y:3,z:6,duration:2})

}

function goDesign(){

gsap.to(camera.position,{x:15,y:2,z:6,duration:2})

}

function goWeb(){

gsap.to(camera.position,{x:0,y:3,z:-10,duration:2})

}

function goAchievements(){

gsap.to(camera.position,{x:0,y:2,z:10,duration:2})

}



/* LOOP */

function animate(){

requestAnimationFrame(animate);

core.rotation.y +=0.01;

renderer.render(scene,camera);

}

animate();
