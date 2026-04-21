import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
gsap.registerPlugin(ScrollTrigger);


// CRIANDO CENÁRIO
const cena = new THREE.Scene();

// CRIANDO CÂMERA -> FOV da câmera (40), perspectiva da câmera (altura por largura da janela), o quão perto os objetos não serão renderizados (0.1), o quão longe os objetos não serão renderizados (1000).
const camera = new THREE.PerspectiveCamera(
    40,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camera.position.z = 10;

// RENDERIZADOR -> WEBGL
const renderizador = new THREE.WebGLRenderer({ alpha: true }); // renderizador do WEBGL, o alpha:true faz o cenário ser transparente
renderizador.setSize(window.innerWidth, window.innerHeight); // setando o tamanho do renderizador para o máximo de altura e largura da tela
document.querySelector(".estrela").appendChild(renderizador.domElement) // selecionando a div "estrela" e renderizando domElement nela, que é o canvas
console.log(document.querySelector(".estrela"));

// ILUMINAÇÃO
const luzAmbiente = new THREE.AmbientLight("white", 0.7);
const luzDirecional = new THREE.DirectionalLight("blue", 1);

cena.add(luzAmbiente, luzDirecional);

// IMPORTAR A ESTRELA
let estrela;
//let mixer;
const loader = new GLTFLoader();
loader.load("./assets/cute_little_star.glb", (estrelaObjeto) => {

    /* -------> ISTO SÓ SERVE SE O OBJETO TIVER ANIMAÇÃO, MAS COMO O MEU NÃO TEM, FICA ASSIM MESMO!
    const estrelaAnimacao = estrelaObjeto.animations[0];
    // MIXER --> Controlador de reprodução
    mixer = new THREE.AnimationMixer(estrela);
    mixer.clipAction(abelhaAnimacao).play()
    */
    console.log(estrelaObjeto)
    estrela = estrelaObjeto.scene;
    cena.add(estrela);
    estrela.position.z = 0;
    estrela.position.x = 2.5;
    estrela.position.y = -1.2;
    estrela.rotation.y = 3
    estrela.rotation.z = 0.5
    rotacionar_estrela()
    estrela_sec3(); 
})






function animar_linguagens() {
    let timeline = gsap.timeline({
        scrollTrigger: {
            trigger: '.sec2',
            start: 'top top',
            end: '+=150',
            scrub: 4, // smooth scrubbing, takes 1 second to "catch up" to the scrollbar
        }
    });
    timeline.to("#html", {
        x: -100,
        duration: 1
    })
        .to("#js", {
            x: -200,
            duration: 3
        })
        .to("#react", {
            x: -300,
            duration: 3
        })
        .to("#python", {
            x: -400,
            duration: 3
        })
        .to("#net", {
            x: -500,
            duration: 3
        })
        .to("#lua", {
            x: -600,
            duration: 3
        })
}
/*                    <h3 id="html">HTML/CSS</h3>
                    <h3 id="js">JavaScript/TypeScript</h3>
                    <h3 id="react">React</h3>
                    <h3 id="python">Python</h3>
                    <h3 id=".net">.NET/C#</h3>
                    <h3 id="lua">Lua</h3>*/

function rotacionar_estrela() {
    
    gsap.to(estrela.position, {
        x: -2,
        z: 3,
        duration: 3,
        scrollTrigger: {
            start: "10% 80%",
            end: "40% 40%",
            scrub: 2
        }
    })


    gsap.to(estrela.rotation, {
        y: .5,
        duration: 3,
        scrollTrigger: {
            start: "10% 40%",
            end: "30% 30%",
            scrub: 1
        }
    });
}


function imagem() {
    gsap.timeline({
        scrollTrigger: {
            trigger: '.sec4',
            start: 'top top',
            end: '+=1000',
            pin: true,
            scrub: true,
        },
    })
    .to('.mask', {
        scale: 8, // 🔥 EXPANDE O BURACO
        transformOrigin: 'center center',
        ease: 'power1.inOut',
    })
    .to('img', {
        scale: 1.5,
        ease: 'power1.inOut',
    }, "<");
}
// ANIMAÇÃO
function animar() {
    // if (mixer) mixer.update(0.01) --> Velocidade da animação com segurança para leitura assíncrona
    requestAnimationFrame(animar);
    renderizador.render(cena, camera)
}
animar()
animar_linguagens()
imagem()