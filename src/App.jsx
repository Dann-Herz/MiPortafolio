import React, { Suspense, useState, useRef, useEffect, useMemo } from 'react'
import { Canvas, useThree, useFrame } from '@react-three/fiber'
import { Text, Float, ContactShadows, Environment, Html } from '@react-three/drei'
import * as THREE from 'three'
import gsap from 'gsap'
import { PROFILE, PROJECTS as PROJECT_DATA, GIMP_SUITE, VARIADOS_SUITE, EXPERIENCE, SKILLS, EDUCATION, ACHIEVEMENTS, LANGUAGES, DIPLOMAS_DATA } from './data/profile'
import MatrixBackground from './components/MatrixBackground'
import FPSControls from './components/FPSControls'
import { useTexture } from '@react-three/drei'

// --- Utilidades de Audio ---
const transitionSound = new Audio('/assets/sonidos/futuristic-ui-click-davies-aguirre-2-2-00-01.mp3');
const clickSound = new Audio('/assets/sonidos/futuristic-ui-digital-click-davies-aguirre-1-00-00.mp3');

const playTransition = () => {
    transitionSound.currentTime = 0;
    transitionSound.play().catch(e => console.log("Audio play failed", e));
};

const playClick = () => {
    clickSound.currentTime = 0;
    clickSound.play().catch(e => console.log("Audio play failed", e));
};

// --- Datos Dinámicos ---
// --- Componentes de Soporte ---
function DiplomaLienzo({ url }) {
    const texture = useTexture(url)
    // Usamos meshBasicMaterial para que la imagen se vea tal cual es, sin sombras ni tintes beige del environment
    return <meshBasicMaterial map={texture} />
}

// --- Componentes ---

function MarbleFloor() {
    const tiles = useMemo(() => {
        const list = []
        for (let z = -80; z < 20; z += 5) {
            for (let x = -6; x < 6; x += 2) {
                list.push({
                    position: [x + 1, 0, z + 2.5],
                    color: (Math.abs(x + z) % 10 === 0) ? '#0a0a0a' : '#1a1a1a',
                    scale: [1.98, 0.05, 4.98]
                })
            }
        }
        return list
    }, [])

    return (
        <group>
            {tiles.map((tile, i) => (
                <mesh key={i} position={tile.position}>
                    <boxGeometry args={tile.scale} />
                    <meshStandardMaterial
                        color={tile.color}
                        roughness={0.3}
                        metalness={0.6}
                        emissive={tile.color}
                        emissiveIntensity={0.1}
                    />
                </mesh>
            ))}
        </group>
    )
}



function Artwork({ project, onSelect, isActive, selectedSubId, onSubSelect, isMobile }) {
    const subList = project.isGimpSuite
        ? project.gimpData.plugins
        : (project.isVariadosSuite ? project.variadosData.plugins : (project.isAccreditations ? DIPLOMAS_DATA.map((d, i) => ({ ...d, id: `dip${i}`, type: 'diploma' })) : null))

    const isHorizontal = project.rot[1] !== 0; // Para saber si el cuadro está de lado
    const artworkScale = isMobile ? 0.7 : 1;
    const sidePanelOffset = isMobile ? 3.5 : 3.6;

    const activeData = project.isGimpSuite
        ? project.gimpData.plugins.find(p => p.id === selectedSubId)
        : (project.isVariadosSuite ? project.variadosData.plugins.find(p => p.id === selectedSubId) : (project.isAccreditations ? subList?.find(s => s.id === selectedSubId) : project))

    const isDiploma = project.isAccreditations && activeData?.image

    return (
        <group position={project.pos} rotation={project.rot} scale={artworkScale}>
            {/* Marco Elegante */}
            <mesh position={[0, 0, 0]}>
                <boxGeometry args={[4.2, 3.2, 0.15]} />
                <meshStandardMaterial color="#000" metalness={1} roughness={0.1} />
            </mesh>

            {/* Lienzo Principal */}
            <mesh
                position={[0, 0, 0.1]}
                onClick={(e) => { e.stopPropagation(); onSelect(project.id) }}
                onPointerOver={() => (document.body.style.cursor = 'pointer')}
                onPointerOut={() => (document.body.style.cursor = 'auto')}
            >
                <planeGeometry args={[3.6, 2.6]} />
                {isDiploma ? (
                    <DiplomaLienzo url={activeData.image} />
                ) : (
                    <meshStandardMaterial
                        color={project.color}
                        emissive={project.color}
                        emissiveIntensity={isActive ? 0.4 : 0}
                    />
                )}
                {!isDiploma && (
                    <Text position={[0, 0.2, 0.01]} fontSize={isActive ? 0.18 : 0.25} color="white" fontWeight="bold" maxWidth={3}>
                        {project.isGimpSuite || project.isVariadosSuite || project.isAccreditations ? activeData?.name : project.title}
                    </Text>
                )}
                {(project.isGimpSuite || project.isVariadosSuite) && (
                    <Text position={[0, -0.8, 0.01]} fontSize={0.06} color="#00ffff" opacity={0.6}>
                        {activeData?.file}
                    </Text>
                )}
            </mesh>

            {/* Selector Lateral */}
            {(project.isGimpSuite || project.isVariadosSuite || project.isAccreditations) && subList && (
                <group position={isMobile ? [0, -0.9, 0.01] : [-sidePanelOffset, 0.2, 0.01]} scale={isMobile ? 0.55 : 1}>
                    <Text position={[0, 1.6, 0]} fontSize={isMobile ? 0.22 : 0.16} color="#00ffff" fontWeight="bold">
                        {project.isGimpSuite ? 'SELECT_GIMP_TOOL' : (project.isVariadosSuite ? 'SELECT_LOGISTICS_IA' : 'SELECT_CERTIFICATE')}
                    </Text>
                    <group position={[0, 1.2, 0]}>
                        {(() => {
                            const maxVisible = 10
                            const currentIndex = subList.findIndex(item => item.id === selectedSubId)
                            const startIdx = Math.max(0, Math.min(subList.length - maxVisible, currentIndex - 5))
                            return subList.slice(startIdx, startIdx + maxVisible).map((item, idx) => (
                                <mesh
                                    key={item.id}
                                    position={[0, -idx * 0.24, 0]}
                                    onClick={(e) => { e.stopPropagation(); onSubSelect(item.id); onSelect(project.id) }}
                                    onPointerOver={() => (document.body.style.cursor = 'pointer')}
                                    onPointerOut={() => (document.body.style.cursor = 'auto')}
                                >
                                    <planeGeometry args={[2.0, 0.22]} />
                                    <meshStandardMaterial
                                        color={selectedSubId === item.id ? "#00ffff" : "#050505"}
                                        emissive="#00ffff"
                                        emissiveIntensity={selectedSubId === item.id ? 0.6 : 0.05}
                                        transparent
                                        opacity={0.95}
                                    />
                                    <Text position={[0, 0, 0.01]} fontSize={0.07} color={selectedSubId === item.id ? "#000" : "#fff"} maxWidth={1.8} fontWeight="bold">
                                        {item.name}
                                    </Text>
                                </mesh>
                            ))
                        })()}
                    </group>
                </group>
            )}

            {/* Ficha Técnica Integrada */}
            <group position={isMobile ? [0, 1.4, 0.01] : [sidePanelOffset, 0, 0.01]} scale={isMobile ? 0.55 : 1}>
                <mesh position={[0, 0, 0]}>
                    <planeGeometry args={[3.2, 4.4]} />
                    <meshStandardMaterial color="#ffffff" emissive="#00ffff" emissiveIntensity={0.05} transparent opacity={1} />
                </mesh>
                {/* Borde Resaltado */}
                <mesh position={[0, 0, -0.01]}>
                    <planeGeometry args={[3.3, 4.5]} />
                    <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={1} />
                </mesh>

                <Text position={[0, 1.8, 0.02]} fontSize={0.22} color="#000" fontWeight="bold" maxWidth={2.9} anchorY="top">
                    {project.isGimpSuite ? 'PLUGIN_SPEC' : (project.isVariadosSuite ? 'AUTOMATION_SPEC' : (project.isAccreditations ? 'VERIFIED_DIPLOMA' : 'PROJECT_DOSSIER'))}
                </Text>
                <Text position={[0, 1.3, 0.02]} fontSize={0.16} color="#006666" fontWeight="bold" maxWidth={2.8} anchorY="top">
                    {activeData?.title || activeData?.name}
                </Text>
                <Text position={[0, 1.0, 0.02]} fontSize={0.10} color="#333" maxWidth={2.8} anchorY="top" fontWeight="bold">
                    {activeData?.year || project.year} • {activeData?.type?.toUpperCase() || project.technologies?.join(' • ')}
                </Text>
                <Text position={[0, 0.4, 0.02]} fontSize={0.13} color="#222" maxWidth={2.7} textAlign="left" anchorY="top" lineHeight={1.5}>
                    {activeData?.description || `Verified professional accreditation file: ${activeData?.file}`}
                </Text>
                {(project.features || activeData?.features) && (
                    <Text position={[0, -0.8, 0.02]} fontSize={0.10} color="#444" maxWidth={2.7} textAlign="left" anchorY="top" lineHeight={1.4} fontWeight="bold">
                        DETAILS: {(activeData?.features || project.features).join(' • ')}
                    </Text>
                )}
                <Text position={[0, -1.8, 0.02]} fontSize={0.08} color="#000" fontWeight="bold" maxWidth={3} anchorY="bottom">
                    {activeData?.file ? `INTERNAL_CODE_${activeData?.file.split('.')[0].toUpperCase()}` : (project.repo ? `REPO: ${project.repo}` : `Developer: Daniel Hernández © 2026`)}
                </Text>
            </group>

            <spotLight position={[0, 5, 4]} angle={0.4} penumbra={1} intensity={isActive ? 3 : 0.8} castShadow />
        </group>
    )
}

function InstructionPanel({ isMobile }) {
    if (isMobile) return null; // Ocultar en móvil para limpiar la vista
    return (
        <group position={[-2.4, 1.9, 6.2]}> {/* Elevado un poco más */}
            <mesh>
                <boxGeometry args={[0.95, 1.28, 0.05]} /> {/* Ajustado al contenido 400x540 */}
                <meshStandardMaterial color="#000" emissive="#000" metalness={0} roughness={1} />
            </mesh>
            <mesh position={[0, 0, 0.026]}>
                <planeGeometry args={[0.92, 1.25]} />
                <meshStandardMaterial color="#000" />
                <Html
                    transform
                    distanceFactor={0.8}
                    style={{
                        width: '400px',
                        height: '540px',
                        background: '#000', // Negro sólido
                        border: '2px solid #00ffff',
                        color: '#00ffff',
                        fontFamily: 'monospace',
                        padding: '25px 30px',
                        userSelect: 'none',
                        pointerEvents: 'none'
                    }}
                >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', height: '100%' }}>
                        <div style={{ borderBottom: '1px solid #00ffff', paddingBottom: '12px' }}>
                            <h2 style={{ fontSize: '1.4rem', margin: 0, letterSpacing: '1px' }}>HOW_TO_NAVIGATE</h2>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <p style={{ margin: 0, fontSize: '1.1rem' }}>▷ SELECT: Direct node interaction.</p>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <span style={{ fontSize: '1.6rem' }}>▲ ▼ ◄ ►</span>
                                <span style={{ fontSize: '1.1rem' }}>KEYBOARD: Navigation.</span>
                            </div>
                            <p style={{ margin: 0, fontSize: '1.1rem' }}>▷ [DRAG_CLIC]: Orbit View.</p>
                        </div>
                        <div style={{ marginTop: 'auto', borderTop: '1px solid #00ffff33', paddingTop: '8px' }}>
                            <p style={{ margin: 0, opacity: 0.6, fontSize: '0.8rem' }}>STATUS: SYSTEM_READY</p>
                        </div>
                    </div>
                </Html>
            </mesh>
        </group>
    )
}

function DigitalScreen({ onNavigate, isMobile, projects }) {
    const [view, setView] = useState('menu')

    const safeSetView = (newView) => {
        playClick();
        setView(newView);
    }

    const screenScale = isMobile ? 1.25 : 1;
    const screenPosition = isMobile ? [0, 1.9, 6] : [0, 1.9, 6];

    return (
        <group position={screenPosition} scale={screenScale}>
            <group rotation={[0, 0, 0]}>
                <mesh>
                    <boxGeometry args={[1.8, 3.2, 0.1]} />
                    <meshStandardMaterial color="#000" metalness={0} roughness={1} />
                </mesh>
                <mesh position={[0, 0, 0.051]}>
                    <planeGeometry args={[1.7, 3.1]} />
                    <meshStandardMaterial color="#000" />
                    <Html
                        transform
                        distanceFactor={0.8}
                        position={[0, 0, 0.01]}
                        style={{
                            width: '740px',
                            height: '1350px',
                            background: '#000',
                            border: '4px solid #00ffff',
                            color: '#00ffff',
                            fontFamily: 'monospace',
                            padding: '40px', // Homogéneo en los 4 lados
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center', // Asegura centrado vertical perfecto
                            overflowY: 'hidden',
                            userSelect: 'none'
                        }}
                    >
                        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                            <div style={{ marginBottom: isMobile ? '20px' : '40px', paddingBottom: '10px', textAlign: 'center' }}>
                                <h1 style={{ fontSize: isMobile ? '2.5rem' : '3.2rem', margin: 0, letterSpacing: '2px' }}>
                                    {view === 'menu' ? (isMobile ? 'DANN_HERZ' : 'DANIEL_HERNÁNDEZ') : view.toUpperCase()}
                                </h1>
                            </div>

                            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: isMobile ? '20px' : '35px', paddingBottom: '40px' }}>
                                {view === 'menu' && (
                                    <>
                                        <div onClick={() => safeSetView('projects')} style={{ cursor: 'pointer', fontSize: isMobile ? '2.2rem' : '3rem', padding: '10px', border: '1px solid transparent' }} onMouseEnter={(e) => e.target.style.border = '1px solid #00ffff'} onMouseLeave={(e) => e.target.style.border = '1px solid transparent'}>▷ PROJECTS</div>
                                        <div style={{ paddingLeft: '35px', display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '-20px', marginBottom: '20px' }}>
                                            <div onClick={() => onNavigate('p0')} style={{ cursor: 'pointer', fontSize: isMobile ? '1.2rem' : '1.4rem', opacity: 1, color: '#00ffff' }}>└─ GIMP_AUTOMATION</div>
                                            <div onClick={() => onNavigate('p6')} style={{ cursor: 'pointer', fontSize: isMobile ? '1.2rem' : '1.4rem', opacity: 1, color: '#00ffff' }}>└─ PUBLISHER [NEW]</div>
                                            <div onClick={() => onNavigate('p2')} style={{ cursor: 'pointer', fontSize: isMobile ? '1.2rem' : '1.4rem', opacity: 1, color: '#00ffff' }}>└─ LOGISTICS_IA</div>
                                        </div>
                                        <div onClick={() => safeSetView('cv')} style={{ cursor: 'pointer', fontSize: isMobile ? '2.2rem' : '3rem', padding: '10px' }}>▷ CV_FILES</div>
                                        <div onClick={() => safeSetView('articles')} style={{ cursor: 'pointer', fontSize: isMobile ? '2.2rem' : '3rem', padding: '10px' }}>▷ ARTICLES_DB</div>
                                        <div onClick={() => onNavigate('p5')} style={{ cursor: 'pointer', fontSize: isMobile ? '2.2rem' : '3rem', padding: '10px' }}>▷ ACCREDITATIONS</div>
                                        <div onClick={() => safeSetView('contact')} style={{ cursor: 'pointer', fontSize: isMobile ? '2.2rem' : '3rem', padding: '10px', marginBottom: '20px' }}>▷ CONTACT_LINK</div>
                                    </>
                                )}

                                {view === 'accreditations' && (
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                        <div style={{ padding: '15px', border: '1px solid #00ffff66', background: '#00ffff11' }}>
                                            <p style={{ margin: '0 0 10px 0', fontSize: '1.4rem', fontWeight: 'bold' }}>CERTIFICATIONS & DIPLOMAS</p>
                                            <ul style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>
                                                {ACHIEVEMENTS.map((ach, i) => (
                                                    <li key={i} style={{ marginBottom: '10px' }}>{ach}</li>
                                                ))}
                                            </ul>
                                        </div>
                                        <p style={{ opacity: 0.6, fontSize: '0.9rem' }}>// DIGITAL_FILES: DIPLOMAS_Y_RECONOCIMIENTOS/</p>
                                        <div onClick={() => safeSetView('menu')} style={{ color: '#ff00ff', cursor: 'pointer', marginTop: '30px', fontSize: '1.2rem' }}>[BACK]</div>
                                    </div>
                                )}

                                {view === 'projects' && (
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                        <div style={{ overflowY: 'auto', maxHeight: '500px', display: 'flex', flexDirection: 'column', gap: '15px', paddingRight: '10px' }}>
                                            {projects.map(p => (
                                                <div key={p.id} onClick={() => onNavigate(p.id)} style={{ cursor: 'pointer', padding: '15px', border: '1px solid #00ffff66', fontSize: isMobile ? '1.2rem' : '1.4rem', background: '#00ffff11' }}>
                                                    {p.title}
                                                </div>
                                            ))}
                                        </div>
                                        <div onClick={() => safeSetView('menu')} style={{ color: '#ff00ff', cursor: 'pointer', marginTop: '30px', fontSize: '1.2rem' }}>[BACK_TO_ROOT]</div>
                                    </div>
                                )}

                                {view === 'cv' && (
                                    <div style={{ fontSize: isMobile ? '1.4rem' : '1.6rem', lineHeight: '1.7' }}>
                                        <p style={{ fontSize: isMobile ? '1.6rem' : '1.8rem', marginBottom: '5px' }}><strong>{PROFILE.name}</strong></p>
                                        <p style={{ opacity: 0.8, marginBottom: '15px' }}>{PROFILE.title}</p>
                                        <div style={{ height: isMobile ? '400px' : '500px', overflowY: 'auto', border: '1px solid #00ffff33', padding: '15px', marginTop: '10px' }}>
                                            <p style={{ color: '#00ffff', fontWeight: 'bold', marginBottom: '10px' }}>EXPERIENCE</p>
                                            {EXPERIENCE.map((exp, i) => (
                                                <div key={exp.id} style={{ marginBottom: '15px', paddingBottom: '10px', borderBottom: i < EXPERIENCE.length - 1 ? '1px solid #00ffff22' : 'none' }}>
                                                    <p style={{ fontWeight: 'bold' }}>{exp.role}</p>
                                                    <p style={{ opacity: 0.7, fontSize: '1.3rem' }}>{exp.company} • {exp.period}</p>
                                                    <ul style={{ marginTop: '5px', paddingLeft: '20px', fontSize: '1.15rem' }}>
                                                        {exp.achievements.slice(0, 2).map((ach, j) => (
                                                            <li key={j} style={{ marginBottom: '3px' }}>{ach}</li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            ))}
                                            <p style={{ color: '#00ffff', fontWeight: 'bold', marginTop: '15px', marginBottom: '10px' }}>SKILLS</p>
                                            <p style={{ fontSize: '1.3rem' }}>
                                                <strong>Languages:</strong> {SKILLS.languages.join(', ')}<br />
                                                <strong>Frameworks:</strong> {SKILLS.frameworks.join(', ')}<br />
                                                <strong>Specialties:</strong> AI-assisted development, Automated testing, Security analysis
                                            </p>
                                            <p style={{ color: '#00ffff', fontWeight: 'bold', marginTop: '15px', marginBottom: '10px' }}>EDUCATION</p>
                                            <p style={{ fontSize: '1.3rem' }}>
                                                {EDUCATION.degree} - {EDUCATION.institution} ({EDUCATION.period})
                                            </p>
                                            <p style={{ color: '#00ffff', fontWeight: 'bold', marginTop: '15px', marginBottom: '10px' }}>ACHIEVEMENTS</p>
                                            <ul style={{ paddingLeft: '20px', fontSize: '1.3rem' }}>
                                                {ACHIEVEMENTS.map((ach, i) => (
                                                    <li key={i} style={{ marginBottom: '3px' }}>{ach}</li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div onClick={() => safeSetView('menu')} style={{ fontSize: '1.3rem', color: '#ff00ff', cursor: 'pointer', marginTop: isMobile ? '10px' : '30px' }}>[CLOSE_EXPEDIENTE]</div>
                                    </div>
                                )}

                                {view === 'contact' && (
                                    <div style={{ fontSize: isMobile ? '1.8rem' : '1.3rem', gap: '15px', display: 'flex', flexDirection: 'column' }}>
                                        <p>📧 {PROFILE.email}</p>
                                        <p>📱 {PROFILE.phone}</p>
                                        <p>📍 {PROFILE.location}</p>
                                        <p style={{ fontSize: isMobile ? '1.5rem' : '1rem', opacity: 0.7, marginTop: '10px' }}>
                                            Languages: {LANGUAGES.map(l => l.name).join(', ')}
                                        </p>
                                        <div onClick={() => safeSetView('menu')} style={{ color: '#ff00ff', cursor: 'pointer', marginTop: '30px', fontSize: '1.6rem' }}>[EXIT_LINK]</div>
                                    </div>
                                )}

                                {view === 'articles' && (
                                    <div style={{ fontSize: '1.5rem' }}>
                                        <p>[RECORDS_EMPTY]</p>
                                        <div onClick={() => safeSetView('menu')} style={{ color: '#ff00ff', cursor: 'pointer', marginTop: '30px', fontSize: '1.2rem' }}>[BACK]</div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </Html>
                </mesh>
            </group>
        </group>
    )
}



export default function App() {
    const [currentView, setView] = useState('home')
    const [selectedSubId, setSelectedSubId] = useState(null)
    const [isMobile, setIsMobile] = useState(window.innerWidth < 1100)

    // --- Configuración de Galería Responsiva ---
    // Puedes ajustar el 'hallwaySpacing' para cambiar la distancia entre cuadros en la galería
    const hallwaySpacing = isMobile ? 13 : 15;

    const PROJECTS = useMemo(() => [
        {
            id: 'p1',
            title: PROJECT_DATA[0].title,
            description: PROJECT_DATA[0].description,
            color: PROJECT_DATA[0].color,
            technologies: PROJECT_DATA[0].technologies,
            year: PROJECT_DATA[0].year,
            repo: PROJECT_DATA[0].repo,
            features: PROJECT_DATA[0].features,
            pos: [-5.4, 3, -hallwaySpacing],
            rot: [0, Math.PI / 2, 0]
        },
        {
            id: 'p0',
            title: GIMP_SUITE.title,
            description: GIMP_SUITE.description,
            color: GIMP_SUITE.color,
            technologies: GIMP_SUITE.technologies,
            year: GIMP_SUITE.year,
            isGimpSuite: true,
            gimpData: GIMP_SUITE,
            pos: [5.4, 3, -hallwaySpacing * 2],
            rot: [0, -Math.PI / 2, 0]
        },
        {
            id: 'p2',
            title: VARIADOS_SUITE.title,
            description: VARIADOS_SUITE.description,
            color: VARIADOS_SUITE.color,
            technologies: VARIADOS_SUITE.technologies,
            year: VARIADOS_SUITE.year,
            isVariadosSuite: true,
            variadosData: VARIADOS_SUITE,
            pos: [-5.4, 3, -hallwaySpacing * 3],
            rot: [0, Math.PI / 2, 0]
        },
        {
            id: 'p3',
            title: PROJECT_DATA[2].title,
            description: PROJECT_DATA[2].description,
            color: PROJECT_DATA[2].color,
            technologies: PROJECT_DATA[2].technologies,
            year: PROJECT_DATA[2].year,
            pos: [5.4, 3, -hallwaySpacing * 3],
            rot: [0, -Math.PI / 2, 0]
        },
        {
            id: 'p4',
            title: PROJECT_DATA[3].title,
            description: PROJECT_DATA[3].description,
            color: PROJECT_DATA[3].color,
            technologies: PROJECT_DATA[3].technologies,
            year: PROJECT_DATA[3].year,
            pos: [5.4, 3, -hallwaySpacing * 4],
            rot: [0, -Math.PI / 2, 0]
        },
        {
            id: 'p5',
            title: 'Accreditations',
            description: 'Complete repository of 40+ professional software development diplomas, certifications, and international science awards. Verified by industry standards.',
            color: '#ff00ff',
            technologies: ['Certifications', 'Diplomas', 'Awards'],
            year: '2017-2026',
            isAccreditations: true,
            pos: [-5.4, 3, -hallwaySpacing * 5],
            rot: [0, Math.PI / 2, 0]
        },
        {
            id: 'p6',
            title: PROJECT_DATA[4].title,
            description: PROJECT_DATA[4].description,
            color: PROJECT_DATA[4].color,
            technologies: PROJECT_DATA[4].technologies,
            year: PROJECT_DATA[4].year,
            repo: PROJECT_DATA[4].repo,
            features: PROJECT_DATA[4].features,
            pos: [5.4, 3, -hallwaySpacing * 5],
            rot: [0, -Math.PI / 2, 0]
        },
    ], [isMobile, hallwaySpacing]);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 1100);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const safeSetView = (id) => {
        playTransition();
        setView(id);
    }

    // Lógica de Navegación por Scroll/Teclado
    const lastScrollTime = useRef(0)
    useEffect(() => {
        const handleNavigation = (direction) => {
            const now = Date.now()
            if (now - lastScrollTime.current < 150) return // Throttle de 150ms para suavidad
            lastScrollTime.current = now

            const project = PROJECTS.find(p => p.id === currentView)
            if (!project) return

            const subList = project.isGimpSuite
                ? project.gimpData.plugins
                : (project.isVariadosSuite ? project.variadosData.plugins : (project.isAccreditations ? DIPLOMAS_DATA.map((d, i) => ({ id: `dip${i}`, image: d.image })) : null))

            if (!subList) return

            const currentIndex = subList.findIndex(item => item.id === selectedSubId)
            let nextIndex = currentIndex + direction

            if (nextIndex >= subList.length) nextIndex = 0
            if (nextIndex < 0) nextIndex = subList.length - 1

            const nextSub = subList[nextIndex]
            setSelectedSubId(nextSub.id)
            playClick();

            // Pre-load neighboring textures to reduce flicker
            if (nextSub.image) {
                useTexture.preload(nextSub.image)
                const neighborIdx = (nextIndex + direction) % subList.length
                const targetNeighbor = subList[neighborIdx >= 0 ? neighborIdx : subList.length - 1]
                if (targetNeighbor.image) useTexture.preload(targetNeighbor.image)
            }
        }

        const onWheel = (e) => {
            if (currentView !== 'home') {
                handleNavigation(e.deltaY > 0 ? 1 : -1)
            }
        }

        const onKeyDown = (e) => {
            if (currentView !== 'home') {
                if (e.key === 'ArrowDown' || e.key === 'ArrowRight') handleNavigation(1)
                if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') handleNavigation(-1)
            }
        }

        window.addEventListener('wheel', onWheel)
        window.addEventListener('keydown', onKeyDown)
        return () => {
            window.removeEventListener('wheel', onWheel)
            window.removeEventListener('keydown', onKeyDown)
        }
    }, [currentView, selectedSubId])

    // Reset de selección al cambiar de proyecto
    useEffect(() => {
        const project = PROJECTS.find(p => p.id === currentView)
        if (project) {
            const subList = project.isGimpSuite
                ? project.gimpData.plugins
                : (project.isVariadosSuite ? project.variadosData.plugins : (project.isAccreditations ? DIPLOMAS_DATA.map((d, i) => ({ id: `dip${i}` })) : null))
            if (subList) setSelectedSubId(subList[0].id)
        } else {
            setSelectedSubId(null)
        }
    }, [currentView])

    return (
        <div style={{ width: '100vw', height: '100vh', position: 'relative', background: '#000' }}>
            <Canvas shadows camera={{ position: [0, 1.7, 10], fov: 45 }}>
                <color attach="background" args={['#050510']} />

                <Suspense fallback={null}>
                    <MatrixBackground />
                    <MarbleFloor />
                    <DigitalScreen onNavigate={(id) => safeSetView(id)} isMobile={isMobile} projects={PROJECTS} />
                    <InstructionPanel isMobile={isMobile} />

                    {PROJECTS.map(p => (
                        <Artwork
                            key={p.id}
                            project={p}
                            onSelect={safeSetView}
                            isActive={currentView === p.id}
                            selectedSubId={selectedSubId}
                            onSubSelect={setSelectedSubId}
                            isMobile={isMobile}
                        />
                    ))}

                    <Environment preset="night" />
                </Suspense>

                <FPSControls
                    enabled={currentView === 'home'}
                    currentView={currentView}
                    projects={PROJECTS}
                    speed={12}
                    isMobile={isMobile}
                />
            </Canvas>
            <div style={{ position: 'absolute', top: 40, left: 40, zIndex: 10 }}>
                <img
                    src="/assets/elements/logo-dann-herz-page.png"
                    alt="Logo"
                    style={{ height: isMobile ? '30px' : '50px', filter: 'drop-shadow(0 0 10px #00ffff)' }}
                />
            </div>

            <div style={{ position: 'absolute', top: 40, right: 40, zIndex: 10 }}>
                {currentView !== 'home' && (
                    <button
                        onClick={() => safeSetView('home')}
                        style={{
                            padding: '12px 24px',
                            cursor: 'pointer',
                            background: '#000',
                            color: '#fff',
                            border: 'none',
                            fontWeight: 'bold',
                            textTransform: 'uppercase',
                            fontSize: '11px',
                            letterSpacing: '1px'
                        }}
                    >
                        ← Volver al Recorrido
                    </button>
                )}
            </div>

            <div style={{ position: 'absolute', bottom: isMobile ? 15 : 40, right: isMobile ? 20 : 40, color: '#00ffff', textAlign: 'right', pointerEvents: 'none' }}>
                <h1 style={{ margin: 0, fontSize: isMobile ? '1.2rem' : '3rem', fontFamily: 'serif' }}>{PROFILE.name}</h1>
                <p style={{ margin: 0, opacity: 0.8, letterSpacing: '4px', fontSize: isMobile ? '7px' : '11px' }}>{PROFILE.subtitle.toUpperCase()} // v8.0</p>
            </div>
        </div>
    )
}
