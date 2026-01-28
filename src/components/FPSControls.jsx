import React, { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import gsap from 'gsap'

export default function FPSControls({ enabled, currentView, projects, speed = 12, isMobile }) {
    const { camera } = useThree()
    const velocity = useRef(new THREE.Vector3())
    const direction = useRef(new THREE.Vector3())
    const keys = useRef({})

    // Referencias para rotación por mouse
    const isMouseDown = useRef(false)
    const lastMousePos = useRef({ x: 0, y: 0 })

    // Referencias para transiciones automáticas
    const lookAtPos = useRef(new THREE.Vector3(0, 1.6, -5))
    const isAutoMoving = useRef(false)
    const timelineRef = useRef(null)

    const rotateSpeed = 2.4
    const mouseSensitivity = 0.003

    // --- Efecto para Transiciones ---
    useEffect(() => {
        console.log("FPSControls: Solicitud de vista ->", currentView);
        console.log("FPSControls: Proyectos disponibles ->", projects?.length);

        if (timelineRef.current) {
            console.log("FPSControls: Matando timeline previo");
            timelineRef.current.kill();
        }

        isAutoMoving.current = true;
        let targetPos, targetLookAt;

        if (currentView === 'home') {
            // Distancia de 10.8 calibrada manualmente por el usuario para vista mobile perfecta
            targetPos = { x: 0, y: 1.7, z: isMobile ? 10.8 : 10 };
            targetLookAt = { x: 0, y: isMobile ? 2.1 : 1.6, z: -5 };
        } else {
            const project = projects.find(p => p.id === currentView);
            if (project) {
                console.log("FPSControls: Proyecto encontrado ->", project.title);
                const isLeft = project.pos[0] < 0;
                const distance = isMobile ? 1.8 : 1.5;
                targetPos = { x: isLeft ? distance : -distance, y: 3.2, z: project.pos[2] };
                targetLookAt = { x: project.pos[0], y: 3.2, z: project.pos[2] };
            } else {
                console.warn("FPSControls: Proyecto NO encontrado para ID:", currentView);
            }
        }

        if (targetPos && targetLookAt) {
            console.log("FPSControls: Iniciando animación a", targetPos);

            // Inicializar lookAtPos con un punto frente a la cámara actual
            const currentDirection = new THREE.Vector3();
            camera.getWorldDirection(currentDirection);
            const currentLookAt = new THREE.Vector3().copy(camera.position).add(currentDirection.multiplyScalar(5));
            lookAtPos.current.copy(currentLookAt);

            timelineRef.current = gsap.timeline({
                onComplete: () => {
                    isAutoMoving.current = false;
                    console.log("FPSControls: Animación finalizada");
                }
            });

            timelineRef.current.to(camera.position, {
                x: targetPos.x,
                y: targetPos.y,
                z: targetPos.z,
                duration: 2.0,
                ease: 'power2.inOut'
            });

            timelineRef.current.to(lookAtPos.current, {
                x: targetLookAt.x,
                y: targetLookAt.y,
                z: targetLookAt.z,
                duration: 2.0,
                ease: 'power2.inOut'
            }, 0);
        } else {
            console.log("FPSControls: No hay objetivos válidos, cancelando auto-movimiento");
            isAutoMoving.current = false;
        }
    }, [currentView, camera, projects])

    useFrame((state, delta) => {
        if (isAutoMoving.current) {
            camera.lookAt(lookAtPos.current)
            return
        }

        if (!enabled) return

        const moveSpeed = speed * delta
        const currentRotateSpeed = rotateSpeed * delta

        // Giro teclado
        if (keys.current['ArrowLeft'] || keys.current['KeyA']) {
            camera.rotation.y += currentRotateSpeed
        }
        if (keys.current['ArrowRight'] || keys.current['KeyD']) {
            camera.rotation.y -= currentRotateSpeed
        }

        // Movimiento WASD
        direction.current.set(0, 0, 0)
        if (keys.current['KeyW'] || keys.current['ArrowUp']) direction.current.z -= 1
        if (keys.current['KeyS'] || keys.current['ArrowDown']) direction.current.z += 1

        if (direction.current.length() > 0) {
            direction.current.normalize()
            const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion)
            forward.y = 0
            forward.normalize()
            velocity.current.set(0, 0, 0).addScaledVector(forward, -direction.current.z * moveSpeed)
            camera.position.add(velocity.current)
        }

        camera.position.y = 1.7
    })

    useEffect(() => {
        // Fijar orden de rotación YXZ para comportamiento FPS (Yaw antes que Pitch)
        // Esto evita el efecto de "ladeo" al mirar hacia las paredes.
        camera.rotation.order = 'YXZ'

        const handleKeyDown = (e) => { keys.current[e.code] = true }
        const handleKeyUp = (e) => { keys.current[e.code] = false }

        const handleMouseDown = (e) => {
            if (!enabled) return
            isMouseDown.current = true
            lastMousePos.current = { x: e.clientX, y: e.clientY }
        }

        const handleMouseUp = () => { isMouseDown.current = false }

        const handleMouseMove = (e) => {
            if (!isMouseDown.current || !enabled || isAutoMoving.current) return

            const deltaX = e.clientX - lastMousePos.current.x
            const deltaY = e.clientY - lastMousePos.current.y

            camera.rotation.y -= deltaX * mouseSensitivity
            camera.rotation.x -= deltaY * mouseSensitivity

            // Limitar rotación vertical (pitch) a aprox 80 grados
            camera.rotation.x = Math.max(-1.4, Math.min(1.4, camera.rotation.x))

            // Asegurar que no hay ladeo (roll)
            camera.rotation.z = 0

            lastMousePos.current = { x: e.clientX, y: e.clientY }
        }

        window.addEventListener('keydown', handleKeyDown)
        window.addEventListener('keyup', handleKeyUp)
        window.addEventListener('mousedown', handleMouseDown)
        window.addEventListener('mouseup', handleMouseUp)
        window.addEventListener('mousemove', handleMouseMove)

        return () => {
            window.removeEventListener('keydown', handleKeyDown)
            window.removeEventListener('keyup', handleKeyUp)
            window.removeEventListener('mousedown', handleMouseDown)
            window.removeEventListener('mouseup', handleMouseUp)
            window.removeEventListener('mousemove', handleMouseMove)
        }
    }, [enabled, camera])

    return null
}
