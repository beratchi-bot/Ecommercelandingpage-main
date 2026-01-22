import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import svgPaths from "../imports/svg-8eygn66vy1";

interface InteractiveNavbarProps {
  cartCount: number;
  isScrolled: boolean;
}

function MaterialSymbolsLightSearch() {
  return (
    <div className="h-[27px] relative shrink-0 w-[32px]" data-name="material-symbols-light:search">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 27">
        <g id="material-symbols-light:search">
          <path d={svgPaths.p1733bf00} fill="var(--fill-0, #B5B5B5)" id="Vector" stroke="var(--stroke-0, #B5B5B5)" strokeWidth="0.61918" />
        </g>
      </svg>
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[21.836px]" data-name="Icon">
      <div className="absolute inset-[0_-5.43%_-5.43%_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23.0224 23.0226">
          <g id="Icon">
            <path d={svgPaths.p33d14e00} id="Ellipse 1" stroke="var(--stroke-0, #00416A)" strokeWidth="2.37352" />
            <path d={svgPaths.pfe30040} id="Vector 5" stroke="var(--stroke-0, #00416A)" strokeLinecap="round" strokeWidth="2.37352" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function ProfileBtn() {
  return (
    <div className="relative shrink-0 size-[26.831px]" data-name="ProfileBtn">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.8311 26.8311">
        <g id="ProfileBtn">
          <path d={svgPaths.p13629580} fill="var(--fill-0, #00416A)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function CartBtn({ count }: { count: number }) {
  return (
    <div className="relative shrink-0 size-[29.441px]" data-name="CartBtn">
      <div className="absolute inset-[0_0_0_-0.45%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 29.5731 29.4414">
          <g id="Cart">
            <g id="Vector" />
            <path d={svgPaths.p2f42ae80} fill="var(--fill-0, #00416A)" id="Vector_2" />
            <path d={svgPaths.p93eb900} fill="var(--fill-0, #00416A)" id="Vector_3" />
            <path clipRule="evenodd" d={svgPaths.p13aa00} fill="var(--fill-0, #00416A)" fillRule="evenodd" id="Vector (Stroke)" stroke="var(--stroke-0, #00416A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.722377" />
          </g>
        </svg>
      </div>
      {count > 0 && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -top-1 -right-1 bg-[#ff1212] text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-bold"
        >
          {count}
        </motion.div>
      )}
    </div>
  );
}

export function InteractiveNavbar({ cartCount, isScrolled }: InteractiveNavbarProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSubMenuOpen, setIsSubMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <motion.div
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-1/2 -translate-x-1/2 z-50 w-full max-w-[1920px] px-4 sm:px-6 lg:px-8"
    >
      <div className="relative w-full" data-name="Navbar">
        {/* MainMenu */}
        <motion.div 
          className="bg-white flex items-center justify-between px-4 sm:px-6 lg:px-[41.279px] py-3 lg:py-[10.32px] w-full h-[60px] sm:h-[65px] lg:h-[73.27px] relative z-20" 
          data-name="MainMenu"
          style={{
            boxShadow: isScrolled ? "0px 4px 12px rgba(0,0,0,0.1)" : "none",
          }}
          animate={{
            borderBottomLeftRadius: isSubMenuOpen ? 0 : 40,
            borderBottomRightRadius: isSubMenuOpen ? 0 : 40,
          }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          {/* Mobile Menu Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-[#00416A] z-10"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>

          {/* Desktop Left Menu */}
          <div className="hidden lg:flex items-center gap-[29px]" data-name="BlockLeft">
            {/* MenuSubBtn - Conservas with dropdown */}
            <motion.button
              onHoverStart={() => setIsSubMenuOpen(true)}
              onHoverEnd={() => setIsSubMenuOpen(false)}
              whileHover={{ scale: 1.05 }}
              className="flex gap-[10px] h-[48px] items-center justify-center px-[8px] py-[16px] rounded-[40px]"
            >
              <p className="font-['Gilmer_Medium:Regular',sans-serif] text-[#1e1e1e] text-[14.448px] whitespace-nowrap">
                Conservas
              </p>
              <motion.div
                animate={{ rotate: isSubMenuOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="h-[5.16px] w-[9.288px]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.2877 5.15983">
                    <path clipRule="evenodd" d={svgPaths.p12a97700} fill="var(--fill-0, #1E1E1E)" fillRule="evenodd" />
                  </svg>
                </div>
              </motion.div>
            </motion.button>

            {/* Blog */}
            <motion.button whileHover={{ scale: 1.05 }}>
              <p className="font-['Gilmer_Medium:Regular',sans-serif] text-[#1e1e1e] text-[14.448px] whitespace-nowrap">
                Blog
              </p>
            </motion.button>

            {/* Sobre nós */}
            <motion.button whileHover={{ scale: 1.05 }}>
              <p className="font-['Gilmer_Medium:Regular',sans-serif] text-[#1e1e1e] text-[14.448px] whitespace-nowrap">
                Sobre nós
              </p>
            </motion.button>
          </div>

          {/* Logo - Centered */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
          >
            <p className="font-boing-gd text-[#016bad] text-[28px] sm:text-[32px] lg:text-[41.279px] leading-none whitespace-nowrap">
              POVEIRA
            </p>
          </motion.div>

          {/* Right Actions */}
          <div className="flex gap-3 sm:gap-[15.479px] items-center justify-end z-10" data-name="BlockRight">
            {/* SearchBtn - Desktop */}
            <div className="hidden sm:flex gap-[10px] items-center" data-name="SearchBtn">
              <AnimatePresence>
                {isSearchOpen && (
                  <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 180, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="bg-[rgba(255,255,255,0.7)] h-[41px] rounded-[22.239px] overflow-hidden"
                    style={{
                      border: "2.1px solid #016bad",
                      boxShadow: "0px 2.064px 4.128px 0px rgba(1,107,173,0.25)",
                    }}
                  >
                    <div className="flex gap-[3px] items-center px-2 h-full">
                      <MaterialSymbolsLightSearch />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search"
                        className="flex-1 bg-transparent font-['Gilmer_Medium:Regular',sans-serif] text-[14px] text-[#b5b5b5] placeholder-[#b5b5b5] focus:outline-none"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Icon />
              </motion.button>
            </div>

            {/* ProfileBtn - Hidden on mobile */}
            <motion.button 
              whileHover={{ scale: 1.1 }} 
              whileTap={{ scale: 0.9 }}
              className="hidden sm:block"
            >
              <ProfileBtn />
            </motion.button>

            {/* CartBtn - Always visible */}
            <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <CartBtn count={cartCount} />
            </motion.button>
          </div>
        </motion.div>

        {/* SubMenu - Desktop Only - Absolutely positioned below MainMenu */}
        <AnimatePresence>
          {isSubMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0, borderTopLeftRadius: 38, borderTopRightRadius: 38 }}
              animate={{ opacity: 1, height: 73, borderTopLeftRadius: 0, borderTopRightRadius: 0 }}
              exit={{ opacity: 0, height: 0, borderTopLeftRadius: 38, borderTopRightRadius: 38 }}
              transition={{ duration: 0.3 }}
              onMouseEnter={() => setIsSubMenuOpen(true)}
              onMouseLeave={() => setIsSubMenuOpen(false)}
              className="hidden lg:block bg-white absolute top-[73.27px] left-0 right-0 rounded-b-[38px] w-full overflow-hidden z-10"
              data-name="SubMenu"
              style={{
                boxShadow: "0px 4.128px 4.128px 0px rgba(0,0,0,0.03)",
                border: "1.032px solid #e9e9e9",
                borderTop: "none",
              }}
            >
              <div className="flex flex-col justify-start size-full">
                <div className="flex items-start pt-[10.32px] pb-[8px] px-[41.279px] h-full">
                  <div className="flex gap-[16.511px] items-start opacity-90 py-[4px] w-full" data-name="Block">
                    {["Todos os produtos", "Marcas", "Caixas de presente", "Cabazes"].map((item, index) => (
                      <motion.button
                        key={item}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ scale: 1.05, color: "#016bad" }}
                        className="flex items-center justify-center"
                      >
                        <p className="font-['Gilmer_Medium:Regular',sans-serif] text-[#1e1e1e] text-[14.448px] whitespace-nowrap">
                          {item}
                        </p>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-white rounded-b-[20px] overflow-hidden mt-2"
              style={{
                boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
              }}
            >
              <div className="flex flex-col p-6 gap-4">
                {/* Mobile Search */}
                <div className="flex gap-2 items-center bg-[rgba(1,107,173,0.05)] rounded-[20px] px-4 py-2">
                  <MaterialSymbolsLightSearch />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search"
                    className="flex-1 bg-transparent font-['Gilmer_Medium:Regular',sans-serif] text-[14px] text-[#1e1e1e] placeholder-[#b5b5b5] focus:outline-none"
                  />
                </div>

                {/* Mobile Menu Items */}
                <div className="flex flex-col gap-3">
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    className="text-left py-2 font-['Gilmer_Medium:Regular',sans-serif] text-[#1e1e1e] text-[16px]"
                  >
                    Conservas
                  </motion.button>
                  
                  {/* Submenu items */}
                  <div className="pl-4 flex flex-col gap-2">
                    {["Todos os produtos", "Marcas", "Caixas de presente", "Cabazes"].map((item) => (
                      <motion.button
                        key={item}
                        whileTap={{ scale: 0.98 }}
                        className="text-left py-1 font-['Gilmer_Regular:Regular',sans-serif] text-[#1e1e1e] text-[14px]"
                      >
                        {item}
                      </motion.button>
                    ))}
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    className="text-left py-2 font-['Gilmer_Medium:Regular',sans-serif] text-[#1e1e1e] text-[16px]"
                  >
                    Blog
                  </motion.button>

                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    className="text-left py-2 font-['Gilmer_Medium:Regular',sans-serif] text-[#1e1e1e] text-[16px]"
                  >
                    Sobre nós
                  </motion.button>

                  {/* Profile link for mobile */}
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    className="text-left py-2 font-['Gilmer_Medium:Regular',sans-serif] text-[#1e1e1e] text-[16px] flex items-center gap-2"
                  >
                    <ProfileBtn />
                    <span>Perfil</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}