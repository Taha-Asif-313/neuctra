import HeroContent from "./HeroSection/HeroContent";
import CapabilityStrip from "@/app/components/Home/CapabilityStrip";
import HeroSphere3D from "@/app/components/three/HeroSphere3D";

export default function HeroLanding() {
  return (
    // clip, not hidden: keeps the wide 3D art from widening the mobile viewport.
    <div className="relative isolate overflow-x-clip">
      {/* The primary sphere rising behind the headline, top centre. */}
      <HeroSphere3D className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[940px] w-[1900px] -translate-x-1/2 sm:h-[820px] sm:w-[1700px] lg:h-[780px]" />
      <HeroContent />
      <CapabilityStrip />
    </div>
  );
}
