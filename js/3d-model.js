import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';
import { GLTFLoader } from 'https://unpkg.com/three@0.160.0/examples/jsm/loaders/GLTFLoader.js';

document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('hero-3d-container');
    if (!container) return;

    // 1. Scene setup
    const scene = new THREE.Scene();
    
    // 2. Camera
    const camera = new THREE.PerspectiveCamera(35, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.set(0, 1.5, 8); // positioned to capture a car beautifully

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // 4. Cinematic Lighting (Red & Dark)
    // Very low ambient light for dark shadows
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2); 
    scene.add(ambientLight);

    // Strong red rim light representing the brand
    const redRimLight = new THREE.DirectionalLight(0xc41230, 8.0);
    redRimLight.position.set(-5, 4, -5);
    scene.add(redRimLight);

    // Neutral white fill light to show geometry
    const whiteFillLight = new THREE.DirectionalLight(0xffffff, 2.0);
    whiteFillLight.position.set(5, 3, 5);
    scene.add(whiteFillLight);

    // Deep red underglow
    const redGlowLight = new THREE.PointLight(0xc41230, 25.0, 15);
    redGlowLight.position.set(0, -1.5, 0);
    scene.add(redGlowLight);

    // 5. Model Loading
    const loader = new GLTFLoader();
    let modelGroup = new THREE.Group();
    scene.add(modelGroup);
    let loadedModel = null;

    // Attempt to load 'assets/car.glb'
    // If you add a 'car.glb' file to the 'assets' folder, it will load here.
    loader.load(
        'assets/car.glb',
        (gltf) => {
            loadedModel = gltf.scene;
            
            // Center the model
            const box = new THREE.Box3().setFromObject(loadedModel);
            const center = box.getCenter(new THREE.Vector3());
            loadedModel.position.x += (loadedModel.position.x - center.x);
            loadedModel.position.y += (loadedModel.position.y - center.y);
            loadedModel.position.z += (loadedModel.position.z - center.z);
            
            // Add a luxury dark metallic material to all meshes if needed,
            // or just use original materials. We'll use original for realism.
            
            modelGroup.add(loadedModel);
        },
        undefined,
        (error) => {
            console.log('No 3D car model found at "assets/car.glb". Utilizing sleek abstract placeholder.');
            
            // Fallback: A sleek abstract shape representing the "1of1" theme
            const geometry = new THREE.TorusKnotGeometry(1.2, 0.4, 256, 32);
            const material = new THREE.MeshPhysicalMaterial({
                color: 0x050505,
                metalness: 0.95,
                roughness: 0.1,
                clearcoat: 1.0,
                clearcoatRoughness: 0.05
            });
            loadedModel = new THREE.Mesh(geometry, material);
            modelGroup.add(loadedModel);
        }
    );

    // 6. Resize handler
    window.addEventListener('resize', () => {
        if (!container) return;
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });

    // 7. Cinematic Animation Loop
    const clock = new THREE.Clock();
    
    function animate() {
        requestAnimationFrame(animate);

        if (modelGroup) {
            // Constant elegant cinematic turntable spin
            modelGroup.rotation.y -= 0.003; 
            
            const time = clock.getElapsedTime();
            // Extremely subtle natural breathing/hovering effect
            modelGroup.position.y = Math.sin(time * 1.2) * 0.05; 
        }

        renderer.render(scene, camera);
    }
    
    animate();
});
