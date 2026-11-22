import dynamic from "next/dynamic";

import Header from "../components/Header";
import Hero from "../components/Hero";
import EnquiryPopup from "../components/EnquiryPopup";


// Below-the-fold sections
const Services = dynamic(() => import("../components/Services"));
const Work = dynamic(() => import("../components/Work"));

const Process = dynamic(() => import("../components/Process"));
const About = dynamic(() => import("../components/About"));
const MeetFounder = dynamic(() => import("../components/Meetfounder"));

const Contact = dynamic(() => import("../components/contact"));
const Footer = dynamic(() => import("../components/Footer"));

// Non-critical interaction components
const PremiumCursor = dynamic(
  () => import("../components/PremiumCursor")
);
const MagneticElements = dynamic(
  () => import("../components/MagneticElements")
);
const Spotlight = dynamic(
  () => import("../components/Spotlight")
);
const MobileTouchGlow = dynamic(
  () => import("../components/MobileTouchGlow")
);
const MobileTouchRipple = dynamic(
  () => import("../components/MobileTouchRipple")
);
const ScrollProgress = dynamic(
  () => import("../components/ScrollProgress")
);
const BackToTop = dynamic(
  () => import("../components/BackToTop")
);


const AiraFloating = dynamic(
  () => import("../components/features/aira/AiraFloating")
);

export default function Home() {
  return (
    <main className="bg-[var(--background)]">
  

      <Spotlight />
      <PremiumCursor />
      <MagneticElements />
      <MobileTouchGlow />
      <MobileTouchRipple />
      <ScrollProgress />
      <BackToTop />
      

      <Header />

      <Hero />
      <EnquiryPopup />
      <Services />
      <Work />
     
      <Process />
      <About />
      <MeetFounder />
      <Contact />
      <Footer />
      <AiraFloating />
    </main>
  );
}