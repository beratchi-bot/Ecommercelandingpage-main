import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
const img96 = "/imgs/96.png";
const imgProduct1 = "/imgs/atum-azeite.png";
const imgProduct2 = "/imgs/atum-picante.png";
const imgProduct3 = "/imgs/atum-natural.png";
const imgProduct4 = "/imgs/atum-posta.png";
const imgProduct5 = "/imgs/sardinhas-azeite.png";
const imgProduct6 = "/imgs/sardinhas-picante.png";

const conservaProducts = [
  { id: 1, name: "Atum em Azeite", image: imgProduct1, price: "€3.50" },
  { id: 2, name: "Sardinha Picante", image: imgProduct2, price: "€2.80" },
  { id: 3, name: "Cavala ao Natural", image: imgProduct3, price: "€3.20" },
  { id: 4, name: "Atum Premium", image: imgProduct4, price: "€4.50" },
  { id: 5, name: "Sardinha Bio", image: imgProduct5, price: "€3.80" },
  { id: 6, name: "Polvo em Azeite", image: imgProduct6, price: "€5.90" },
];

function Button1() {
  return (
    <div className="content-stretch flex items-center justify-center px-[22.542px] py-[8px] relative rounded-[22.542px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#016bad] border-solid inset-0 pointer-events-none rounded-[22.542px]" />
      <div className="flex flex-col font-['Gilmer_Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#016bad] text-[20px] text-center whitespace-nowrap">
        <p className="leading-[22.542px] whitespace-pre">Clica em mim!</p>
      </div>
    </div>
  );
}

interface SurpriseBoxProps {
  addToCart: () => void;
}

export function SurpriseBox({ addToCart }: SurpriseBoxProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedProducts, setSelectedProducts] = useState<typeof conservaProducts>([]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleSurprise = () => {
    setIsAnimating(true);
    
    // Shuffle and select 3 random products
    const shuffled = [...conservaProducts].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, 3);
    
    setTimeout(() => {
      setSelectedProducts(selected);
      setIsOpen(true);
      setShowConfetti(true);
      setIsAnimating(false);

      setTimeout(() => {
        setShowConfetti(false);
      }, 3000);
    }, 800);
  };

  const handleAddToCart = () => {
    selectedProducts.forEach(() => addToCart());
    setIsOpen(false);
    setSelectedProducts([]);
  };

  const handleClose = () => {
    setIsOpen(false);
    setSelectedProducts([]);
  };

  return (
    <section id="surprise-section" className="bg-[#f2ede7] relative shrink-0 w-full" data-name="SectionBlog">
      <div className="flex flex-col justify-center size-full min-h-[600px] md:min-h-[700px] lg:min-h-[800px]">
        <div className="content-stretch flex flex-col gap-12 md:gap-16 lg:gap-[106px] items-start justify-center px-4 md:px-12 lg:px-[111px] py-20 md:py-24 lg:py-[86px] relative w-full max-w-[1408px] mx-auto">
          {/* Background Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="absolute h-[400px] md:h-[500px] lg:h-[556px] right-0 top-[76.28px] w-[600px] md:w-[700px] lg:w-[818px] hidden lg:block"
            data-name="96"
          >
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img96} />
          </motion.div>

          {/* Content */}
          <div className="content-stretch flex flex-col lg:flex-row gap-[10px] items-center justify-start relative shrink-0 w-full" data-name="HeatherContainer">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col font-['Boing',sans-serif] justify-center leading-[1.2] not-italic relative shrink-0 text-[#2e4c8c] text-[48px] md:text-[64px] lg:text-[79.9px] w-full lg:w-[554px]"
            >
              <p className="font-boing-gd leading-[1.2] whitespace-pre-wrap">Surpreende-te</p>
            </motion.div>

            {/* Surprise Box Container */}
            <div className="h-[520.86px] relative shrink-0 w-full lg:w-[665px]">
              <div className="absolute content-stretch flex flex-col h-[521px] items-center justify-center left-1/2 overflow-visible p-[10px] top-[calc(50%+0.35px)] translate-x-[-50%] translate-y-[-50%] w-full max-w-[593px]">
                <AnimatePresence mode="wait">
                  {!isOpen ? (
                    <motion.div
                      key="button"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.5 }}
                      transition={{ duration: 0.5 }}
                      className="content-stretch flex flex-col gap-[48px] items-center justify-center relative shrink-0 w-full max-w-[401px]"
                      data-name="Supreende-me"
                    >
                      <motion.div
                        onClick={handleSurprise}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        animate={isAnimating ? { 
                          rotate: [0, -10, 10, -10, 10, 0],
                          scale: [1, 1.1, 1, 1.1, 1]
                        } : {}}
                        transition={isAnimating ? { duration: 0.6, ease: "easeInOut" } : {}}
                        className="cursor-pointer relative z-10"
                      >
                        <Button1 />
                      </motion.div>

                      {/* Floating conserva images around button */}
                      {!isAnimating && conservaProducts.slice(0, 4).map((product, index) => (
                        <motion.div
                          key={product.id}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{
                            opacity: 0.4,
                            scale: 1,
                            y: [0, -15, 0],
                            rotate: [0, 5, 0, -5, 0],
                          }}
                          transition={{
                            opacity: { duration: 0.5, delay: 0.2 },
                            scale: { duration: 0.5, delay: 0.2 },
                            y: {
                              duration: 3,
                              repeat: Infinity,
                              delay: index * 0.3,
                            },
                            rotate: {
                              duration: 3,
                              repeat: Infinity,
                              delay: index * 0.3,
                            }
                          }}
                          className="absolute w-[80px] h-[80px]"
                          style={{
                            left: `${[10, 70, 20, 75][index]}%`,
                            top: `${[20, 25, 70, 65][index]}%`,
                          }}
                        >
                          <img src={product.image} alt={product.name} className="w-full h-full object-contain" />
                        </motion.div>
                      ))}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="result"
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.5 }}
                      transition={{ type: "spring", stiffness: 200 }}
                      className="bg-white rounded-[38px] p-[40px] shadow-2xl w-full max-w-[550px] relative overflow-hidden"
                    >
                      {/* Confetti */}
                      {showConfetti && (
                        <>
                          {[...Array(30)].map((_, i) => (
                            <motion.div
                              key={i}
                              initial={{ y: 0, x: 0, opacity: 1 }}
                              animate={{
                                y: [0, -400],
                                x: Math.random() * 600 - 300,
                                opacity: [1, 0],
                                rotate: Math.random() * 1080,
                              }}
                              transition={{
                                duration: 2.5,
                                delay: i * 0.03,
                              }}
                              className="absolute w-3 h-3"
                              style={{
                                backgroundColor: ["#016bad", "#ffb600", "#ff1212", "#2e4c8c"][i % 4],
                                left: "50%",
                                top: "50%",
                                borderRadius: i % 3 === 0 ? "50%" : "0",
                              }}
                            />
                          ))}
                        </>
                      )}

                      <h3 className="font-['Boing',sans-serif] text-[#016bad] text-[40px] leading-[1.2] mb-6 text-center">
                        A tua caixa surpresa!
                      </h3>

                      {/* Product Grid */}
                      <div className="grid grid-cols-3 gap-4 mb-8">
                        {selectedProducts.map((product, index) => (
                          <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 50, rotate: -180 }}
                            animate={{ opacity: 1, y: 0, rotate: 0 }}
                            transition={{ delay: index * 0.2, type: "spring", stiffness: 200 }}
                            className="flex flex-col items-center"
                          >
                            <motion.div
                              whileHover={{ scale: 1.15, rotate: 5 }}
                              className="w-full aspect-square bg-gray-50 rounded-[20px] p-3 mb-2 overflow-hidden"
                            >
                              <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-contain"
                              />
                            </motion.div>
                            <p className="font-['Gilmer_Medium',sans-serif] text-[12px] text-[#272727] text-center leading-tight">
                              {product.name}
                            </p>
                            <p className="font-['Gilmer_Regular',sans-serif] text-[14px] text-[#016bad]">
                              {product.price}
                            </p>
                          </motion.div>
                        ))}
                      </div>

                      {/* Total */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="border-t-2 border-gray-200 pt-4 mb-6"
                      >
                        <div className="flex justify-between items-center">
                          <span className="font-['Gilmer_Medium',sans-serif] text-[18px] text-[#272727]">
                            Total:
                          </span>
                          <span className="font-['Gilmer_Medium',sans-serif] text-[28px] text-[#016bad]">
                            €{selectedProducts.reduce((sum, p) => sum + parseFloat(p.price.replace("€", "")), 0).toFixed(2)}
                          </span>
                        </div>
                      </motion.div>

                      {/* Buttons */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1 }}
                        className="flex gap-3"
                      >
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={handleClose}
                          className="flex-1 px-6 py-3 border-2 border-[#016bad] text-[#016bad] rounded-full font-['Gilmer_Medium',sans-serif] text-[16px]"
                        >
                          Tentar Outra Vez
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05, backgroundColor: "#004d8a" }}
                          whileTap={{ scale: 0.95 }}
                          onClick={handleAddToCart}
                          className="flex-1 px-6 py-3 bg-[#016bad] text-white rounded-full font-['Gilmer_Medium',sans-serif] text-[16px]"
                        >
                          Adicionar ao Carrinho
                        </motion.button>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}