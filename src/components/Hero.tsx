import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { PhoneCall, ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "./ui/button";
import { AuroraBackground } from "./ui/aurora-background";

export default function Hero() {
  const [titleNumber, setTitleNumber] = useState(0);
  const titles = useMemo(
    () => ["emergency", "licensed", "affordable", "trusted", "fast"],
    []
  );

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (titleNumber === titles.length - 1) {
        setTitleNumber(0);
      } else {
        setTitleNumber(titleNumber + 1);
      }
    }, 2000);
    return () => clearTimeout(timeoutId);
  }, [titleNumber, titles]);

  return (
    <section id="home" className="relative w-full overflow-hidden">
      <AuroraBackground className="h-auto min-h-[90vh] py-20 w-full bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center justify-center">
          <div className="flex gap-8 items-center justify-center flex-col">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Button variant="secondary" size="sm" className="gap-2 rounded-full px-6 py-5 bg-white/80 backdrop-blur-sm hover:bg-white text-primary-dark shadow-sm border border-gray-100">
                <ShieldCheck className="w-4 h-4 text-primary-sea" /> Omaha's Top Rated Plumbers
              </Button>
            </motion.div>
            
            <div className="flex gap-4 flex-col items-center">
              <h1 className="text-5xl md:text-7xl lg:text-8xl max-w-5xl tracking-tighter text-center font-bold text-primary-dark leading-[1.1]">
                <span className="block mb-2">24/7</span>
                <span className="relative flex w-full justify-center overflow-hidden text-center h-[1.2em] text-primary-sea">
                  {titles.map((title, index) => (
                    <motion.span
                      key={index}
                      className="absolute font-semibold"
                      initial={{ opacity: 0, y: "-100%" }}
                      transition={{ type: "spring", stiffness: 50 }}
                      animate={
                        titleNumber === index
                          ? { y: 0, opacity: 1 }
                          : { y: titleNumber > index ? "-150%" : "150%", opacity: 0 }
                      }
                    >
                      {title}
                    </motion.span>
                  ))}
                </span>
                <span className="block mt-2">plumbers in Omaha, NE</span>
              </h1>

              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="text-lg md:text-xl leading-relaxed tracking-tight text-gray-600 max-w-2xl text-center mx-auto mt-6"
              >
                Omaha Emergency Neighborhood Plumbers is a trusted 24/7 plumbing service serving homeowners and businesses throughout Omaha, Nebraska. Fast response times, licensed plumbers, and honest pricing.
              </motion.p>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 mt-8 w-full sm:w-auto"
            >
              <Button size="lg" className="gap-2 bg-primary text-primary-dark hover:bg-yellow-400 text-lg px-8 py-7 rounded-full shadow-lg w-full sm:w-auto" asChild>
                <a href="tel:4022566236">
                  <PhoneCall className="w-5 h-5" /> Call (402) 256-6236
                </a>
              </Button>
              <Button size="lg" variant="outline" className="gap-2 bg-white/50 backdrop-blur-sm hover:bg-white text-primary-dark border-2 border-gray-200 text-lg px-8 py-7 rounded-full w-full sm:w-auto" asChild>
                <a href="#contact">
                  Request Service <ArrowRight className="w-5 h-5" />
                </a>
              </Button>
            </motion.div>
          </div>
        </div>
      </AuroraBackground>
    </section>
  );
}
