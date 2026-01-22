import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";

const quizData = [
  {
    question: "Quando pensas numa conserva, o que mais valorizas?",
    options: [
      { id: "A", text: "O sabor tradicional e intenso" },
      { id: "B", text: "Algo leve e saudável" },
      { id: "C", text: "Uma opção prática para o dia a dia" },
      { id: "D", text: "Uma conserva diferente e gourmet" },
    ],
  },
  {
    question: "Qual é a ocasião ideal para uma boa conserva?",
    options: [
      { id: "A", text: "Um almoço rápido em casa" },
      { id: "B", text: "Uma entrada sofisticada" },
      { id: "C", text: "Um lanche prático" },
      { id: "D", text: "Um jantar especial" },
    ],
  },
  {
    question: "Que tipo de sabor preferes?",
    options: [
      { id: "A", text: "Intenso e marcante" },
      { id: "B", text: "Suave e delicado" },
      { id: "C", text: "Equilibrado e versátil" },
      { id: "D", text: "Exótico e surpreendente" },
    ],
  },
  {
    question: "Como gostas de comer as tuas conservas?",
    options: [
      { id: "A", text: "Direto da lata" },
      { id: "B", text: "Em saladas frescas" },
      { id: "C", text: "Em sanduíches" },
      { id: "D", text: "Em pratos elaborados" },
    ],
  },
  {
    question: "Qual é o teu peixe favorito?",
    options: [
      { id: "A", text: "Atum" },
      { id: "B", text: "Sardinha" },
      { id: "C", text: "Cavala" },
      { id: "D", text: "Polvo" },
    ],
  },
];

function Copy() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] md:gap-[24px] lg:gap-[28px] items-start not-italic relative shrink-0 text-white w-full lg:w-[486px]" data-name="Copy">
      <div className="flex flex-col font-['GD_Boing:Bold',sans-serif] justify-center leading-[1.05] relative shrink-0 text-[48px] md:text-[60px] lg:text-[75px] tracking-[-0.849px] w-full">
        <p className="font-['Boing',sans-serif] leading-[1.05] text-[48px] md:text-[60px] xl:text-[75px] text-white tracking-[-0.849px]" style={{ fontFamily: 'Boing GD, sans-serif' }}>Qual será o meu tipo de conserva?</p>
      </div>
      <p className="font-['Gilmer_Regular:Regular',sans-serif] leading-[normal] relative shrink-0 text-[18px] md:text-[20px] lg:text-[24px] tracking-[0.96px] whitespace-pre-wrap">
        Com este quiz saberás a resposta para poderes tomar decisões acertadas com a Poveira.
      </p>
    </div>
  );
}

export function InteractiveQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [answers, setAnswers] = useState<string[]>([]);
  const [showResults, setShowResults] = useState(false);

  const handleNext = () => {
    if (selectedAnswer) {
      setAnswers([...answers, selectedAnswer]);
      
      if (currentQuestion < quizData.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
      } else {
        setShowResults(true);
      }
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setAnswers([]);
    setShowResults(false);
  };

  const getResults = () => {
    const counts = answers.reduce((acc, answer) => {
      acc[answer] = (acc[answer] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const mostCommon = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];

    const results = {
      A: {
        title: "Tradicionalista",
        description: "Preferes sabores autênticos e intensos. As nossas conservas clássicas de atum e sardinha são perfeitas para ti!",
      },
      B: {
        title: "Saudável",
        description: "Valorizas a leveza e a saúde. As nossas conservas bio e ao natural são ideais para o teu estilo de vida!",
      },
      C: {
        title: "Prático",
        description: "Procuras praticidade sem abdicar da qualidade. As nossas conservas versáteis são perfeitas para o dia a dia!",
      },
      D: {
        title: "Gourmet",
        description: "Aprecias experiências únicas e sabores exóticos. As nossas conservas premium vão surpreender-te!",
      },
    };

    return results[mostCommon as keyof typeof results];
  };

  return (
    <section id="quiz-section" className="bg-[#ffb600] relative shrink-0 w-full" data-name="SectionTopSeller">
      <div className="flex flex-col lg:flex-row items-center size-full">
        <div className="content-stretch flex flex-col lg:flex-row gap-8 lg:gap-[35px] items-center px-4 md:px-12 lg:px-[111px] py-20 md:py-28 lg:py-[140px] relative size-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-shrink-0 w-full lg:w-[486px]"
          >
            <Copy />
          </motion.div>

          {/* Quiz */}
          <div className="bg-white flex-1 relative rounded-[20px] md:rounded-[30px] lg:rounded-[38px] min-w-0 w-full" data-name="Quiz">
            <div className="flex flex-col items-center size-full">
              <div className="content-stretch flex flex-col items-center justify-between px-6 md:px-8 lg:px-[36px] py-6 md:py-8 lg:py-[26px] relative size-full min-h-[520px]">
                <AnimatePresence mode="wait">
                  {!showResults ? (
                    <motion.div
                      key={currentQuestion}
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -50 }}
                      transition={{ duration: 0.3 }}
                      className="content-stretch flex flex-[1_0_0] flex-col gap-[32px] items-center min-h-px min-w-px relative w-full"
                    >
                      {/* Question Number */}
                      <div className="flex flex-col font-['GD_Boing:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-black text-center tracking-[0.8px]">
                        <p className="leading-[normal] whitespace-pre-wrap">Questão {currentQuestion + 1}/5</p>
                      </div>

                      {/* Question Text */}
                      <p className="font-['Gilmer_Regular:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[20px] text-black tracking-[0.8px] whitespace-pre-wrap text-center">
                        {quizData[currentQuestion].question}
                      </p>

                      {/* Options */}
                      <div className="content-stretch flex flex-col gap-[10px] items-center relative shrink-0 w-full">
                        {quizData[currentQuestion].options.map((option) => (
                          <motion.button
                            key={option.id}
                            onClick={() => setSelectedAnswer(option.id)}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="content-stretch flex flex-col items-center justify-center p-[5px] relative rounded-[16777200px] shrink-0 w-full"
                            data-name="Opção1"
                          >
                            <div
                              aria-hidden="true"
                              className={`absolute border border-solid inset-[-1px] pointer-events-none rounded-[16777201px] ${
                                selectedAnswer === option.id ? "border-[#016bad] border-2" : "border-[#d9d9d9]"
                              }`}
                            />
                            <div className="content-center flex flex-wrap gap-[21px] items-center justify-start relative shrink-0 w-full px-2" data-name="Option">
                              {/* Letter Badge */}
                              <div className="relative shrink-0" data-name="MarginTop">
                                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pb-0 pt-[3.5px] px-0 relative">
                                  <div
                                    className={`content-stretch flex items-center justify-center pl-0 pr-[0.008px] py-0 relative rounded-[16777200px] shrink-0 size-[42px] ${
                                      selectedAnswer === option.id ? "bg-[#016bad]" : "bg-[#ff1212]"
                                    }`}
                                    data-name="Container"
                                  >
                                    <div className="h-[21px] relative shrink-0 w-[32.102px]" data-name="Text">
                                      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                                        <p className="absolute font-['Gilmer_Heavy:Regular',sans-serif] leading-[21px] left-[16px] not-italic text-[#fcfbf7] text-[14px] text-center top-0 tracking-[-0.1504px] translate-x-[-50%] whitespace-pre">
                                          {option.id}
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Option Text */}
                              <div className="flex-1 min-w-0 relative" data-name="Container">
                                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
                                  <div className="content-stretch flex items-center relative shrink-0" data-name="Paragraph">
                                    <p className="font-['Gilmer_Medium:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#272727] text-[14px] tracking-[-0.1504px] whitespace-pre-wrap">
                                      {option.text}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </motion.button>
                        ))}
                      </div>

                      {/* Next Button */}
                      <div className="relative shrink-0 w-full mt-auto">
                        <div className="flex flex-row items-end overflow-clip rounded-[inherit] size-full">
                          <div className="content-stretch flex items-end justify-end p-[10px] relative w-full">
                            <div className="content-stretch flex gap-[10px] items-center justify-end relative shrink-0">
                              <motion.button
                                onClick={handleNext}
                                disabled={!selectedAnswer}
                                whileHover={selectedAnswer ? { scale: 1.05 } : {}}
                                whileTap={selectedAnswer ? { scale: 0.95 } : {}}
                                className={`content-stretch flex items-center justify-center px-[22.542px] py-[8px] relative rounded-[22.542px] shrink-0 ${
                                  !selectedAnswer ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
                                }`}
                                data-name="Button"
                              >
                                <div aria-hidden="true" className="absolute border border-[#016bad] border-solid inset-0 pointer-events-none rounded-[22.542px]" />
                                <div className="flex flex-col font-['Gilmer_Medium:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#016bad] text-[20px] text-center whitespace-nowrap">
                                  <p className="leading-[22.542px] whitespace-pre">Next</p>
                                </div>
                              </motion.button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="flex flex-col items-center justify-center h-full text-center px-8"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                        className="mb-8"
                      >
                        <div className="w-24 h-24 bg-[#016bad] rounded-full flex items-center justify-center mb-6 mx-auto">
                          <span className="text-white text-5xl">✓</span>
                        </div>
                      </motion.div>

                      <h3 className="font-['GD_Boing:Bold',sans-serif] text-[60px] text-[#016bad] mb-4 leading-tight">
                        {getResults().title}
                      </h3>
                      <p className="font-['Gilmer_Regular:Regular',sans-serif] text-[18px] text-[#272727] max-w-[450px] mb-8 leading-normal">
                        {getResults().description}
                      </p>

                      <div className="flex gap-4">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={handleRestart}
                          className="px-6 py-2 border-2 border-[#016bad] text-[#016bad] rounded-full font-['Gilmer_Medium:Regular',sans-serif] text-[16px]"
                        >
                          Recomeçar
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05, backgroundColor: "#004d8a" }}
                          whileTap={{ scale: 0.95 }}
                          className="px-6 py-2 bg-[#016bad] text-white rounded-full font-['Gilmer_Medium:Regular',sans-serif] text-[16px]"
                        >
                          Ver Produtos
                        </motion.button>
                      </div>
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