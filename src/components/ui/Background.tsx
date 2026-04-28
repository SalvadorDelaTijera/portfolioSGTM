"use client";

import PixelBlast from "@/components/PixelBlast"; // ajustá el path según donde lo instalaste

const BackgroundWrapper = () => {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,          // top:0, right:0, bottom:0, left:0
        zIndex: 0,
        pointerEvents: "none", // para que no interfiera con clicks
      }}
    >
      <PixelBlast
        variant="square"
        pixelSize={2}
        color="#575757"
        patternScale={2}
        patternDensity={.1}
        pixelSizeJitter={8}
        enableRipples
        rippleSpeed={2}
        rippleThickness={0.10}
        rippleIntensityScale={6}
        liquid={false}
        liquidStrength={0.12}
        liquidRadius={1.2}
        liquidWobbleSpeed={5}
        speed={2}
        edgeFade={0.25}
        transparent
      />
    </div>
  );
};

export default BackgroundWrapper;