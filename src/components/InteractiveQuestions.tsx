import { motion } from "motion/react";
import { useState, useRef } from "react";

const questions = [
  {
    id: 1,
    question: " Qual é o meu tipo de conserva?",
    targetId: "quiz-section"
  },
  {
    id: 2,
    question: " Como encontrar a prenda perfeita?",
    targetId: "emotions-section"
  },
  {
    id: 3,
    question: " Precisas de inspiração para o jantar?",
    targetId: "recipes-section"
  },
  {
    id: 4,
    question: " Preferes que te surpreendamos?",
    targetId: "surprise-section"
  },
];

function SaibaMais({ number, text, onClick, isHovered }: { number: number; text: string; onClick: () => void; isHovered: boolean }) {
  return (
    <motion.button
      onClick={onClick}
      onHoverStart={() => {}}
      className="block h-auto min-h-[53px] relative shrink-0 w-full cursor-pointer py-4 md:py-6 lg:py-2 border-b border-black/10 overflow-hidden"
      data-name="Saiba mais →"
    >
      <motion.p
        animate={{
          opacity: isHovered ? 1 : 0,
          x: isHovered ? 0 : -20,
        }}
        transition={{ duration: 0.3 }}
        className="absolute font-['Boing:Bold',sans-serif] left-0 text-[#ffb600] text-[48px] md:text-[60px] lg:text-[75px] top-1/2 -translate-y-1/2 w-[34px] whitespace-pre-wrap pointer-events-none z-0"
      >
        →
      </motion.p>
      <p className="font-['Gilmer_Bold:Regular',sans-serif] text-[28px] md:text-[36px] lg:text-[45.35px] text-black leading-[1.2] break-words relative z-10">
        {number}. {text}
      </p>
    </motion.button>
  );
}

export function InteractiveQuestions() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const scrollToSection = (targetId: string) => {
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      className="content-stretch cursor-pointer flex flex-col gap-[10px] items-start justify-center leading-[70px] not-italic px-4 md:px-12 lg:px-[111px] py-20 md:py-28 lg:py-[140px] relative shrink-0 w-full max-w-[1408px] mx-auto"
      data-name="SectionAU"
    >
      {questions.map((q) => (
        <motion.div
          key={q.id}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: (q.id - 1) * 0.1, duration: 0.5 }}
          onHoverStart={() => setHoveredId(q.id)}
          onHoverEnd={() => setHoveredId(null)}
          className="w-full"
        >
          <SaibaMais
            number={q.id}
            text={q.question}
            onClick={() => scrollToSection(q.targetId)}
            isHovered={hoveredId === q.id}
          />
        </motion.div>
      ))}
    </section>
  );
}