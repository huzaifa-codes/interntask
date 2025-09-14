import Footer from "@/component/layout/Footer";
import FooterThree from "@/component/layout/FooterThree";
import FooterTwo from "@/component/layout/FooterTwo";
import Process from "@/component/shared/ui/NeonTask";
import AboutHero from "@/component/widget/AboutHero";
import Analytics from "@/component/widget/Anylatics";
import DesignProcessSection from "@/component/widget/DesingProcess";
import KeyFeatures from "@/component/widget/Features";
import Personas from "@/component/widget/Persona";
import Services from "@/component/widget/Service";
import Timeline from "@/component/widget/Timeline";


export default function Home() {
  return (
    <main>
      <Process/>
    <KeyFeatures />
    <Analytics/>
    <Services/>
    <Personas/>
    <Timeline/>
    <AboutHero/>
    <DesignProcessSection/>
    <Footer />
    <FooterTwo/>

<FooterThree/>
    </main>
  );
}   
  