import { Navbar } from "@/components/Navbar";
import { FAQ } from "@/components/FAQ";
import { Ready } from "@/components/Ready";
import { Footer } from "@/components/Footer";
import { Reviews } from "@/components/Reviews";

const Faq = () => {
  return (
    <div className="min-h-screen bg-background pt-24">
      <Navbar />
      <FAQ />
      <Reviews />
      <Ready />
      <Footer />
    </div>
  );
};

export default Faq;
