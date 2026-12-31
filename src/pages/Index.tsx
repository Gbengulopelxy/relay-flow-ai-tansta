import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Challenges } from "@/components/Challenges";
import { Solution } from "@/components/Solution";
import { Provide } from "@/components/Provide";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { Values } from "@/components/Values";
import { Guarantee } from "@/components/Guarantee";
import { Ready } from "@/components/Ready";
import { Footer } from "@/components/Footer";
import { ReviewsWidget } from "@/components/Reviews";
import { BookConsultation } from "@/components/BookConsultation";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Challenges />
      <Solution />
      <ReviewsWidget />
      <Provide />
      <WhyChooseUs />
      <Values />
      <Guarantee />
      <Ready />
      <BookConsultation />
      <Footer />
    </div>
  );
};

export default Index;
