import { motion } from "motion/react";
import { useState } from "react";
const imgRecipe1 = "/imgs/plate-with-healthy-salad.jpg";
const imgRecipe2 = "/imgs/sardinhas-deco.jpg";
const imgRecipe3 = "/imgs/sardinhas-beneficios-vogue.jpg";

const recipes = [
  {
    id: 1,
    title: "Receitas Leves e Naturais",
    description: "Pratos bio, saudáveis e cheios de sabor com conservas",
    image: imgRecipe1,
    gradient: "linear-gradient(101.583deg, rgb(45, 130, 178) 6.5197%, rgb(1, 107, 173) 108.61%)",
    tags: ["bio", "saudável", "conservas"],
  },
  {
    id: 2,
    title: "Receitas com Atum",
    description: "Pratos práticos com benefícios nutricionais",
    image: imgRecipe2,
    gradient: "linear-gradient(to right, rgba(251, 44, 54, 0.86) 7.212%, rgb(251, 44, 54) 43.269%)",
    tags: ["atum", "nutricional"],
  },
  {
    id: 3,
    title: "Receitas para Principiantes",
    description: "Entradas fáceis com conservas de peixe",
    image: imgRecipe3,
    gradient: "linear-gradient(97.7798deg, rgb(255, 203, 62) 30.522%, rgb(246, 170, 29) 123.88%)",
    tags: ["principiante", "conservas"],
  },
];

export function InteractiveRecipeCards() {
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const filteredRecipes = selectedFilter
    ? recipes.filter((recipe) => recipe.tags.includes(selectedFilter))
    : recipes;

  return (
    <section id="recipes-section" className="flex flex-col gap-12 md:gap-16 lg:gap-[76px] items-start justify-center px-4 md:px-12 lg:px-[111px] py-20 md:py-28 lg:py-[140px] relative shrink-0 w-full max-w-[1920px] mx-auto" data-name="SectionMenu">
      <div className="w-full max-w-[1408px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 md:mb-16 lg:mb-[106px]"
        >
          <h2 className="font-['Boing',sans-seif] text-[#2e4c8c] leading-[1.05] text-[48px] md:text-[60px] xl:text-[75px] tracking-[-0.849px]">
            Ideias do que jantar
          </h2>
        </motion.div>

        {/* Recipe Cards */}
        <div className="flex flex-col gap-8 md:gap-10 lg:gap-[40px] w-full">
          {filteredRecipes.map((recipe, index) => (
            <motion.div
              key={recipe.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              onHoverStart={() => setHoveredId(recipe.id)}
              onHoverEnd={() => setHoveredId(null)}
              className="w-full"
            >
              <motion.div
                whileHover={{ scale: 1.02, y: -10 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="rounded-[20px] sm:rounded-[28px] lg:rounded-[38px] p-4 sm:p-6 lg:p-[24px] lg:px-[30px] flex flex-col md:flex-row gap-6 sm:gap-8 lg:gap-[40px] items-start relative cursor-pointer shadow-lg hover:shadow-2xl transition-shadow min-h-fit"
                style={{ backgroundImage: recipe.gradient }}
              >
                {/* Image Container - Responsive */}
                <motion.div
                  animate={{
                    scale: hoveredId === recipe.id ? 1.1 : 1,
                  }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="flex-shrink-0 w-full md:w-[280px] lg:w-[319px] h-[280px] sm:h-[320px] lg:h-[350px] rounded-[16px] sm:rounded-[20px] lg:rounded-[28px] overflow-hidden relative"
                >
                  <div className="absolute inset-0">
                    <img
                      src={recipe.image}
                      alt={recipe.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Overlay on Hover */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredId === recipe.id ? 0.3 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 bg-black"
                  />
                </motion.div>

                {/* Content - Responsive with wrapping */}
                <div className="flex-1 flex flex-col justify-between min-h-fit py-2 sm:py-4 lg:py-[24px] gap-6 sm:gap-8">
                  <div className="flex flex-col gap-3 sm:gap-4">
                    <motion.h3
                      animate={{
                        x: hoveredId === recipe.id ? 10 : 0,
                      }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="font-['Boing',sans-serif] text-white text-[32px] sm:text-[44px] lg:text-[60px] leading-[1.1] sm:leading-[1.1] lg:leading-[60px]"
                    >
                      {recipe.title.split(" ").map((word, i) => (
                        <motion.span
                          key={i}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.1 }}
                          className="inline-block mr-2"
                        >
                          {word}
                        </motion.span>
                      ))}
                    </motion.h3>

                    <motion.p
                      animate={{
                        x: hoveredId === recipe.id ? 10 : 0,
                      }}
                      transition={{ type: "spring", stiffness: 300, delay: 0.1 }}
                      className="font-['Gilmer_Regular',sans-serif] text-white text-[16px] sm:text-[20px] lg:text-[24px] leading-[1.3] sm:leading-[1.2] lg:leading-[24px] tracking-[-0.24px] max-w-full"
                    >
                      {recipe.description}
                    </motion.p>
                  </div>

                  {/* Button */}
                  <motion.button
                    whileHover={{ scale: 1.1, x: 10 }}
                    whileTap={{ scale: 0.95 }}
                    className="font-['Gilmer_Regular',sans-serif] text-white text-[15px] sm:text-[16px] lg:text-[17px] leading-[24px] tracking-[-0.399px] self-start group relative mt-auto"
                  >
                    <span className="relative z-10">Saiba mais</span>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: hoveredId === recipe.id ? "100%" : "0%" }}
                      transition={{ duration: 0.3 }}
                      className="absolute bottom-0 left-0 h-[2px] bg-white"
                    />
                    <motion.span
                      animate={{
                        x: hoveredId === recipe.id ? 5 : 0,
                        opacity: hoveredId === recipe.id ? 1 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                      className="ml-2 inline-block"
                    >
                      →
                    </motion.span>
                  </motion.button>
                </div>

                {/* Decorative Elements */}
                <motion.div
                  animate={{
                    scale: hoveredId === recipe.id ? 1.5 : 1,
                    opacity: hoveredId === recipe.id ? 0.1 : 0,
                  }}
                  transition={{ duration: 0.5 }}
                  className="absolute -right-10 -top-10 w-40 h-40 bg-white rounded-full blur-3xl pointer-events-none"
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}