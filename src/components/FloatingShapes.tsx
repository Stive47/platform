import { Canvas } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial, Box, Torus } from '@react-three/drei';

const Shape = ({ position, color, type }: { position: [number, number, number], color: string, type: 'sphere' | 'box' | 'torus' }) => {
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      {type === 'sphere' && (
        <Sphere args={[0.5, 32, 32]} position={position}>
          <MeshDistortMaterial color={color} speed={2} distort={0.3} />
        </Sphere>
      )}
      {type === 'box' && (
        <Box args={[0.6, 0.6, 0.6]} position={position}>
          <meshStandardMaterial color={color} />
        </Box>
      )}
      {type === 'torus' && (
        <Torus args={[0.4, 0.1, 16, 32]} position={position}>
          <meshStandardMaterial color={color} />
        </Torus>
      )}
    </Float>
  );
};

export const FloatingShapes = () => {
  return (
    <div className="absolute inset-0 -z-10 opacity-30">
      <Canvas camera={{ position: [0, 0, 10] }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        <Shape position={[-4, 3, 0]} color="#10B981" type="sphere" />
        <Shape position={[5, -2, -2]} color="#64748B" type="box" />
        <Shape position={[-3, -4, 1]} color="#10B981" type="torus" />
        <Shape position={[6, 4, -1]} color="#334155" type="sphere" />
      </Canvas>
    </div>
  );
};
