import BoxReveal from "../../@/components/magicui/box-reveal";

const HeroSection = () => {
  return (
    <div className="relative flex h-screen w-full items-center justify-start overflow-hidden bg-dark text-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-black opacity-30"></div>

      {/* Content */}
      <div className="relative z-10 max-w-[32rem] pl-10">
        {/* Company Name */}
        <BoxReveal boxColor={"#5046e6"} duration={0.5}>
          <p className="text-[3.5rem] font-semibold leading-tight">
            Zyronix<span className="text-[#5046e6]">.</span>
          </p>
        </BoxReveal>

        {/* Tagline */}
        <BoxReveal boxColor={"#5046e6"} duration={0.5}>
          <h3 className="text-[1.25rem] text-[#8a8a8a] font-medium mt-2">
            Your Partner in Technological Excellence
          </h3>
        </BoxReveal>

        {/* Slogan */}
        <BoxReveal boxColor={"#5046e6"} duration={0.5}>
          <h2 className="mt-[.5rem] text-[1rem]">
            Innovative Tech Solutions for{" "}
            <span className="text-[#5046e6]">Tomorrow's Challenges</span>
          </h2>
        </BoxReveal>

        {/* Description */}
        <BoxReveal boxColor={"#5046e6"} duration={0.5}>
          <div className="mt-[1.5rem]">
            <p>
              -&gt; Providing cutting-edge solutions in{" "}
              <span className="font-semibold text-[#5046e6]"> AI</span>,
              <span className="font-semibold text-[#5046e6]"> Blockchain</span>,
              <span className="font-semibold text-[#5046e6]"> SaaS</span>, and
              <span className="font-semibold text-[#5046e6]"> Cloud</span>.
              <br />
              -&gt; Our products and services are designed to drive innovation
              and efficiency in your business.
              <br />
            </p>
          </div>
        </BoxReveal>

        {/* Call-to-Action Buttons */}
        <BoxReveal boxColor={"#5046e6"} duration={0.5}>
          <div className="mt-[1.6rem] flex gap-4">
          <a
  href="mailto:showcasehub.tech@gmail.com"
  className="px-6 py-3 bg-[#5046e6] text-white font-semibold rounded-lg shadow-lg hover:bg-[#3d3b9f] transition-colors"
>
  Request Consultation
</a>

           
          </div>
        </BoxReveal>
      </div>
    </div>
  );
};

export default HeroSection;
