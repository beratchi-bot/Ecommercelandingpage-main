import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
const imgProduct1 = "/imgs/atum-azeite.png";
const imgProduct2 = "/imgs/atum-picante.png";
const imgProduct3 = "/imgs/atum-natural.png";
const imgProduct4 = "/imgs/atum-posta.png";
const imgProduct5 = "/imgs/sardinhas-azeite.png";
const imgProduct6 = "/imgs/sardinhas-picante.png";
const imgProduct7 = "/imgs/sardinhas-tomate.png";

const emotions = [
  { id: 1, text: "estranho", count: 2, image: imgProduct1, rotation: 15, column: 2 },
  { id: 2, text: "curioso", count: 2, image: imgProduct2, rotation: -10, column: 2 },
  { id: 3, text: "misterioso", count: 2, image: imgProduct3, rotation: 8, column: 2 },
  { id: 4, text: "feliz", count: 3, image: imgProduct4, rotation: -15, column: 2 },
  { id: 5, text: "expectante", count: 2, image: imgProduct5, rotation: 12, column: 3, group: 1 },
  { id: 6, text: "emocionado", count: 2, image: imgProduct6, rotation: -8, column: 3, group: 1 },
  { id: 7, text: "entusiasmado", count: 2, image: imgProduct7, rotation: 10, column: 3, group: 2 },
];

export function InteractiveEmotions() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const toggleEmotion = (id: number) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((i) => i !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  return (
    <section id="emotions-section" className="bg-[#016bad] w-full py-20 md:py-28 xl:py-[140px] px-4 md:px-12 xl:px-[111px]">
      {/* Optimized for 1920px width with max-width constraint */}
      <div className="max-w-[1920px] mx-auto">
        <div className="max-w-[1408px] mx-auto flex flex-col gap-12 xl:gap-16">
          {/* Title and Emotions Layout - Side by Side on Desktop */}
          <div className="relative w-full min-h-[400px] overflow-visible">
            {/* Grid: Title takes 1 column, Emotions take 2 columns on desktop */}
            <div className="emotions-grid">
              {/* Title Column - Takes 1/3 width on desktop */}
              <motion.div
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="emotions-title-column"
              >
                <h2 className="font-['GD_Boing:Bold',sans-serif] leading-[1.05] text-[48px] md:text-[60px] xl:text-[75px] text-white tracking-[-0.849px] max-w-full break-words">
                  Como descreveria quem vai receber o presente?
                </h2>
              </motion.div>

              {/* Emotions Columns - Takes 2/3 width on desktop */}
              <div className="emotions-columns-wrapper">
                {/* Second Emotions Column */}
                <div className="emotion-column">
                  {emotions.filter(e => e.column === 2).map((emotion, index) => {
                    const isSelected = selectedIds.includes(emotion.id);
                    const isHovered = hoveredId === emotion.id;

                    return (
                      <motion.div
                        key={emotion.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: (index + 2) * 0.08, duration: 0.5 }}
                        className="relative"
                      >
                        {/* Hoverable text item */}
                        <motion.button
                          onClick={() => toggleEmotion(emotion.id)}
                          onHoverStart={() => setHoveredId(emotion.id)}
                          onHoverEnd={() => setHoveredId(null)}
                          className="emotion-button"
                          whileTap={{ scale: 0.98 }}
                        >
                          {/* Underline effect on hover */}
                          <motion.span
                            className="emotion-underline"
                            initial={{ width: 0 }}
                            animate={{ width: isHovered || isSelected ? "100%" : "0%" }}
                            transition={{ duration: 0.3 }}
                          />

                          {/* Emotion text - changes to yellow on hover/select */}
                          <motion.span
                            className="emotion-text"
                            animate={{
                              color: isHovered || isSelected ? "#FCD34D" : "#ffffff99",
                              scale: isHovered ? 1.05 : 1,
                            }}
                            transition={{ duration: 0.2 }}
                            style={{
                              textShadow: isHovered || isSelected ? "0 0 20px rgba(252, 211, 77, 0.5)" : "none",
                            }}
                          >
                            {emotion.text}
                          </motion.span>

                          {/* Count - also turns yellow */}
                          <motion.span
                            className="emotion-count"
                            animate={{
                              color: isHovered || isSelected ? "#FCD34D" : "#ffffff70",
                              opacity: isHovered || isSelected ? 1 : 0.5,
                            }}
                            transition={{ duration: 0.2 }}
                          >
                            ({emotion.count})
                          </motion.span>
                        </motion.button>

                        {/* Revealing content on hover - like InlineMenuLayout */}
                        <AnimatePresence>
                          {(isHovered || isSelected) && (
                            <motion.div
                              initial={{ opacity: 0, scale: 0.8, y: 1000 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.8, y: -500 }}
                              transition={{ 
                                duration: 0.6,
                                ease: [0.16, 1, 0.3, 1]
                              }}
                              className="emotion-image-container"
                            >
                              {/* Backdrop blur container */}
                              <div className="relative">
                                {/* Blur circle background */}
                                <motion.div
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  transition={{ duration: 0.4, delay: 0.1 }}
                                  className="emotion-blur-background"
                                />

                                {/* Product image */}
                                <motion.div
                                  initial={{ opacity: 0, rotate: 0, scale: 0.5 }}
                                  animate={{ 
                                    opacity: 1, 
                                    rotate: emotion.rotation,
                                    scale: 1
                                  }}
                                  transition={{ 
                                    duration: 0.5,
                                    delay: 0.15,
                                    ease: [0.16, 1, 0.3, 1]
                                  }}
                                  className="emotion-product-image"
                                >
                                  <img
                                    src={emotion.image}
                                    alt={emotion.text}
                                    className="w-full h-full object-contain drop-shadow-2xl"
                                  />
                                </motion.div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Third Emotions Column - with spacing between groups on desktop */}
                <div className="emotion-column">
                  {/* Group 1 */}
                  <div className="emotion-group">
                    {emotions.filter(e => e.column === 3 && e.group === 1).map((emotion, index) => {
                      const isSelected = selectedIds.includes(emotion.id);
                      const isHovered = hoveredId === emotion.id;

                      return (
                        <motion.div
                          key={emotion.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: (index + 4) * 0.08, duration: 0.5 }}
                          className="relative"
                        >
                          {/* Hoverable text item */}
                          <motion.button
                            onClick={() => toggleEmotion(emotion.id)}
                            onHoverStart={() => setHoveredId(emotion.id)}
                            onHoverEnd={() => setHoveredId(null)}
                            className="emotion-button"
                            whileTap={{ scale: 0.98 }}
                          >
                            {/* Underline effect on hover */}
                            <motion.span
                              className="emotion-underline"
                              initial={{ width: 0 }}
                              animate={{ width: isHovered || isSelected ? "100%" : "0%" }}
                              transition={{ duration: 0.3 }}
                            />

                            {/* Emotion text - changes to yellow on hover/select */}
                            <motion.span
                              className="emotion-text"
                              animate={{
                                color: isHovered || isSelected ? "#FCD34D" : "#ffffff99",
                                scale: isHovered ? 1.05 : 1,
                              }}
                              transition={{ duration: 0.2 }}
                              style={{
                                textShadow: isHovered || isSelected ? "0 0 20px rgba(252, 211, 77, 0.5)" : "none",
                              }}
                            >
                              {emotion.text}
                            </motion.span>

                            {/* Count - also turns yellow */}
                            <motion.span
                              className="emotion-count"
                              animate={{
                                color: isHovered || isSelected ? "#FCD34D" : "#ffffff70",
                                opacity: isHovered || isSelected ? 1 : 0.5,
                              }}
                              transition={{ duration: 0.2 }}
                            >
                              ({emotion.count})
                            </motion.span>
                          </motion.button>

                          {/* Revealing content on hover - like InlineMenuLayout */}
                          <AnimatePresence>
                            {(isHovered || isSelected) && (
                              <motion.div
                                initial={{ opacity: 0, scale: 0.8, y: 1000 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.8, y: -500 }}
                                transition={{ 
                                  duration: 0.6,
                                  ease: [0.16, 1, 0.3, 1]
                                }}
                                className="emotion-image-container"
                              >
                                {/* Backdrop blur container */}
                                <div className="relative">
                                  {/* Blur circle background */}
                                  <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ duration: 0.4, delay: 0.1 }}
                                    className="emotion-blur-background"
                                  />

                                  {/* Product image */}
                                  <motion.div
                                    initial={{ opacity: 0, rotate: 0, scale: 0.5 }}
                                    animate={{ 
                                      opacity: 1, 
                                      rotate: emotion.rotation,
                                      scale: 1
                                    }}
                                    transition={{ 
                                      duration: 0.5,
                                      delay: 0.15,
                                      ease: [0.16, 1, 0.3, 1]
                                    }}
                                    className="emotion-product-image"
                                  >
                                    <img
                                      src={emotion.image}
                                      alt={emotion.text}
                                      className="w-full h-full object-contain drop-shadow-2xl"
                                    />
                                  </motion.div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Spacing between groups - only visible on desktop */}
                  <div className="emotion-group-spacing" />

                  {/* Group 2 */}
                  <div className="emotion-group">
                    {emotions.filter(e => e.column === 3 && e.group === 2).map((emotion, index) => {
                      const isSelected = selectedIds.includes(emotion.id);
                      const isHovered = hoveredId === emotion.id;

                      return (
                        <motion.div
                          key={emotion.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: (index + 6) * 0.08, duration: 0.5 }}
                          className="relative"
                        >
                          {/* Hoverable text item */}
                          <motion.button
                            onClick={() => toggleEmotion(emotion.id)}
                            onHoverStart={() => setHoveredId(emotion.id)}
                            onHoverEnd={() => setHoveredId(null)}
                            className="emotion-button"
                            whileTap={{ scale: 0.98 }}
                          >
                            {/* Underline effect on hover */}
                            <motion.span
                              className="emotion-underline"
                              initial={{ width: 0 }}
                              animate={{ width: isHovered || isSelected ? "100%" : "0%" }}
                              transition={{ duration: 0.3 }}
                            />

                            {/* Emotion text - changes to yellow on hover/select */}
                            <motion.span
                              className="emotion-text"
                              animate={{
                                color: isHovered || isSelected ? "#FCD34D" : "#ffffff99",
                                scale: isHovered ? 1.05 : 1,
                              }}
                              transition={{ duration: 0.2 }}
                              style={{
                                textShadow: isHovered || isSelected ? "0 0 20px rgba(252, 211, 77, 0.5)" : "none",
                              }}
                            >
                              {emotion.text}
                            </motion.span>

                            {/* Count - also turns yellow */}
                            <motion.span
                              className="emotion-count"
                              animate={{
                                color: isHovered || isSelected ? "#FCD34D" : "#ffffff70",
                                opacity: isHovered || isSelected ? 1 : 0.5,
                              }}
                              transition={{ duration: 0.2 }}
                            >
                              ({emotion.count})
                            </motion.span>
                          </motion.button>

                          {/* Revealing content on hover - like InlineMenuLayout */}
                          <AnimatePresence>
                            {(isHovered || isSelected) && (
                              <motion.div
                                initial={{ opacity: 0, scale: 0.8, y: 1000 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.8, y: -500 }}
                                transition={{ 
                                  duration: 0.6,
                                  ease: [0.16, 1, 0.3, 1]
                                }}
                                className="emotion-image-container"
                              >
                                {/* Backdrop blur container */}
                                <div className="relative">
                                  {/* Blur circle background */}
                                  <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ duration: 0.4, delay: 0.1 }}
                                    className="emotion-blur-background"
                                  />

                                  {/* Product image */}
                                  <motion.div
                                    initial={{ opacity: 0, rotate: 0, scale: 0.5 }}
                                    animate={{ 
                                      opacity: 1, 
                                      rotate: emotion.rotation,
                                      scale: 1
                                    }}
                                    transition={{ 
                                      duration: 0.5,
                                      delay: 0.15,
                                      ease: [0.16, 1, 0.3, 1]
                                    }}
                                    className="emotion-product-image"
                                  >
                                    <img
                                      src={emotion.image}
                                      alt={emotion.text}
                                      className="w-full h-full object-contain drop-shadow-2xl"
                                    />
                                  </motion.div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Selected Emotions Display */}
          <AnimatePresence>
            {selectedIds.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="w-full text-center pt-8 border-t border-white/20"
              >
                <p className="font-['Gilmer_Regular:Regular',sans-serif] text-white text-[18px] mb-6">
                  Selecionaste {selectedIds.length} {selectedIds.length === 1 ? "emoção" : "emoções"}
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-[#016bad] px-10 py-4 rounded-full font-['Gilmer_Medium:Regular',sans-serif] text-[18px] shadow-lg hover:shadow-xl transition-shadow"
                >
                  Ver Sugestões de Presentes
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}