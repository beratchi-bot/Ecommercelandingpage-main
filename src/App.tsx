import { useState, useEffect } from "react";
import { Toaster } from "sonner";
import { InteractiveHero } from "./components/InteractiveHero";
import { InteractiveQuiz } from "./components/InteractiveQuiz";
import { InteractiveEmotions } from "./components/InteractiveEmotions";
import { InteractiveRecipeCards } from "./components/InteractiveRecipeCards";
import { SurpriseBox } from "./components/SurpriseBox";
import { InteractiveNavbar } from "./components/InteractiveNavbar";
import { InteractiveFooter } from "./components/InteractiveFooter";
import InteractiveRecipient from "./components/InteractiveRecipient";

export default function App() {
  const [cartCount, setCartCount] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const addToCart = () => {
    setCartCount((prev: number) => prev + 1);
  };

  return (
    <div className="bg-white flex flex-col items-center pt-[100px] px-0 relative min-h-screen w-full overflow-x-hidden max-w-[1920px] mx-auto">
      <Toaster position="top-right" richColors />
      
      {/* Interactive Navbar */}
      <InteractiveNavbar cartCount={cartCount} isScrolled={isScrolled} />

      {/* Hero Section */}
      <InteractiveHero />

      {/* Recipient Section - Inline Menu Layout with jQuery */}
      <InteractiveRecipient />

      {/* Quiz Section */}
      <InteractiveQuiz />

      {/* Emotions/Gifts Section - Inline Menu Layout */}
      <InteractiveEmotions />

      {/* Recipe Cards Section */}
      <InteractiveRecipeCards />

      {/* Surprise Box Section */}
      <SurpriseBox addToCart={addToCart} />

      {/* Footer with background layer */}
      <div className="bg-[#f2ede7] w-full">
        <InteractiveFooter />
      </div>
    </div>
  );
}