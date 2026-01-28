import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'

export default function MatrixBackground() {
    const groupRef = useRef()

    // Generar posiciones y propiedades aleatorias para las partículas
    const particles = useMemo(() => {
        const temp = []
        const chars = ['0', '1']
        const colors = ['#00ff41', '#00ffff', '#00aa33']

        for (let i = 0; i < 800; i++) {
            temp.push({
                char: chars[Math.floor(Math.random() * chars.length)],
                position: [
                    (Math.random() - 0.5) * 100,  // x: -50 a 50
                    (Math.random() - 0.5) * 60,   // y: -30 a 30
                    (Math.random() - 0.5) * 200   // z: -100 a 100
                ],
                color: colors[Math.floor(Math.random() * colors.length)],
                opacity: Math.random() * 0.6 + 0.2, // 0.2 a 0.8
                speed: Math.random() * 0.3 + 0.1,   // velocidad de caída
                rotationSpeed: (Math.random() - 0.5) * 0.02,
                scale: Math.random() * 0.5 + 0.3    // 0.3 a 0.8
            })
        }
        return temp
    }, [])

    useFrame((state, delta) => {
        if (!groupRef.current) return

        // Animar cada partícula
        groupRef.current.children.forEach((child, i) => {
            const particle = particles[i]

            // Movimiento hacia abajo (efecto Matrix)
            child.position.y -= particle.speed * delta * 10

            // Reset cuando sale del área visible
            if (child.position.y < -40) {
                child.position.y = 40
                child.position.x = (Math.random() - 0.5) * 100
                child.position.z = (Math.random() - 0.5) * 200
            }

            // Rotación sutil
            child.rotation.y += particle.rotationSpeed
        })
    })

    return (
        <group ref={groupRef}>
            {particles.map((particle, i) => (
                <Text
                    key={i}
                    position={particle.position}
                    fontSize={particle.scale}
                    color={particle.color}
                    anchorX="center"
                    anchorY="middle"
                    fillOpacity={particle.opacity}
                >
                    {particle.char}
                </Text>
            ))}
        </group>
    )
}
