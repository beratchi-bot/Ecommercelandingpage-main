import { motion } from "motion/react";
import { useState } from "react";
import svgPaths from "../imports/svg-8eygn66vy1";
import { imgColorFill, imgColorFill1 } from "../imports/svg-xbyx2";
import { toast } from "sonner@2.0.3";

export function InteractiveFooter() {
  const [email, setEmail] = useState("");
  const [isChecked, setIsChecked] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      toast.error("Por favor, insere o teu email");
      return;
    }

    if (!isChecked) {
      toast.error("Tens que aceitar os termos e condições");
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast.success("Subscrição realizada com sucesso! 🎉");
    setEmail("");
    setIsChecked(false);
    setIsSubmitting(false);
  };

  return (
    <footer className="bg-[#016bad] rounded-tl-[20px] rounded-tr-[20px] md:rounded-tl-[30px] md:rounded-tr-[30px] lg:rounded-tl-[40px] lg:rounded-tr-[40px] w-full max-w-[1408px] mx-auto relative" data-name="Footer">
      <div className="px-4 md:px-8 lg:px-[28px] py-6 md:py-8 lg:py-[28px]">
        {/* Main Footer Content */}
        <div className="flex flex-col md:flex-row items-start justify-between gap-8 md:gap-6 mb-8" data-name="SiteMap">
          {/* Menu Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col h-auto md:h-[251px] justify-between w-full md:w-auto"
            data-name="Menu"
          >
            <p className="font-['Gilmer_Medium:Regular',sans-serif] leading-[1.3] opacity-80 text-[#fcfbf7] text-[18px] md:text-[20px] lg:text-[22px] mb-4 md:mb-6">
              Map
            </p>
            <div className="flex flex-col h-auto md:h-[192px] justify-between gap-2">
              {["Home", "Conservas", "Blog", "Perfil", "Sobre nós"].map((item, index) => (
                <motion.button
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  whileHover={{ x: 10, color: "#fff" }}
                  className="flex gap-[16px] h-[48px] items-center justify-center px-[8px] py-[16px] rounded-[40px] text-left"
                  data-name="Button"
                >
                  <p className="font-['Gilmer_Medium:Regular',sans-serif] leading-[normal] text-[#fcfbf7] text-[14.448px]">
                    {item}
                  </p>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Newsletter Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-[16px] w-[690px]"
            data-name="Form"
          >
            {/* Hint Text */}
            <div className="h-[29px] pb-[24px]" data-name="Hint Text">
              <p className="font-['Gilmer_Medium:Regular',sans-serif] leading-[1.3] opacity-80 text-[#fcfbf7] text-[22px]">
                Junte-se à nossa newsletter e receba 1 entrega grátis!
              </p>
            </div>

            {/* Newsletter */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-[10px] w-full">
              {/* Field */}
              <div className="flex gap-[36px] items-start pb-0 pt-[20px]">
                {/* Input Frame */}
                <div className="flex-1 h-[32px] items-end justify-center">
                  <div className="flex-1 flex-col gap-[5px] items-start w-full">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="O teu email..."
                      className="font-['Gilmer_Medium:Regular',sans-serif] h-[14px] leading-[22.184px] opacity-25 text-[16px] text-white w-full bg-transparent border-none focus:outline-none focus:opacity-100 transition-opacity placeholder:text-white/25"
                    />
                    <div className="bg-[#fcfbf7] h-[2.611px] opacity-50 w-full mt-1" data-name="border" />
                  </div>
                </div>

                {/* Send Button */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.1, rotate: 15 }}
                  whileTap={{ scale: 0.9 }}
                  className="shrink-0 size-[36px] relative"
                  data-name="Content / send"
                >
                  <div
                    className="absolute bg-[#fcfbf7] inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[3.407px_5.273px] mask-size-[29.186px_25.455px]"
                    data-name="Color Fill"
                    style={{ maskImage: `url('${imgColorFill}')` }}
                  />
                </motion.button>
              </div>

              {/* Checkbox */}
              <motion.button
                type="button"
                onClick={() => setIsChecked(!isChecked)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex gap-[8px] items-center justify-center w-[218px]"
                data-name="With Text / Empty"
              >
                <div className="relative shrink-0 size-[16px]" data-name="Check / Empty">
                  <div className="absolute inset-[-6.25%]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                      <g id="Check / Empty">
                        <rect
                          height="16"
                          id="Box"
                          rx="2"
                          stroke={isChecked ? "#fcfbf7" : "#fcfbf7"}
                          strokeWidth="2"
                          width="16"
                          x="1"
                          y="1"
                          fill={isChecked ? "#fcfbf7" : "transparent"}
                        />
                        {isChecked && (
                          <motion.path
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.3 }}
                            d="M5 9 L8 12 L13 6"
                            stroke="#016bad"
                            strokeWidth="2"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        )}
                      </g>
                    </svg>
                  </div>
                </div>
                <p className="font-['Gilmer_Medium:Regular',sans-serif] leading-[18px] text-[#fcfbf7] text-[11.02px] text-center">
                  <span>Li e aceito os </span>
                  <span className="font-['Gilmer_Heavy:Regular',sans-serif] tracking-[0.8px]">termos e condições</span>
                </p>
              </motion.button>
            </form>
          </motion.div>

          {/* Social Menu */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col h-[251px] justify-between"
            data-name="SocialMenu"
          >
            {/* Facebook */}
            <motion.button
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              className="relative shrink-0 size-[52.171px]"
              data-name="item"
            >
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 52.1705 52.1705">
                <g id="item">
                  <rect fill="var(--fill-0, #F2EDE7)" height="52.1705" rx="26.0853" width="52.1705" />
                  <path d={svgPaths.p1ba7b000} fill="var(--fill-0, #016BAD)" id="Vector" />
                </g>
              </svg>
            </motion.button>

            {/* WhatsApp */}
            <motion.button
              whileHover={{ scale: 1.1, rotate: -5 }}
              whileTap={{ scale: 0.9 }}
              className="bg-[#f2ede7] flex items-center justify-center rounded-[52.171px] shrink-0 size-[52.171px]"
              data-name="item"
            >
              <div className="relative shrink-0 size-[24px]" data-name="Communication / chat">
                <div
                  className="absolute bg-[#016bad] inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[2px_2px] mask-size-[20px_20px]"
                  data-name="Color Fill"
                  style={{ maskImage: `url('${imgColorFill1}')` }}
                />
              </div>
            </motion.button>

            {/* Instagram */}
            <motion.button
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              className="relative shrink-0 size-[52.171px]"
              data-name="item"
            >
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 52.1705 52.1705">
                <g id="item">
                  <rect fill="var(--fill-0, #F2EDE7)" height="52.1705" rx="26.0853" width="52.1705" />
                  <g id="Vector">
                    <path d={svgPaths.p2b4f0300} fill="#016BAD" />
                    <path d={svgPaths.p36b88d00} fill="#016BAD" />
                    <path d={svgPaths.p2d4c380} fill="#016BAD" />
                  </g>
                </g>
              </svg>
            </motion.button>
          </motion.div>
        </div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="border-t border-white/20 pt-6 flex flex-col items-center gap-8"
        >
          {/* Big POVEIRA Text */}
          <div className="text-center">
            <h1 className="font-['GD_Boing:Bold',sans-serif] text-[#fcfbf7] text-[80px] md:text-[120px] lg:text-[160px] leading-[0.9] tracking-[-0.05em] opacity-20">
              POVEIRA
            </h1>
          </div>
          
          {/* Copyright Text */}
          <p className="font-['Gilmer_Regular:Regular',sans-serif] text-[#fcfbf7] text-[14px] opacity-60">
            © 2026 POVEIRA. Todos os direitos reservados.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}