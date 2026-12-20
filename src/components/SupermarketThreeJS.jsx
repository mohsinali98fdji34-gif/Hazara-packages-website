import React, { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, RoundedBox, ContactShadows } from "@react-three/drei";

function ShelfRowMesh({
  y,
  rowProducts,
  onSelectProduct,
  onHoverProduct,
  hoveredId,
  activeCategory,
}) {
  const count = Math.max(1, rowProducts.length);
  return (
    <group position={[0, y, 0]}>
      {/* Red Steel Supermarket Shelf Plank */}
      <RoundedBox args={[8.8, 0.12, 1.35]} radius={0.03} position={[0, -0.34, 0]} receiveShadow>
        <meshStandardMaterial color="#dc2626" roughness={0.32} metalness={0.35} />
      </RoundedBox>
      {/* Yellow Price Tag Rail */}
      <mesh position={[0, -0.34, 0.69]}>
        <boxGeometry args={[8.75, 0.06, 0.03]} />
        <meshStandardMaterial color="#facc15" roughness={0.25} />
      </mesh>

      {rowProducts.map((prod, idx) => {
        const x = ((idx + 0.5) / count - 0.5) * 7.6;
        const dimmed =
          activeCategory &&
          activeCategory !== "all" &&
          activeCategory !== "all-groceries" &&
          prod.category !== activeCategory;
        const isHovered = hoveredId === (prod.id || prod.sku);
        const color = isHovered ? "#facc15" : prod.color3d || "#16a34a";
        const isCyl =
          prod.shape3d === "bottle" || prod.shape3d === "can" || prod.shape3d === "jar";
        const scale = isHovered ? 1.18 : 1;

        return (
          <group
            key={prod.id || prod.sku}
            position={[x, 0.04, 0.12]}
            scale={[scale, scale, scale]}
            onPointerOver={(e) => {
              e.stopPropagation();
              document.body.style.cursor = "pointer";
              onHoverProduct?.(prod);
            }}
            onPointerOut={() => {
              document.body.style.cursor = "auto";
              onHoverProduct?.(null);
            }}
            onClick={(e) => {
              e.stopPropagation();
              onSelectProduct(prod);
            }}
          >
            {isCyl ? (
              <mesh castShadow>
                <cylinderGeometry args={[0.25, 0.25, 0.64, 24]} />
                <meshStandardMaterial
                  color={color}
                  roughness={0.22}
                  metalness={0.18}
                  transparent={dimmed}
                  opacity={dimmed ? 0.35 : 1}
                />
              </mesh>
            ) : (
              <RoundedBox args={[0.56, 0.64, 0.42]} radius={0.06} castShadow>
                <meshStandardMaterial
                  color={color}
                  roughness={0.28}
                  metalness={0.15}
                  transparent={dimmed}
                  opacity={dimmed ? 0.35 : 1}
                />
              </RoundedBox>
            )}
          </group>
        );
      })}
    </group>
  );
}

export default function SupermarketThreeJS({
  products = [],
  activeCategory = "all",
  onSelectProduct,
}) {
  const [hoveredProd, setHoveredProd] = useState(null);

  const rows = [1, 2, 3, 4, 5, 6].map((r) => {
    const matches = products.filter((p) => p.shelfRow === r);
    if (matches.length > 0) return matches.slice(0, 5);
    return products.slice((r - 1) * 3, r * 3);
  });

  const yPositions = [2.1, 1.25, 0.4, -0.45, -1.3, -2.15];

  return (
    <div className="relative h-[530px] w-full overflow-hidden rounded-2xl bg-gradient-to-b from-[#fef2f2] via-[#ffffff] to-[#fef9c3]">
      <div className="absolute top-3 left-3 z-10 rounded-full bg-red-600 px-3 py-1 text-xs font-black text-white shadow">
        Drag to Rotate 3D Supermarket Aisle • Click Any Product
      </div>

      {hoveredProd && (
        <div className="absolute top-3 right-3 z-10 rounded-2xl border-2 border-amber-400 bg-white/95 px-3.5 py-2 shadow-xl">
          <div className="text-xs font-black text-slate-900">{hoveredProd.name}</div>
          <div className="text-[11px] font-bold text-red-700">
            Rs. {hoveredProd.price} • Stock: {hoveredProd.stock} • Click for 3D Detail
          </div>
        </div>
      )}

      <Canvas camera={{ position: [0, 0.2, 8.6], fov: 44 }} shadows>
        <ambientLight intensity={1.0} />
        <directionalLight position={[4, 7, 6]} intensity={1.6} castShadow />
        <pointLight position={[-4, 3, 4]} intensity={0.8} color="#fde047" />
        {/* Red Steel Frame Pillars */}
        <mesh position={[-4.45, 0, -0.2]}>
          <boxGeometry args={[0.18, 5.2, 1.4]} />
          <meshStandardMaterial color="#b91c1c" metalness={0.4} roughness={0.3} />
        </mesh>
        <mesh position={[4.45, 0, -0.2]}>
          <boxGeometry args={[0.18, 5.2, 1.4]} />
          <meshStandardMaterial color="#b91c1c" metalness={0.4} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0, -0.68]}>
          <boxGeometry args={[8.9, 5.2, 0.08]} />
          <meshStandardMaterial color="#ffffff" roughness={0.5} />
        </mesh>

        {rows.map((rowProducts, idx) => (
          <ShelfRowMesh
            key={idx}
            y={yPositions[idx]}
            rowProducts={rowProducts}
            activeCategory={activeCategory}
            hoveredId={hoveredProd?.id || hoveredProd?.sku}
            onHoverProduct={setHoveredProd}
            onSelectProduct={onSelectProduct}
          />
        ))}

        <ContactShadows position={[0, -2.65, 0]} opacity={0.35} scale={12} blur={2} />
        <OrbitControls
          enablePan={false}
          minDistance={5.5}
          maxDistance={12}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={(2 * Math.PI) / 3}
        />
      </Canvas>
    </div>
  );
}
