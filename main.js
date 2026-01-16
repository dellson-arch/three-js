import * as THREE from 'three';

const scene = new THREE.Scene() //bas ek scene ban gya

const camera = new THREE.PerspectiveCamera(75 , window.innerWidth / window.innerHeight , 0.1 , 1000 ) //isse ek camera a jayega scene me ab perspectivecamera me aspect ratio ki jarurat kyu padti hai ki hamara camera jo hai wo kis aspect ratio me cheezon ko dekhega 
scene.add(camera)

camera.position.z = 5;

/* MESH => {shape & Material} */

const cubeGeometry = new THREE.BoxGeometry(1,1,1)
const cubeMaterial = new THREE.MeshStandardMaterial({
    color:  0xFF0000 //humesa hex format me color jayegi
})

const cube = new THREE.Mesh(cubeGeometry , cubeMaterial)
scene.add(cube)

const light = new THREE.DirectionalLight(0xFFFFFF , 1) //color and intensity mangti hai
light.position.x = 4
light.position.y = 4 
light.position.z = 4
scene.add(light)


//ab aayega renderer ab samjho ek directional light koi direction se aa rahi hai and then wo object se takrati hai and then wo camera pe reflect hoti hai toh in sabki calculations hoti hai and then ek image banata hai and hume show kar deta hai ab show karne ke liye bhi wo ek html element ka use karega toh yahi calculation hamare liye renderer kar ke deti hai

const renderer = new THREE.WebGLRenderer({ antialias: true }) //1sec me 16 calculations kar raha hota hai ki light aayi image se takrai and then camera pe image show ho raha hai
renderer.setSize(window.innerWidth , window.innerHeight)

document.body.appendChild(renderer.domElement) //ye jo humara renderer rahega ye jitni bhi cheeze calculate karega jaise light is direction se aayi hai object pe takrai and then ek image banayi toh jo bhi image wo banayi wo hume ek domElement pe dikha deta hai toh wo domElement ko hume bas apne html pe add karna rehta hai . Ab renderer ko ye calculations baar baar karni rehti hai matlab agar world hai and usme objects hai then humesa wo object (still) ek jaisa toh rahega nii na wo kabhi na kabhi toh idhar udhar move hoga that's why renderer ko ye calculations baar baar karni rehni padti hai

function animate(){
    cube.rotation.y += 0.01;
    cube.rotation.x += 0.01;
    renderer.render(scene , camera) //jab bhi ye render function call hota hai wo calculation karne start kar deta hai 
}

renderer.setAnimationLoop(animate) //ab ye is function ko baar baar call karta rahega and jo bhi calculations ki output rahegi wo usko perfectly show kar dega


