import { VelocityScroll } from "../../@/components/magicui/scroll-based-velocity";

export function Movingtext() {
  return (
    <VelocityScroll
      text="Zyronix Innovations"
      default_velocity={5}
      className="w-full h-[4.5rem] text-center text-2xl md:text-4xl lg:text-7xl font-bold tracking-[-0.02em] text-white drop-shadow-sm md:leading-[5rem] whitespace-nowrap"
    />
  );
}
export default Movingtext;
