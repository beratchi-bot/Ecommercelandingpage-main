import { motion } from "motion/react";
import svgPaths from "../imports/svg-8eygn66vy1";

function Frame() {
  return (
    <div
      className="relative w-[188.327px]"
      data-name="Frame"
    >
      <svg
        className="block w-full h-auto"
        viewBox="0 0 188.327 119.216"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
      >
        <g clipPath="url(#clip0_1_1604)">
          <path
            d={svgPaths.pf963780}
            fill="var(--fill-0, white)"
          />
        </g>
        <defs>
          <clipPath id="clip0_1_1604">
            <rect width="188.327" height="119.216" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}


function LayoutCopy() {
  return (
    <div className="h-[246px] overflow-clip relative shrink-0 w-[1910px]" data-name="LayoutCopy">
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="absolute flex h-[197.407px] items-center justify-center left-[-182.96px] top-[-115.35px] w-[222.704px]"
        style={{ "--transform-inner-width": "300", "--transform-inner-height": "150" } as React.CSSProperties}
      >
        <div className="flex-none rotate-[330deg]">
          <Frame />
        </div>
      </motion.div>
      <motion.p
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="absolute font-['Boing',sans-serif] leading-[30.236px] left-[-69.97px] not-italic text-[32.396px] text-white top-[246.21px] tracking-[0.324px] w-[209.06px] whitespace-pre-wrap"
      >
        com Poveira
      </motion.p>
    </div>
  );
}

export function InteractiveHero() {
  return (
    <section className="content-stretch flex flex-col items-center justify-center px-4 md:px-8 lg:px-[16px] py-0 relative shrink-0 w-full" data-name="SectionHero">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-[1365px] min-h-[800px] md:min-h-[600px] lg:min-h-[700px] relative rounded-[20px] md:rounded-[30px] lg:rounded-[38px] shrink-0 overflow-hidden"
        data-name="Hero"
      >
        {/* Video Background */}
        <video
          autoPlay
          muted
          className="absolute inset-0 w-full h-full object-cover rounded-[20px] md:rounded-[30px] lg:rounded-[38px]"
          controlsList="nodownload"
          loop
          playsInline
        >
          <source src="/videos/mixkit-view-under-water-of-a-school-of-small-fish-48089-hd-ready.mp4" type="video/mp4" />
        </video>

        {/* Overlay Content */}
        <div className="relative flex flex-row items-end min-h-[500px] md:min-h-[600px] lg:min-h-[700px] overflow-clip rounded-[inherit] size-full p-24">
          {/* Animated Text Overlay */}
          <motion.p
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="absolute bottom-0 left-16 text-white text-left"
            style={{ fontFamily: 'Boing GD, sans-serif', fontSize: '3rem', marginLeft: '30px', marginBottom: '30px', lineHeight: '1.2', whiteSpace: 'pre-wrap' } as React.CSSProperties}
          >
            Inspira-te <br></br>
            com Poveira
          </motion.p>
          <div className="content-stretch flex items-end justify-between px-6 md:px-12 lg:px-[96px] py-8 md:py-12 relative w-full">
            <LayoutCopy />
          </div>
        </div>
      </motion.div>
    </section>
  );
}